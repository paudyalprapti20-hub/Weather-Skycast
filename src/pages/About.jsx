
const technologies = [
  [
    "React",
    "React is a JavaScript library used to build the user interface of the application. It allows us to create reusable components and manage data using hooks such as useState and useEffect. In this project, React is used to build the weather dashboard and manage the selected city and weather information."
  ],
  [
    "React Router DOM",
    "React Router DOM is a routing library used to navigate between different pages without reloading the entire website. It is implemented using BrowserRouter, Routes, Route, and NavLink to create three pages: Home, About, and Contact."
  ],
  [
    "Vite",
    "Vite is a modern frontend build tool that provides a fast development environment for React applications. It is used to run the local development server, support fast updates during coding, and generate optimized files for production."
  ],
  [
    "Open-Meteo API",
    "Open-Meteo is a free weather API used to retrieve live weather information. In this project, its Geocoding API converts selected city names into geographical coordinates, while its Forecast API provides current temperature, humidity, apparent temperature, and weather conditions."
  ],
  [
    "JavaScript Fetch API",
    "The Fetch API is used to make asynchronous HTTP requests to the Open-Meteo REST API. It retrieves weather data from the server, converts the response into JSON format, and displays the information dynamically. It is also used with async/await and error handling."
  ],
  [
    "React Hooks (useState and useEffect)",
    "useState is used to manage application data, including the selected city, weather information, loading status, and temperature unit. useEffect is used to fetch weather data when the application loads and whenever the selected city changes."
  ],
  [
    "Browser Local Storage",
    "Local Storage is a browser feature used to store small amounts of data as key-value pairs. It is implemented to save the user's preferred temperature unit (Celsius or Fahrenheit), allowing the preference to remain available even after refreshing or reopening the browser."
  ],
  [
    "HTML and CSS",
    "HTML provides the basic structure of the application, including navigation, forms, headings, and content sections. CSS is used to style the dashboard, create layouts, customize colors, and make the application responsive across different screen sizes."
  ]
];

export default function About() {
  return (
    <section className="content-page">
      <p className="eyebrow">ABOUT THE PROJECT</p>
      <h1>Built to make weather simple.</h1>

      <p className="lead">
        SkyCast is a React-based weather dashboard designed to provide
        real-time weather information for different cities around the world.
        The application allows users to check temperature, humidity, and
        current weather conditions. It also includes multiple pages,
        interactive city selection, and a persistent temperature preference.
        The following technologies and tools were used to develop this
        application:
      </p>

      <div className="stack-list">
        {technologies.map(([name, description]) => (
          <article className="panel stack-item" key={name}>
            <h2>{name}</h2>
            <p className="muted">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
