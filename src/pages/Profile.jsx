import React, { useState } from 'react';
import ChildProfile from '../components/ChildProfile';
import './Profile.css';

const Profile = () => {
  const [savedProfile, setSavedProfile] = useState(null);
  const [message, setMessage] = useState(null);

  const handleSaveProfile = (profileData) => {
    // For now, save to localStorage (in Phase 2, this will go to database)
    localStorage.setItem('childProfile', JSON.stringify(profileData));
    setSavedProfile(profileData);
    setMessage({ type: 'success', text: 'Profile saved successfully!' });
    
    setTimeout(() => setMessage(null), 3000);
  };

  const loadSavedProfile = () => {
    const saved = localStorage.getItem('childProfile');
    if (saved) {
      setSavedProfile(JSON.parse(saved));
      setMessage({ type: 'success', text: 'Profile loaded!' });
      setTimeout(() => setMessage(null), 3000);
    } else {
      setMessage({ type: 'error', text: 'No saved profile found' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1 className="page-title">Child Profile</h1>
        <p className="page-description">
          Save your child's reading preferences for faster recommendations
        </p>
      </div>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="profile-actions">
        <button className="btn btn-secondary" onClick={loadSavedProfile}>
          Load Saved Profile
        </button>
      </div>

      <div className="profile-form-container">
        <ChildProfile 
          onSubmit={handleSaveProfile}
          initialData={savedProfile}
        />
      </div>

      {savedProfile && (
        <div className="saved-profile-info">
          <h3>Current Profile</h3>
          <div className="profile-details">
            <p><strong>Name:</strong> {savedProfile.name}</p>
            <p><strong>Age:</strong> {savedProfile.age}</p>
            <p><strong>Age Range:</strong> {savedProfile.age_range}</p>
            <p><strong>Reading Level:</strong> {savedProfile.reading_level}</p>
            <p><strong>Interests:</strong> {savedProfile.interests.join(', ')}</p>
            {savedProfile.favorite_books && (
              <p><strong>Favorite Books:</strong> {savedProfile.favorite_books}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;

