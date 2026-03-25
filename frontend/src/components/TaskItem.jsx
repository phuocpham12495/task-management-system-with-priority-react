import React from 'react';
import { CheckCircle, Circle, Trash2, Edit2, Clock } from 'lucide-react';
import { format, isBefore, addHours, parseISO } from 'date-fns';

const TaskItem = ({ task, onUpdate, onDelete, onEdit }) => {
  const isCompleted = !!task.completedAt;
  
  // Check if impending deadline (within 24 hours)
  let isImpending = false;
  if (task.dueDate && !isCompleted) {
      const due = parseISO(task.dueDate);
      const now = new Date();
      if (isBefore(now, due) && isBefore(due, addHours(now, 24))) {
          isImpending = true;
      } else if (isBefore(due, now)) {
          // completely overdue could also be highlighted
          isImpending = true; 
      }
  }

  const handleToggleComplete = () => {
    onUpdate(task.id, { 
      completedAt: isCompleted ? null : new Date().toISOString() 
    });
  };

  const getPriorityClass = (priority) => {
    switch(priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  return (
    <div className={`card task-item ${getPriorityClass(task.priority)} ${isCompleted ? 'completed' : ''}`}>
      <button 
        onClick={handleToggleComplete}
        className="btn-icon" 
        style={{ background: 'none', border: 'none', cursor: 'pointer', marginTop: '0.25rem', color: isCompleted ? 'var(--primary)' : 'var(--text-muted)'}}
      >
        {isCompleted ? <CheckCircle size={24} /> : <Circle size={24} />}
      </button>
      
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-desc">{task.description}</p>}
        
        <div className="task-meta mt-4">
          <span className={`badge badge-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          
          {task.dueDate && (
            <span className={`flex items-center gap-2 ${isImpending ? 'urgent-warning' : ''}`}>
              <Clock size={14} />
              {format(parseISO(task.dueDate), 'MMM d, yyyy h:mm a')}
            </span>
          )}
        </div>
      </div>
      
      <div className="task-actions flex-col gap-2">
        <button className="btn btn-outline" onClick={() => onEdit(task)}>
          <Edit2 size={16} />
        </button>
        <button className="btn btn-danger" onClick={() => {
          if(window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
          }
        }}>
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
