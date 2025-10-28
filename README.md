# Book Inventory - Full-Stack CRUD Application

A complete full-stack book inventory management system built with Node.js, Express, MongoDB, and React.

## 🚀 Features

### Core Features
- ✅ **CRUD Operations**: Add, Read, Update, and Delete books
- ✅ **Data Validation**: Comprehensive server-side and client-side validation
- ✅ **Responsive UI**: Clean Material-UI interface
- ✅ **Error Handling**: Graceful error handling throughout the application

### Bonus Features
- 🔍 **Search & Filter**: Search books by title, author, or genre
- 📊 **Statistics**: Display total books and out-of-stock count
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 🔔 **Toast Notifications**: Success and error notifications for all operations

## 📋 Tech Stack

### Backend
- Node.js 18+
- Express.js
- MongoDB (with Mongoose)
- CORS
- dotenv

### Frontend
- React.js
- Material-UI (MUI)
- Axios
- React Toastify

## 📦 Installation & Setup

### Prerequisites
- Node.js 18 or higher
- MongoDB Atlas account (recommended - free) OR local MongoDB installation
- npm or yarn

### MongoDB Setup (IMPORTANT!)

**Option 1: MongoDB Atlas (Cloud) - RECOMMENDED ⭐**

1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster (M0)
3. Create database user (username + password)
4. Whitelist your IP (or use 0.0.0.0/0 for testing)
5. Get connection string
6. Update `backend/.env` with your connection string

**Option 2: Local MongoDB**

Install MongoDB from https://www.mongodb.com/try/download/community

📖 **Detailed instructions:** See `MONGODB_SETUP.md`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Edit `backend/.env` file with your MongoDB connection string
   - For Atlas: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/book_inventory`
   - For Local: `mongodb://localhost:27017/book_inventory`

4. Start the server:
```bash
npm start
```

**Expected output:**
```
🚀 Server running on http://localhost:5000
✅ Connected to MongoDB - book_inventory database
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🗄️ Database Schema

### Book Model
```javascript
{
  title: String (required),
  author: String (required),
  genre: String (required),
  price: Number (required, min: 0),
  stock: Number (default: 0, min: 0),
  publishedYear: Number (optional),
  createdAt: Date (default: now)
}
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books (supports search/filter) |
| POST | `/api/books` | Add a new book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

### Query Parameters (GET /api/books)
- `search`: Search across title, author, and genre
- `genre`: Filter by specific genre
- `author`: Filter by specific author

## 📱 Application Features

### Book Management
- **Add Books**: Form with validation for all required fields
- **View Books**: Table view with all book details
- **Edit Books**: Modal dialog for updating book information
- **Delete Books**: Confirmation dialog before deletion

### User Interface
- **Search Bar**: Real-time search functionality
- **Statistics Cards**: Visual display of inventory metrics
- **Dark Mode**: Theme toggle for comfortable viewing
- **Responsive Design**: Works on desktop and mobile devices

## 🎨 UI Components

1. **AddBookForm**: Dialog for adding new books
2. **EditBookModal**: Dialog for editing existing books
3. **DeleteConfirmation**: Confirmation dialog for deletions
4. **BookList**: Table displaying all books with actions
5. **Statistics Cards**: Dashboard cards showing inventory stats

## 🔧 Project Structure

```
book-inventory/
├── backend/
│   ├── models/
│   │   └── Book.js
│   ├── routes/
│   │   └── books.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── AddBookForm.js
    │   │   ├── BookList.js
    │   │   ├── EditBookModal.js
    │   │   └── DeleteConfirmation.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## ✅ Validation Rules

- **Title**: Required, string
- **Author**: Required, string
- **Genre**: Required, string
- **Price**: Required, number, minimum 0
- **Stock**: Optional, number, minimum 0, default 0
- **Published Year**: Optional, number, between 1000 and current year

## 🚦 Running the Application

1. Start MongoDB (if running locally):
```bash
mongod
```

2. Start the backend server:
```bash
cd backend
npm start
```

3. Start the frontend (in a new terminal):
```bash
cd frontend
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## 📝 Usage

1. **Adding a Book**: Click "Add New Book" button, fill in the form, and submit
2. **Viewing Books**: All books are displayed in the main table
3. **Searching**: Use the search bar to filter books by title, author, or genre
4. **Editing**: Click the edit icon next to any book to modify its details
5. **Deleting**: Click the delete icon and confirm to remove a book
6. **Dark Mode**: Toggle the theme using the sun/moon icon in the header

## 🎯 Key Features Implemented

- [x] MongoDB database named "book_inventory"
- [x] Book model with all required fields
- [x] All CRUD API routes with Express Router
- [x] React components for Add, List, Edit, and Delete
- [x] Axios for API integration
- [x] Dynamic UI updates (no manual refresh)
- [x] Material-UI styling
- [x] Proper folder structure
- [x] Search and filter functionality
- [x] Total book count and out-of-stock display
- [x] Dark mode toggle
- [x] Toast notifications

## 🐛 Error Handling

- Client-side validation for all form inputs
- Server-side validation with meaningful error messages
- Toast notifications for user feedback
- Proper HTTP status codes
- Try-catch blocks for all async operations

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Student Project - Full-Stack Development Exam

---

Made with ❤️ using React, Node.js, and MongoDB
