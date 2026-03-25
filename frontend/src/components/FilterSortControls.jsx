import React from 'react';

const FilterSortControls = ({ filters, onFilterChange, onClear }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="card flex gap-4 items-center">
      <div className="w-full">
        <label className="form-label">Filter by Priority</label>
        <select 
          className="form-select" 
          name="priority" 
          value={filters.priority || ''} 
          onChange={handleChange}
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div className="w-full">
        <label className="form-label">Filter by Status</label>
        <select 
          className="form-select" 
          name="status" 
          value={filters.status || ''} 
          onChange={handleChange}
        >
          <option value="">All Statuses</option>
          <option value="pending">Incomplete</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="w-full">
        <label className="form-label">Sort By</label>
        <select 
          className="form-select" 
          name="sortRaw" 
          value={`${filters.sortBy || ''}-${filters.sortOrder || 'asc'}`} 
          onChange={(e) => {
            const val = e.target.value;
            if(!val || val === '-') {
                onFilterChange({ ...filters, sortBy: '', sortOrder: '' });
                return;
            }
            const [sortBy, sortOrder] = val.split('-');
            onFilterChange({ ...filters, sortBy, sortOrder });
          }}
        >
          <option value="-">Default</option>
          <option value="dueDate-asc">Due Date: Soonest First</option>
          <option value="dueDate-desc">Due Date: Latest First</option>
          <option value="priority-asc">Priority: High to Low</option>
          <option value="priority-desc">Priority: Low to High</option>
          <option value="createdAt-desc">Newest Created</option>
        </select>
      </div>

      <div className="w-full flex" style={{alignItems: 'flex-end', height: '100%', paddingBottom: '2px'}}>
         <button className="btn btn-outline w-full" onClick={onClear}>
            Clear Filters
         </button>
      </div>
    </div>
  );
};

export default FilterSortControls;
