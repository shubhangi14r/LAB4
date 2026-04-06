import React from 'react';
import WelcomeMessage from './WelcomeMessage';

function App() {
  return (
    <div className="App" style={{ maxWidth: '700px', margin: '40px auto' }}>
      
      {/* Student Identification Header */}
      <div style={{ 
        padding: '10px', 
        marginBottom: '20px', 
        border: '2px solid #282c34', 
        borderRadius: '8px', 
        backgroundColor: '#e7f3ff',
        textAlign: 'center' 
      }}>
        <h3 style={{ margin: '5px 0' }}>Student Name: Shubhangi Ranjan</h3>
        <h4 style={{ margin: '5px 0' }}>Reg No: 24BCT0080</h4>
      </div>

      {/* Rendering the component with props */}
      <WelcomeMessage name="Shubhangi Ranjan" city="Vellore" />
      
    </div>
  );
}

export default App;

