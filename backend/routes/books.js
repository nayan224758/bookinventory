const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// POST /api/books - Add a new book
router.post('/', async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;

    // Validation
    if (!title || !author || !genre || price === undefined) {
      return res.status(400).json({ 
        error: 'Missing required fields: title, author, genre, and price are required' 
      });
    }

    if (price < 0) {
      return res.status(400).json({ error: 'Price cannot be negative' });
    }

    if (stock !== undefined && stock < 0) {
      return res.status(400).json({ error: 'Stock cannot be negative' });
    }

    const book = new Book({
      title,
      author,
      genre,
      price,
      stock: stock || 0,
      publishedYear
    });

    const savedBook = await book.save();
    res.status(201).json({
      message: 'Book added successfully',
      book: savedBook
    });
  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({ 
      error: 'Failed to add book',
      details: error.message 
    });
  }
});

// GET /api/books - Get all books
router.get('/', async (req, res) => {
  try {
    const { search, genre, author } = req.query;
    let query = {};

    // Search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { genre: { $regex: search, $options: 'i' } }
      ];
    }

    // Genre filter
    if (genre) {
      query.genre = { $regex: genre, $options: 'i' };
    }

    // Author filter
    if (author) {
      query.author = { $regex: author, $options: 'i' };
    }

    const books = await Book.find(query).sort({ createdAt: -1 });
    
    // Calculate statistics
    const totalBooks = books.length;
    const outOfStock = books.filter(book => book.stock === 0).length;

    res.json({
      books,
      stats: {
        total: totalBooks,
        outOfStock
      }
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ 
      error: 'Failed to fetch books',
      details: error.message 
    });
  }
});

// PUT /api/books/:id - Update a book's details
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, genre, price, stock, publishedYear } = req.body;

    // Validation
    if (price !== undefined && price < 0) {
      return res.status(400).json({ error: 'Price cannot be negative' });
    }

    if (stock !== undefined && stock < 0) {
      return res.status(400).json({ error: 'Stock cannot be negative' });
    }

    const updateData = {};
    if (title) updateData.title = title;
    if (author) updateData.author = author;
    if (genre) updateData.genre = genre;
    if (price !== undefined) updateData.price = price;
    if (stock !== undefined) updateData.stock = stock;
    if (publishedYear !== undefined) updateData.publishedYear = publishedYear;

    const updatedBook = await Book.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json({
      message: 'Book updated successfully',
      book: updatedBook
    });
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ 
      error: 'Failed to update book',
      details: error.message 
    });
  }
});

// DELETE /api/books/:id - Delete a book
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json({
      message: 'Book deleted successfully',
      book: deletedBook
    });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ 
      error: 'Failed to delete book',
      details: error.message 
    });
  }
});

module.exports = router;
