// Validation utilities

export const validateChildProfile = (profile) => {
  const errors = {};

  if (!profile.name || profile.name.trim().length === 0) {
    errors.name = 'Child name is required';
  }

  if (!profile.age || profile.age < 0 || profile.age > 18) {
    errors.age = 'Age must be between 0 and 18';
  }

  if (!profile.reading_level) {
    errors.reading_level = 'Reading level is required';
  }

  if (!profile.interests || profile.interests.length === 0) {
    errors.interests = 'Please select at least one interest';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateSearchQuery = (query) => {
  if (!query || query.trim().length === 0) {
    return {
      isValid: false,
      error: 'Search query cannot be empty',
    };
  }

  if (query.length < 2) {
    return {
      isValid: false,
      error: 'Search query must be at least 2 characters',
    };
  }

  return {
    isValid: true,
    error: null,
  };
};

