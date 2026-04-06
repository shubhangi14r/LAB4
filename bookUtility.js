export const fetchBooks = async (query) => {
  // Enter your API Key below
  const API_KEY = 'AIzaSyCCMmvsNYGeEpnynblHBS4oDcn3UJUPA-k'; 
  const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&key=${API_KEY}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    return data.items ? data.items.map(item => ({
      id: item.id,
      title: item.volumeInfo.title,
      author: item.volumeInfo.authors ? item.volumeInfo.authors.join(', ') : 'Unknown Author',
      image: item.volumeInfo.imageLinks ? item.volumeInfo.imageLinks.thumbnail : 'https://via.placeholder.com/150',
      publisher: item.volumeInfo.publisher || 'Not Available',
      year: item.volumeInfo.publishedDate ? item.volumeInfo.publishedDate.substring(0, 4) : 'N/A'
    })) : [];
  } catch (error) {
    console.error("Error fetching books:", error);
    return [];
  }
};