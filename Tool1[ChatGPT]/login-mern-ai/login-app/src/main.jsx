import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css"; // Import global CSS styles for the app

/**
 * Entry point of the React application
 * - Creates the root element
 * - Renders the App component
 * - Uses React.StrictMode for highlighting potential problems in development
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);