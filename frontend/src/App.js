import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Grid,
  TextField,
  InputAdornment,
  IconButton,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import InventoryIcon from '@mui/icons-material/Inventory';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getAllBooks } from './services/api';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

function App() {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState({ total: 0, outOfStock: 0 });
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: '#1976d2',
          },
          secondary: {
            main: '#dc004e',
          },
        },
      }),
    [darkMode]
  );

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async (filters = {}) => {
    try {
      setLoading(true);
      const data = await getAllBooks(filters);
      setBooks(data.books);
      setStats(data.stats);
    } catch (error) {
      toast.error(error.error || 'Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Debounced search
    const timer = setTimeout(() => {
      if (value.trim()) {
        fetchBooks({ search: value });
      } else {
        fetchBooks();
      }
    }, 500);

    return () => clearTimeout(timer);
  };

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
        <Container maxWidth="xl">
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <MenuBookIcon sx={{ fontSize: 40, color: 'primary.main' }} />
              <Typography variant="h3" component="h1" fontWeight="bold">
                Book Inventory
              </Typography>
            </Box>
            <IconButton onClick={handleToggleDarkMode} color="inherit">
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography color="text.secondary" variant="body2">
                        Total Books
                      </Typography>
                      <Typography variant="h4" fontWeight="bold">
                        {stats.total}
                      </Typography>
                    </Box>
                    <InventoryIcon sx={{ fontSize: 50, color: 'primary.main', opacity: 0.3 }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography color="text.secondary" variant="body2">
                        Out of Stock
                      </Typography>
                      <Typography variant="h4" fontWeight="bold" color="error.main">
                        {stats.outOfStock}
                      </Typography>
                    </Box>
                    <MenuBookIcon sx={{ fontSize: 50, color: 'error.main', opacity: 0.3 }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography color="text.secondary" variant="body2">
                        In Stock
                      </Typography>
                      <Typography variant="h4" fontWeight="bold" color="success.main">
                        {stats.total - stats.outOfStock}
                      </Typography>
                    </Box>
                    <MenuBookIcon sx={{ fontSize: 50, color: 'success.main', opacity: 0.3 }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<AddIcon />}
                    onClick={() => setAddModalOpen(true)}
                    fullWidth
                    sx={{ height: '100%', minHeight: 80 }}
                  >
                    Add New Book
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Search Bar */}
          <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
            <TextField
              fullWidth
              placeholder="Search by title, author, or genre..."
              value={searchTerm}
              onChange={handleSearch}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Paper>

          {/* Book List */}
          {loading ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6">Loading books...</Typography>
            </Box>
          ) : (
            <BookList books={books} onBooksChange={fetchBooks} />
          )}

          {/* Add Book Modal */}
          <AddBookForm
            open={addModalOpen}
            onClose={() => setAddModalOpen(false)}
            onBookAdded={fetchBooks}
          />

          {/* Toast Container */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme={darkMode ? 'dark' : 'light'}
          />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
