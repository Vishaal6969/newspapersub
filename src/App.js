import React, { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import Subscribe from './Components/Subscribe';

function App() {
  const [darkMode, setDarkmode] = useState("light");
  
  const toggleTheme = () => {
    setDarkmode(prev => prev === "light" ? "dark" : "light");
  }; 
  
  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <Subscribe darkMode={darkMode} />
    </>
  );
}

export default App;
