# SkyCast Weather Dashboard

A responsive React weather dashboard with three client-side routes, live weather data, and a saved temperature-unit preference.

## Technology stack

- **React** — component-based user interface and state management.
- **React Router DOM** — navigation between `/`, `/about`, and `/contact` without full-page reloads.
- **Vite** — local development server and production build tool.
- **Open-Meteo** — free geocoding and weather REST APIs.
- **Local Storage** — saves the Celsius/Fahrenheit preference in the browser.

## API choice

This project uses [Open-Meteo](https://open-meteo.com/), which provides weather and geocoding endpoints without requiring an API key for this demo.

1. The geocoding endpoint converts the selected city name into latitude and longitude: `https://geocoding-api.open-meteo.com/v1/search`.
2. The forecast endpoint uses those coordinates to retrieve current temperature, relative humidity, apparent temperature, day/night status, and a weather code: `https://api.open-meteo.com/v1/forecast`.

The app translates the weather code into a readable condition. No `.env` file or API key is required. Please review Open-Meteo's terms and attribution requirements before using the project commercially.

## Project structure

```text
weather-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   └── Navbar.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   └── Contact.jsx
    └── services/
        └── weatherApi.js
```

## Run locally

You need Node.js (LTS recommended) and npm.

```bash
# 1. Move into the project folder
cd weather-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Features

- **Home (`/`)** — fetches Kathmandu weather on initial mount and refreshes when a different city is selected. The dropdown includes Kathmandu, London, New York, Tokyo, Sydney, and Dubai.
- **About (`/about`)** — describes the application technology stack.
- **Contact (`/contact`)** — accessible Name, Email, and Message form with explicitly associated labels. It is a front-end demo and does not send email or store submissions on a server.
- **Temperature preference** — choose Celsius or Fahrenheit in the shared navigation bar. The selection is saved under `skycast-temperature-unit` in Local Storage and restored after a refresh.

## Notes on React effects

The weather effect depends only on `city`, so it runs when the selected city changes rather than on every render. An `AbortController` cancels an earlier request when a new city is selected or the component unmounts. The temperature unit is only a display conversion, so changing it does not make an unnecessary API request.

React Strict Mode may run effects an extra time during development to help identify side-effect issues. This is expected; it does not indicate an infinite render loop.
