import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, isLoading, error, onUpdate, onDelete, onEdit }) => {
  if (isLoading) {
    return <div className="text-center mt-4 text-muted">Loading tasks...</div>;
  }

  if (error) {
    return <div className="text-center mt-4 text-danger">Error: {error}</div>;
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="card text-center mt-4 py-8">
        <h3 className="task-title" style={{ color: 'var(--text-muted)' }}>No tasks yet, add one!</h3>
        <p className="task-desc">Your to-do list is currently empty.</p>
      </div>
    );
  }

  return (
    <div className="task-list mt-4">
      {tasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onUpdate={onUpdate}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TaskList;
