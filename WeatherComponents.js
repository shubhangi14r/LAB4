import React from 'react';

// Header Component
export const Header = () => (
  <header style={{ backgroundColor: '#282c34', padding: '10px', color: 'white', borderRadius: '8px' }}>
    <h1>SkyCast Weather Dashboard</h1>
  </header>
);

// Search Component
export const Search = ({ city, setCity, onSearch }) => (
  <div style={{ margin: '20px 0' }}>
    <input 
      type="text" 
      placeholder="Enter city name..." 
      value={city} 
      onChange={(e) => setCity(e.target.value)}
      style={{ padding: '10px', width: '200px', borderRadius: '4px', border: '1px solid #ccc' }}
    />
    <button onClick={onSearch} style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#61dafb', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
      Search
    </button>
  </div>
);

// Dashboard Component
export const Dashboard = ({ data }) => {
  if (!data) return <p>Search for a city to see weather details.</p>;

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9', textAlign: 'left' }}>
      <h2>{data.name}, {data.sys.country}</h2>
      <p><strong>Temperature:</strong> {data.main.temp}°C</p>
      <p><strong>Description:</strong> {data.weather[0].description}</p>
      <p><strong>Humidity:</strong> {data.main.humidity}%</p>
      <p><strong>Wind Speed:</strong> {data.wind.speed} m/s</p>
    </div>
  );
};
