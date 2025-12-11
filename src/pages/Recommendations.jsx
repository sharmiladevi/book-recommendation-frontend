import React, { useState } from 'react';
import ChildProfile from '../components/ChildProfile';
import RecommendationList from '../components/RecommendationList';
import useRecommendations from '../hooks/useRecommendations';
import './Recommendations.css';

const Recommendations = () => {
  const [showForm, setShowForm] = useState(true);
  const { recommendations, loading, error, fetchRecommendations } = useRecommendations();

  const handleFormSubmit = async (profileData) => {
    try {
      await fetchRecommendations(profileData);
      setShowForm(false);
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    }
  };

  const handleGetNewRecommendations = () => {
    setShowForm(true);
  };

  return (
    <div className="recommendations-page">
      <div className="page-header">
        <h1 className="page-title">Personalized Book Recommendations</h1>
        <p className="page-description">
          Tell us about your child, and we'll recommend the perfect books using AI
        </p>
      </div>

      {showForm ? (
        <div className="form-container">
          <ChildProfile onSubmit={handleFormSubmit} />
        </div>
      ) : (
        <div className="results-container">
          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p className="loading-text">Finding the perfect books for your child...</p>
            </div>
          ) : error ? (
            <div className="error-message">
              <p>{error}</p>
              <button className="btn btn-primary" onClick={handleGetNewRecommendations}>
                Try Again
              </button>
            </div>
          ) : (
            <>
              <div className="results-header">
                <h2 className="results-title">
                  ✨ Here are {recommendations.length} book recommendations!
                </h2>
                <button 
                  className="btn btn-secondary"
                  onClick={handleGetNewRecommendations}
                >
                  Get New Recommendations
                </button>
              </div>
              
              <RecommendationList 
                books={recommendations} 
                showReasoning={true}
                emptyMessage="No recommendations found. Please try different preferences."
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Recommendations;

