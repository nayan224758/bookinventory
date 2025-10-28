import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Typography,
  Box,
  Tooltip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import { deleteBook } from '../services/api';
import EditBookModal from './EditBookModal';
import DeleteConfirmation from './DeleteConfirmation';

const BookList = ({ books, onBooksChange }) => {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setEditModalOpen(true);
  };

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteBook(selectedBook._id);
      toast.success('Book deleted successfully!');
      setDeleteModalOpen(false);
      setSelectedBook(null);
      onBooksChange();
    } catch (error) {
      toast.error(error.error || 'Failed to delete book');
    }
  };

  const handleBookUpdated = () => {
    onBooksChange();
  };

  if (!books || books.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No books found. Add your first book to get started!
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Title</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Author</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Genre</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Price</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Stock</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Year</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {books.map((book) => (
              <TableRow key={book._id} hover>
                <TableCell>
                  <Typography variant="body1" fontWeight="500">
                    {book.title}
                  </Typography>
                </TableCell>
                <TableCell>{book.author}</TableCell>
                <TableCell>
                  <Chip label={book.genre} size="small" color="primary" variant="outlined" />
                </TableCell>
                <TableCell>${book.price.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip 
                    label={book.stock} 
                    size="small" 
                    color={book.stock === 0 ? 'error' : 'success'}
                  />
                </TableCell>
                <TableCell>{book.publishedYear || 'N/A'}</TableCell>
                <TableCell align="center">
                  <Tooltip title="Edit">
                    <IconButton 
                      color="primary" 
                      size="small"
                      onClick={() => handleEditClick(book)}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton 
                      color="error" 
                      size="small"
                      onClick={() => handleDeleteClick(book)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {selectedBook && (
        <>
          <EditBookModal
            open={editModalOpen}
            onClose={() => setEditModalOpen(false)}
            book={selectedBook}
            onBookUpdated={handleBookUpdated}
          />
          <DeleteConfirmation
            open={deleteModalOpen}
            onClose={() => setDeleteModalOpen(false)}
            onConfirm={handleDeleteConfirm}
            bookTitle={selectedBook.title}
          />
        </>
      )}
    </>
  );
};

export default BookList;
