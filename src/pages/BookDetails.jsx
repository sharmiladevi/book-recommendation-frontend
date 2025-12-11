import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiService from '../services/api';
import { DEFAULT_BOOK_COVER } from '../utils/constants';
import './BookDetails.css';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBookDetails();
  }, [id]);

  const loadBookDetails = async () => {
    try {
      setLoading(true);
      const data = await apiService.getBookById(id);
      setBook(data);
    } catch (err) {
      setError('Failed to load book details');
      console.error('Error loading book details:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="book-details-page">
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="book-details-page">
        <div className="error-message">
          <p>{error || 'Book not found'}</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="book-details-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="book-details-container">
        <div className="book-details-image">
          <img 
            src={book.cover_url || DEFAULT_BOOK_COVER} 
            alt={book.title}
            onError={(e) => {
              e.target.src = DEFAULT_BOOK_COVER;
            }}
          />
        </div>

        <div className="book-details-content">
          <h1 className="book-details-title">{book.title}</h1>
          <p className="book-details-author">by {book.author}</p>

          <div className="book-details-meta">
            <div className="meta-item">
              <span className="meta-label">Age Range:</span>
              <span className="meta-value">{book.age_range}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Reading Level:</span>
              <span className="meta-value">{book.reading_level}</span>
            </div>
            {book.pages && (
              <div className="meta-item">
                <span className="meta-label">Pages:</span>
                <span className="meta-value">{book.pages}</span>
              </div>
            )}
          </div>

          {book.genres && book.genres.length > 0 && (
            <div className="book-details-genres">
              <h3>Genres</h3>
              <div className="genre-tags">
                {book.genres.map((genre, index) => (
                  <span key={index} className="genre-tag">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          )}

          {book.themes && book.themes.length > 0 && (
            <div className="book-details-themes">
              <h3>Themes</h3>
              <div className="theme-tags">
                {book.themes.map((theme, index) => (
                  <span key={index} className="theme-tag">
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="book-details-description">
            <h3>Description</h3>
            <p>{book.description || 'No description available.'}</p>
          </div>

          {book.recommendation_reason && (
            <div className="book-recommendation-reason">
              <h3>Why We Recommend This Book</h3>
              <p>{book.recommendation_reason}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

