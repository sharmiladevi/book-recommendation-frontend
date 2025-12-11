import React from 'react';
import BookCard from './BookCard';
import './RecommendationList.css';

const RecommendationList = ({ books, showReasoning = false, emptyMessage = 'No books found' }) => {
  if (!books || books.length === 0) {
    return (
      <div className="empty-state">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="recommendation-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} showReasoning={showReasoning} />
      ))}
    </div>
  );
};

export default RecommendationList;

