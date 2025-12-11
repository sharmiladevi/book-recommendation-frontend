import { useState } from 'react';
import apiService from '../services/api';

const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecommendations = async (childProfile) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.getRecommendations(childProfile);
      setRecommendations(data.recommendations || []);
      return data;
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to fetch recommendations';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearRecommendations = () => {
    setRecommendations([]);
    setError(null);
  };

  return {
    recommendations,
    loading,
    error,
    fetchRecommendations,
    clearRecommendations,
  };
};

export default useRecommendations;

