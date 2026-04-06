import React, { useState } from 'react';
import { fetchBooks } from './book';
import './App.css';

/**
 * Name: Shubhangi Ranjan
 * Reg No: 24BCT0080
 * Problem Statement: 7 - Book Explorer
 */

// Header component with student details
const Header = () => (
  <header className="app-header">
    <h1>Book Explorer</h1>
    <div className="student-info">
      <p><strong>Name:</strong> Shubhangi Ranjan</p>
      <p><strong>Reg No:</strong> 24BCT0080</p>
    </div>
  </header>
);

// Search component
const Search = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleAction = (e) => {
    e.preventDefault(); // Prevents page reload
    if (input.trim()) onSearch(input);
  };

  return (
    <form className="search-container" onSubmit={handleAction}>
      <input 
        type="text" 
        placeholder="Enter book title or keyword..." 
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};

// BookCard component
const BookCard = ({ book }) => (
  <div className="book-card">
    <img src={book.image} alt={book.title} />
    <div className="book-info">
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Publisher:</strong> {book.publisher}</p>
      <p><strong>Year:</strong> {book.year}</p>
    </div>
  </div>
);

// BookList component
const BookList = ({ books }) => (
  <div className="book-grid">
    {books.map(book => (
      <BookCard key={book.id} book={book} />
    ))}
  </div>
);

function App() {
  const [books, setBooks] = useState([]);

  const searchBooks = async (query) => {
    const data = await fetchBooks(query);
    setBooks(data);
  };

  return (
    <div className="App">
      <Header />
      <Search onSearch={searchBooks} />
      {books.length > 0 ? <BookList books={books} /> : <p>No books found. Try searching for a title!</p>}
    </div>
  );
}

export default App;