import React, { useState } from 'react';
import { Header, CountryCard } from './CountryComponents';
import { fetchCountry } from './utils/countryUtility';

function App() {
  const [name, setName] = useState('');
  const [countries, setCountries] = useState([]);

  const handleSearch = async () => {
    const data = await fetchCountry(name);
    setCountries(data);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', textAlign: 'center', fontFamily: 'Arial' }}>
      <Header />
      <div style={{ margin: '20px 0' }}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter country name..." style={{ padding: '10px', width: '250px' }} />
        <button onClick={handleSearch} style={{ padding: '10px 20px', marginLeft: '10px', backgroundColor: '#00796b', color: 'white', border: 'none', cursor: 'pointer' }}>Explore</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {countries.map((c, i) => <CountryCard key={i} country={c} />)}
      </div>
    </div>
  );
}

export default App;

