import React, { useState } from 'react';
import { Header, Search, Dashboard } from './WeatherComponents';
import { fetchWeather } from './utils/weatherUtility';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = async () => {
    const data = await fetchWeather(city);
    setWeatherData(data);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', textAlign: 'center', fontFamily: 'Arial' }}>
      
      {/* Student Identification Confirmation */}
      <div style={{ padding: '10px', marginBottom: '20px', border: '1px solid #282c34', borderRadius: '5px', backgroundColor: '#f0f0f0' }}>
        <p style={{ margin: '0', fontWeight: 'bold' }}>Student Name: Shubhangi Ranjan</p>
        <p style={{ margin: '0', fontWeight: 'bold' }}>Reg No: 24BCT0080</p>
      </div>

      <Header />
      <Search city={city} setCity={setCity} onSearch={handleSearch} />
      <Dashboard data={weatherData} />
    </div>
  );
}

export default App;

