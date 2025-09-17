import React, { useState, useEffect } from "react";
import Weather from "./components/Weather"; // corrected path
import Todo from "./components/Todo";       // corrected path
import "./styles.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");
    if (savedTheme) setDarkMode(JSON.parse(savedTheme));
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      localStorage.setItem("darkMode", !prev);
      return !prev;
    });
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header>
        <h1>Weather & To-Do App</h1>
        <button onClick={toggleDarkMode}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>
      <main>
        <Weather />
        <Todo />
      </main>
    </div>
  );
}

export default App;
