import React, { useState } from 'react';
import { AGE_RANGES, READING_LEVELS, GENRES } from '../utils/constants';
import './FilterPanel.css';

const FilterPanel = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    age_range: '',
    reading_level: '',
    genre: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = {
      ...filters,
      [name]: value,
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      age_range: '',
      reading_level: '',
      genre: '',
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      
      <div className="filter-group">
        <label htmlFor="age_range">Age Range</label>
        <select
          id="age_range"
          name="age_range"
          value={filters.age_range}
          onChange={handleChange}
        >
          <option value="">All Ages</option>
          {AGE_RANGES.map((range) => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="reading_level">Reading Level</label>
        <select
          id="reading_level"
          name="reading_level"
          value={filters.reading_level}
          onChange={handleChange}
        >
          <option value="">All Levels</option>
          {READING_LEVELS.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="genre">Genre</label>
        <select
          id="genre"
          name="genre"
          value={filters.genre}
          onChange={handleChange}
        >
          <option value="">All Genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <button onClick={handleReset} className="btn btn-secondary reset-button">
        Reset Filters
      </button>
    </div>
  );
};

export default FilterPanel;

