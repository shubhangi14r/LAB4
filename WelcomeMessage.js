import React from 'react';

const WelcomeMessage = (props) => {
  // Inline styling for the component
  const containerStyle = {
    padding: '25px',
    border: '2px solid #61dafb',
    borderRadius: '12px',
    backgroundColor: '#f9f9f9',
    textAlign: 'center',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    marginTop: '20px'
  };

  return (
    <div style={containerStyle}>
      <h1>Hello, <span style={{ color: '#61dafb' }}>{props.name}</span>!</h1>
      <p>Welcome to the React ecosystem. We heard you are joining us from <strong>{props.city}</strong>.</p>
      
      {/* Required additional paragraph */}
      <p style={{ lineHeight: '1.6', textAlign: 'justify', color: '#555' }}>
        This application is built using React functional components to create a modular and reusable user interface. 
        By utilizing Props (properties), we can seamlessly pass data like your name and city into the component for dynamic rendering. 
        The integration of JSX syntax allows us to write HTML-like structures directly within our JavaScript logic for better readability. 
        We use the modern ReactDOM.createRoot method to initialize our application and efficiently mount it to the document body. 
        Through direct DOM access using getElementById, React ensures that our personalized greeting is displayed perfectly in the browser.
      </p>
    </div>
  );
};
