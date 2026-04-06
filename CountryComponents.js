export const fetchCountry = async (name) => {
  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);
    if (!response.ok) throw new Error('Country not found');
    return await response.json();
  } catch (error) {
    console.error("Error fetching country:", error);
    return [];
  }
};
import React from 'react';

export const Header = () => (
  <header style={{ padding: '20px', backgroundColor: '#00796b', color: 'white', borderRadius: '8px' }}>
    <h1>Global Country Explorer</h1>
  </header>
);

export const CountryCard = ({ country }) => (
  <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', backgroundColor: '#fff', textAlign: 'center' }}>
    <img src={country.flags.png} alt={country.name.common} style={{ width: '100px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
    <h3 style={{ color: '#00796b' }}>{country.name.common}</h3>
    <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
    <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
    <p><strong>Region:</strong> {country.region}</p>
  </div>
);
