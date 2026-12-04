
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

const STORAGE_KEY = "skycast-temperature-unit";
const THEME_KEY = "skycast-theme";

function readSavedUnit() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "fahrenheit"
      ? "fahrenheit"
      : "celsius";
  } catch {
    return "celsius";
  }
}

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "light"
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

export default function App() {
  const [unit, setUnit] = useState(readSavedUnit);
  const [theme, setTheme] = useState(readSavedTheme);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, unit);
    } catch {
      // Storage unavailable
    }
  }, [unit]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Storage unavailable
    }
  }, [theme]);

  return (
    <div className={`app ${theme}`}>
      <Navbar
        unit={unit}
        onUnitChange={setUnit}
        theme={theme}
        onThemeChange={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
      />

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home unit={unit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <div className="panel">
                <h1>Page not found</h1>
                <p>Use the navigation links to return home.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <footer className="site-footer">
        SkyCast · Weather data provided by Open-Meteo
      </footer>
    </div>
  );
}
