import axios from 'axios';

const API_URL = 'http://localhost:5000/api/books';

// Get all books
export const getAllBooks = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.genre) params.append('genre', filters.genre);
    if (filters.author) params.append('author', filters.author);
    
    const response = await axios.get(`${API_URL}?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to fetch books' };
  }
};

// Add a new book
export const addBook = async (bookData) => {
  try {
    const response = await axios.post(API_URL, bookData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to add book' };
  }
};

// Update a book
export const updateBook = async (id, bookData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, bookData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to update book' };
  }
};

// Delete a book
export const deleteBook = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to delete book' };
  }
};
