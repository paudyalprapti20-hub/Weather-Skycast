const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Freezing drizzle",
  57: "Heavy freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Thunderstorm with heavy hail",
};

export async function getWeather(city, signal) {
  const geoParams = new URLSearchParams({
    name: city,
    count: "1",
    language: "en",
    format: "json",
  });

  const geoResponse = await fetch(`${GEOCODING_URL}?${geoParams}`, { signal });
  if (!geoResponse.ok) throw new Error("Could not find the selected city.");
  const geoData = await geoResponse.json();
  const place = geoData.results?.[0];

  if (!place) throw new Error(`No location results found for ${city}.`);

  const weatherParams = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code",
    timezone: "auto",
  });

  const weatherResponse = await fetch(`${FORECAST_URL}?${weatherParams}`, { signal });
  if (!weatherResponse.ok) throw new Error("Weather service is temporarily unavailable.");

  const weatherData = await weatherResponse.json();
  const current = weatherData.current;

  return {
    city: place.name,
    country: place.country,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    condition: WEATHER_CODES[current.weather_code] ?? "Unknown conditions",
    isDay: Boolean(current.is_day),
    updatedAt: current.time,
  };
}