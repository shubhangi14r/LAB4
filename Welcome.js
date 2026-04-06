import React from "react";

// Functional component with props
function Welcome(props) {
  return (
    <div style={{ textAlign: "center", color: "blue" }}>
      {/* Display name */}
      <h1>Hello {props.name}!</h1>

      {/* Display city */}
      <p>Welcome to {props.city}</p>

      <p>This is your personalized React app.</p>
    </div>
  );
}

// Export component
export default function Wrapper() {
  // Wrapper used so App can call directly
  return <Welcome name="Shubhi" city="Vellore" />;
}