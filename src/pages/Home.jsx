import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import RecommendationList from '../components/RecommendationList';
import apiService from '../services/api';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchResults, setSearchResults] = useState(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await apiService.getAllBooks();
      setBooks(data.books || []);
    } catch (err) {
      setError('Failed to load books. Please try again later.');
      console.error('Error loading books:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    try {
      setLoading(true);
      const data = await apiService.searchBooks(query);
      setSearchResults(data.books || []);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error('Error searching books:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGetPersonalizedRecommendations = () => {
    navigate('/recommendations');
  };

  const displayBooks = searchResults !== null ? searchResults : books;

  return (
    <div className="home-page">
      <section className="hero-section">
        <h1 className="hero-title">📚 Discover Amazing Books for Your Child</h1>
        <p className="hero-subtitle">
          AI-powered book recommendations tailored to your child's interests and reading level
        </p>
        
        <div className="hero-actions">
          <button 
            className="btn btn-primary hero-button"
            onClick={handleGetPersonalizedRecommendations}
          >
            Get Personalized Recommendations
          </button>
        </div>
      </section>

      <section className="search-section">
        <SearchBar onSearch={handleSearch} />
        {searchResults !== null && (
          <button 
            className="clear-search-button"
            onClick={() => setSearchResults(null)}
          >
            Clear Search
          </button>
        )}
      </section>

      <section className="books-section">
        <h2 className="section-title">
          {searchResults !== null ? 'Search Results' : 'Popular Books'}
        </h2>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
        ) : (
          <RecommendationList 
            books={displayBooks} 
            emptyMessage={searchResults !== null ? 'No books found matching your search' : 'No books available'}
          />
        )}
      </section>
    </div>
  );
};

export default Home;

