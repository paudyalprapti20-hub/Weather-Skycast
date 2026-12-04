
import { NavLink } from "react-router-dom";

export default function Navbar({
  unit,
  onUnitChange,
  theme,
  onThemeChange
}) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">

        <NavLink className="brand" to="/" end>
          <span className="brand-icon">☀</span>
          <span>SkyCast</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <label className="unit-control" htmlFor="temperature-unit">
          <span>Unit</span>
          <select
            id="temperature-unit"
            value={unit}
            onChange={(event) =>
              onUnitChange(event.target.value)
            }
          >
            <option value="celsius">°C</option>
            <option value="fahrenheit">°F</option>
          </select>
        </label>

        <button
          className="theme-toggle"
          onClick={onThemeChange}
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>

      </nav>
    </header>
  );
}
