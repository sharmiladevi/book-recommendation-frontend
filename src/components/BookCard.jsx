import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_BOOK_COVER } from '../utils/constants';
import './BookCard.css';

const BookCard = ({ book, showReasoning = false }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/book/${book.id}`);
  };

  return (
    <div className="book-card" onClick={handleClick}>
      <div className="book-card-image">
        <img 
          src={book.cover_url || DEFAULT_BOOK_COVER} 
          alt={book.title}
          onError={(e) => {
            e.target.src = DEFAULT_BOOK_COVER;
          }}
        />
      </div>
      
      <div className="book-card-content">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        
        <div className="book-meta">
          <span className="book-age-range">Age: {book.age_range}</span>
          <span className="book-reading-level">{book.reading_level}</span>
        </div>
        
        {book.genres && book.genres.length > 0 && (
          <div className="book-genres">
            {book.genres.slice(0, 3).map((genre, index) => (
              <span key={index} className="genre-tag">
                {genre}
              </span>
            ))}
          </div>
        )}

        {showReasoning && book.recommendation_reason && (
          <div className="recommendation-reason">
            <strong>Why this book?</strong>
            <p>{book.recommendation_reason}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;

