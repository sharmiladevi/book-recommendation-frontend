import React, { useState } from 'react';
import { AGE_RANGES, READING_LEVELS, INTERESTS } from '../utils/constants';
import './ChildProfile.css';

const ChildProfile = ({ onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      age: '',
      age_range: '',
      reading_level: '',
      interests: [],
      favorite_books: '',
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="child-profile-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Child's Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter child's name"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="age">Age *</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            min="0"
            max="18"
            placeholder="Age"
          />
        </div>

        <div className="form-group">
          <label htmlFor="age_range">Age Range *</label>
          <select
            id="age_range"
            name="age_range"
            value={formData.age_range}
            onChange={handleChange}
            required
          >
            <option value="">Select age range</option>
            {AGE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="reading_level">Reading Level *</label>
        <select
          id="reading_level"
          name="reading_level"
          value={formData.reading_level}
          onChange={handleChange}
          required
        >
          <option value="">Select reading level</option>
          {READING_LEVELS.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Interests * (Select at least one)</label>
        <div className="interests-grid">
          {INTERESTS.map((interest) => (
            <button
              key={interest}
              type="button"
              className={`interest-tag ${
                formData.interests.includes(interest) ? 'selected' : ''
              }`}
              onClick={() => handleInterestToggle(interest)}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="favorite_books">Favorite Books (Optional)</label>
        <textarea
          id="favorite_books"
          name="favorite_books"
          value={formData.favorite_books}
          onChange={handleChange}
          placeholder="List some favorite books or authors..."
          rows="3"
        />
      </div>

      <button type="submit" className="btn btn-primary submit-button">
        Get Recommendations
      </button>
    </form>
  );
};

export default ChildProfile;

