import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi.js";

const CITIES = ["Kathmandu", "London", "New York", "Tokyo", "Sydney", "Dubai"];

function toDisplayTemperature(value, unit) {
  if (typeof value !== "number") return "—";
  const converted = unit === "fahrenheit" ? (value * 9) / 5 + 32 : value;
  return `${Math.round(converted)}°${unit === "fahrenheit" ? "F" : "C"}`;
}

export default function Home({ unit }) {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");
      try {
        const result = await getWeather(city, controller.signal);
        setWeather(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load weather right now.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [city]);

  return (
    <section className="dashboard">
      <div className="intro">
        <p className="eyebrow">LIVE WEATHER</p>
        <h1>Weather, at a glance.</h1>
        <p className="muted">Check current conditions in cities around the world.</p>
      </div>

      <div className="city-picker panel">
        <div>
          <label htmlFor="city-select">Choose a city</label>
          <p className="muted small">Weather updates automatically when you change the city.</p>
        </div>
        <select id="city-select" value={city} onChange={(event) => setCity(event.target.value)}>
          {CITIES.map((name) => <option key={name} value={name}>{name}</option>)}
        </select>
      </div>

      {loading && <div className="panel status" role="status">Loading current weather for {city}…</div>}
      {error && <div className="panel error" role="alert">{error} Please try another city or refresh the page.</div>}

      {!loading && !error && weather && (
        <article className="weather-card">
          <div className="weather-top">
            <div>
              <p className="eyebrow">CURRENT WEATHER</p>
              <h2>{weather.city}, {weather.country}</h2>
              <p className="muted">{weather.condition}</p>
            </div>
            <span className="weather-symbol" aria-hidden="true">{weather.isDay ? "☀️" : "🌙"}</span>
          </div>

          <div className="temperature">{toDisplayTemperature(weather.temperature, unit)}</div>
          <p className="feels-like">Feels like {toDisplayTemperature(weather.feelsLike, unit)}</p>

          <div className="metrics">
            <div className="metric">
              <span className="metric-icon" aria-hidden="true">💧</span>
              <div><p className="muted small">Humidity</p><strong>{weather.humidity}%</strong></div>
            </div>
            <div className="metric">
              <span className="metric-icon" aria-hidden="true">🌡️</span>
              <div><p className="muted small">Temperature</p><strong>{toDisplayTemperature(weather.temperature, unit)}</strong></div>
            </div>
          </div>
          <p className="updated">Weather observation: {weather.updatedAt.replace("T", " ")} (local time)</p>
        </article>
      )}
    </section>
  );
}