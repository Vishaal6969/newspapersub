import React from 'react';
import PropTypes from 'prop-types';

export default function Navbar(props) {
  return (
    <nav 
      className="navbar navbar-expand-lg" 
      data-bs-theme={props.darkMode}
      style={{
        backgroundColor: props.darkMode === "dark" ? "#1a202c" : "#2d3748",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
        transition: "background-color 0.3s ease"
      }}
    >
      <div className="container-fluid">
        <a 
          className="navbar-brand" 
          href="/" 
          style={{
            fontFamily: "Space Mono, monospace", 
            fontWeight: "bold", 
            fontSize: "24px",
            color: "#fff"
          }}
        >
          NewsPaper
        </a>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/">
                Pricing
              </a>
            </li>
          </ul>
        </div>
        <div className="form-check form-switch">
          <input 
            className="form-check-input" 
            type="checkbox" 
            role="switch" 
            id="switchCheckDefault"
            onChange={props.toggleTheme}
            checked={props.darkMode === "dark"}
          />
          <label 
            className="form-check-label" 
            htmlFor="switchCheckDefault" 
            style={{
              fontWeight: "bold",
              color: "#fff",
              cursor: "pointer",
              userSelect: "none"
            }}
          >
            Enable Dark Mode
          </label>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  darkMode: PropTypes.string.isRequired,
  toggleTheme: PropTypes.func.isRequired
};