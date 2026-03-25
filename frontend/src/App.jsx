import React, { useState, useEffect, useCallback } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterSortControls from './components/FilterSortControls';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({});
  const [editingTask, setEditingTask] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchTasks(filters);
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      setIsFormVisible(false);
      loadTasks();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      await updateTask(id, updates);
      if (editingTask && editingTask.id === id) {
        setEditingTask(null);
        setIsFormVisible(false);
      }
      loadTasks();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="app-title">Task Manager</h1>
      </header>

      <main>
        {!isFormVisible && !editingTask ? (
          <div className="mb-4">
            <button 
              className="btn btn-primary w-full"
              onClick={() => setIsFormVisible(true)}
            >
              Add New Task
            </button>
          </div>
        ) : (
          <div className="mb-4">
            <TaskForm 
              initialData={editingTask}
              onSubmit={editingTask ? (data) => handleUpdateTask(editingTask.id, data) : handleCreateTask}
              onCancel={() => {
                setIsFormVisible(false);
                setEditingTask(null);
              }}
            />
          </div>
        )}

        <FilterSortControls 
          filters={filters}
          onFilterChange={handleFilterChange}
          onClear={handleClearFilters}
        />

        <TaskList 
          tasks={tasks} 
          isLoading={isLoading} 
          error={error}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onEdit={handleEditClick}
        />
      </main>
    </div>
  );
}

export default App;
