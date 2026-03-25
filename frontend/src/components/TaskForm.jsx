import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setPriority(initialData.priority || 'Medium');
      // format date for input type="datetime-local" if present
      if (initialData.dueDate) {
        // "YYYY-MM-DDTHH:mm" is required by datetime-local ignoring seconds/timezone
        const dateStr = initialData.dueDate.substring(0, 16);
        setDueDate(dateStr);
      }
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title cannot be empty');
      return;
    }
    setError('');
    
    // Create UTC ISO string from datetime-local input
    let finalDueDate = null;
    if (dueDate) {
        finalDueDate = new Date(dueDate).toISOString();
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: finalDueDate
    });

    if (!initialData) {
      // Reset form if creating new
      setTitle('');
      setDescription('');
      setPriority('Medium');
      setDueDate('');
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 className="task-title mb-4">{initialData ? 'Edit Task' : 'Add New Task'}</h2>
      
      {error && <div className="text-danger mb-4">{error}</div>}

      <div className="form-group">
        <label className="form-label">Title *</label>
        <input 
          type="text" 
          className="form-input" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="What needs to be done?"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea 
          className="form-textarea" 
          rows="3"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="Add details..."
        ></textarea>
      </div>

      <div className="flex gap-4 mb-4">
        <div className="form-group w-full">
          <label className="form-label">Priority</label>
          <select 
            className="form-select" 
            value={priority} 
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-group w-full">
          <label className="form-label">Due Date</label>
          <input 
            type="datetime-local" 
            className="form-input" 
            value={dueDate} 
            onChange={(e) => setDueDate(e.target.value)} 
          />
        </div>
      </div>

      <div className="flex justify-between mt-4">
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" style={!onCancel ? { width: '100%' } : {}}>
          {initialData ? 'Update Task' : 'Save Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
