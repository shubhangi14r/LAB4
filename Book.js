.App {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  text-align: center;
  background-color: #f4f7f6;
  min-height: 100vh;
  padding: 20px;
}

.app-header h1 {
  color: #2c3e50;
  margin-bottom: 5px;
}

.student-info {
  margin-bottom: 30px;
  color: #555;
  font-size: 0.9rem;
  border-bottom: 2px solid #3498db;
  display: inline-block;
  padding: 0 20px 10px 20px;
}

.student-info p {
  margin: 2px 0;
}

.search-container {
  margin-bottom: 40px;
}

.search-container input {
  padding: 12px;
  width: 300px;
  border: 1px solid #ccc;
  border-radius: 4px 0 0 4px;
  outline: none;
}

.search-container button {
  padding: 12px 20px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
}

.book-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
  max-width: 1200px;
  margin: 0 auto;
}

.book-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.book-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.book-info {
  padding: 15px;
  text-align: left;
}