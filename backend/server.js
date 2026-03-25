const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Helper function to format date conditionally
const getCurrentTimeInfo = () => new Date().toISOString();

// API: Lấy danh sách nhiệm vụ
app.get('/api/tasks', (req, res) => {
  const { priority, status, sortBy, sortOrder = 'asc' } = req.query;

  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params = [];

  if (priority) {
    query += ' AND priority = ?';
    params.push(priority);
  }

  if (status === 'completed') {
    query += ' AND completedAt IS NOT NULL';
  } else if (status === 'pending') {
    query += ' AND completedAt IS NULL';
  }

  if (sortBy) {
    // Basic SQL injection protection for ORDER BY
    const allowedSortFields = ['dueDate', 'priority', 'createdAt'];
    if (allowedSortFields.includes(sortBy)) {
      const order = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
      
      if (sortBy === 'priority') {
          query += ` ORDER BY CASE priority WHEN 'High' THEN 1 WHEN 'Medium' THEN 2 WHEN 'Low' THEN 3 END ${order}`;
      } else if (sortBy === 'dueDate') {
          // Handle null dates placing them at the end when sorting ASC, or adjust as needed
          // IFNULL is sqlite specific
          query += ` ORDER BY IFNULL(${sortBy}, '9999-12-31') ${order}`;
      } else {
          query += ` ORDER BY ${sortBy} ${order}`;
      }
    }
  } else {
    // Default sort by created DESC
    query += ' ORDER BY createdAt DESC';
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// API: Lấy 1 task bằng ID
app.get('/api/tasks/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(row);
  });
});

// API: Tạo mới nhiệm vụ
app.post('/api/tasks', (req, res) => {
  const { title, description, priority = 'Medium', dueDate } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Task title cannot be empty' });
  }

  const query = `INSERT INTO tasks (title, description, priority, dueDate, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)`;
  const now = getCurrentTimeInfo();

  db.run(query, [title, description, priority, dueDate, now, now], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Lấy lại task vừa tạo
    db.get('SELECT * FROM tasks WHERE id = ?', [this.lastID], (err, row) => {
        res.status(201).json(row);
    });
  });
});

// API: Cập nhật nhiệm vụ
app.put('/api/tasks/:id', (req, res) => {
  const id = req.params.id;
  const updates = req.body;
  
  if (updates.title !== undefined && updates.title.trim() === '') {
    return res.status(400).json({ error: 'Task title cannot be empty' });
  }

  // Lấy dữ liệu cũ
  db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Task not found' });

    const updatedTitle = updates.title !== undefined ? updates.title : row.title;
    const updatedDesc = updates.description !== undefined ? updates.description : row.description;
    const updatedPriority = updates.priority !== undefined ? updates.priority : row.priority;
    // Check if the update is trying to clear the due date explicitly with null or empty string
    let updatedDueDate = row.dueDate;
    if (updates.dueDate !== undefined) {
      updatedDueDate = updates.dueDate === '' ? null : updates.dueDate;
    }
    
    // Check if task is marked complete/incomplete
    const updatedCompletedAt = updates.completedAt !== undefined ? updates.completedAt : row.completedAt;
    const now = getCurrentTimeInfo();

    const query = `UPDATE tasks SET title = ?, description = ?, priority = ?, dueDate = ?, completedAt = ?, updatedAt = ? WHERE id = ?`;
    db.run(query, [updatedTitle, updatedDesc, updatedPriority, updatedDueDate, updatedCompletedAt, now, id], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      
      db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, updatedRow) => {
        res.json(updatedRow);
      });
    });
  });
});

// API: Xóa nhiệm vụ
app.delete('/api/tasks/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(204).send();
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
