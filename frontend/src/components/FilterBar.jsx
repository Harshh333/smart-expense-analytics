import React from 'react';
import { useAppContext } from '../context/AppContext';
import './FilterBar.css';

const FilterBar = ({ filters, onChange, onReset }) => {
  const { categories } = useAppContext();

  const handleField = (field) => (e) => {
    onChange({ ...filters, [field]: e.target.value });
  };

  return (
    <div className="filter-bar">
      <input
        type="text"
        className="filter-search"
        placeholder="Search title or notes…"
        value={filters.search}
        onChange={handleField('search')}
      />

      <select value={filters.category} onChange={handleField('category')}>
        <option value="">All categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={filters.startDate}
        onChange={handleField('startDate')}
        aria-label="Start date"
      />
      <span className="filter-date-sep">to</span>
      <input
        type="date"
        value={filters.endDate}
        onChange={handleField('endDate')}
        aria-label="End date"
      />

      <button className="btn-ghost filter-reset" onClick={onReset}>
        Clear
      </button>
    </div>
  );
};

export default FilterBar;
