import React, { useState } from 'react';

const GradeCalculator = () => {
  // Multiple useState Hooks for inputs and results
  const [m1, setM1] = useState('');
  const [m2, setM2] = useState('');
  const [m3, setM3] = useState('');
  const [average, setAverage] = useState(null);
  const [grade, setGrade] = useState('');

  const calculateResult = () => {
    // Type conversion and Average calculation
    const avg = (Number(m1) + Number(m2) + Number(m3)) / 3;
    setAverage(avg.toFixed(2));

    // Conditional rendering logic (if-else if-else)
    if (avg >= 90) setGrade('S (Outstanding)');
    else if (avg >= 80) setGrade('A (Excellent)');
    else if (avg >= 70) setGrade('B (Very Good)');
    else if (avg >= 60) setGrade('C (Good)');
    else if (avg >= 50) setGrade('D (Pass)');
    else setGrade('F (Fail)');
  };

  const containerStyle = {
    maxWidth: '400px',
    margin: '30px auto',
    padding: '20px',
    border: '2px solid #4CAF50',
    borderRadius: '10px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  };

  const inputStyle = {
    width: '80%',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '5px',
    border: '1px solid #ddd'
  };

  return (
    <div style={containerStyle}>
      <h2>Grade Calculator</h2>
      <input type="number" placeholder="Subject 1 Marks" value={m1} onChange={(e) => setM1(e.target.value)} style={inputStyle} />
      <input type="number" placeholder="Subject 2 Marks" value={m2} onChange={(e) => setM2(e.target.value)} style={inputStyle} />
      <input type="number" placeholder="Subject 3 Marks" value={m3} onChange={(e) => setM3(e.target.value)} style={inputStyle} />
      
      <button onClick={calculateResult} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px' }}>
        Calculate Grade
      </button>

      {average && (
        <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
          <h3>Average: {average}</h3>
          <h3 style={{ color: grade.includes('F') ? 'red' : 'green' }}>Grade: {grade}</h3>
        </div>
      )}
    </div>
  );
};

export default GradeCalculator;

