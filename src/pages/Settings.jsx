import { Link } from "react-router-dom";
import { useState } from "react";

function Settings({ theme, setTheme }) {
  const [showThemes, setShowThemes] =
  useState(false);

  return (
    <div className="analytics-container">

      <h1>Settings</h1>

      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      <h2>Theme</h2>

      <button
  onClick={() =>
    setShowThemes(!showThemes)
  }
>
  Theme Options
</button>
{showThemes && (
  <div className="theme-menu">   
    <button onClick={() => setTheme("dark")}>Dark Mode</button>
    <button onClick={() => setTheme("light")}>Light Mode</button>
    <button onClick={() => setTheme("neon")}>Neon Mode</button>
  </div>
)}
<p>Current Theme: {theme}</p>
    </div>
  );
}

export default Settings;