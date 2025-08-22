import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Optional: Import global styles if you have any
// Create a root element to render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
// Render the App component into the root element
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);