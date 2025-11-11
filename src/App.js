import React, { useState, useEffect, useMemo, useRef } from 'react';

// --- SVG Icon Components ---
// (Using inline SVGs to avoid 'lucide-react' dependency)
const Sun = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const Moon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const CloudSun = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
    <path d="M12 2v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="M12 16c-3.5 0-6.2-2 7.2-5.5 2.4 2 3.1 4.9 1.4 7.2" />
    <path d="M20 12h2" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
    <path d="M12.8 20.8c-2.4.6-5-.8-6.3-3" />
  </svg>
);

const CloudMoon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    <path d="M12.8 20.8c-2.4.6-5-.8-6.3-3" />
    <path d="M12 16c-3.5 0-6.2-2 7.2-5.5 2.4 2 3.1 4.9 1.4 7.2" />
  </svg>
);

const Cloud = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
  </svg>
);

const CloudRain = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
    <path d="M16 14v6" />
    <path d="M8 14v6" />
    <path d="M12 16v6" />
  </svg>
);

const CloudLightning = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M6 16.326A7 7 0 1 1 17.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
    <path d="m13 12-3 5h4l-3 5" />
  </svg>
);

const CloudSnow = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
    <path d="M16 14v6" />
    <path d="M8 14v6" />
    <path d="M12 16v6" />
    <path d="m10 14-2 2 2 2" />
    <path d="m14 18 2 2-2 2" />
  </svg>
);

const Wind = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
    <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
    <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
  </svg>
);

const Search = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const Sunrise = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2v8" />
    <path d="m4.93 10.93 1.41 1.41" />
    <path d="M2 18h2" />
    <path d="M20 18h2" />
    <path d="m17.66 12.34 1.41-1.41" />
    <path d="M22 22H2" />
    <path d="M8 6l4-4 4 4" />
    <path d="M16 18a4 4 0 0 0-8 0" />
  </svg>
);

const Sunset = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 10v8" />
    <path d="m4.93 10.93 1.41 1.41" />
    <path d="M2 18h2" />
    <path d="M20 18h2" />
    <path d="m17.66 12.34 1.41-1.41" />
    <path d="M22 22H2" />
    <path d="M16 6l-4 4-4-4" />
    <path d="M16 18a4 4 0 0 0-8 0" />
  </svg>
);

const Thermometer = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
  </svg>
);

const Droplet = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z" />
  </svg>
);

const Eye = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const Loader2 = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const AlertTriangle = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

// --- Simple UI Components (Card, Input, Alert) ---

const Card = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-xl border bg-card text-card-foreground shadow ${className}`}
    {...props}
  >
    {children}
  </div>
));
Card.displayName = "Card";

const CardHeader = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={`flex flex-col space-y-1.5 p-6 ${className}`} {...props}>
    {children}
  </div>
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(({ className, children, ...props }, ref) => (
  <h3
    ref={ref}
    className={`font-semibold leading-none tracking-tight ${className}`}
    {...props}
  >
    {children}
  </h3>
));
CardTitle.displayName = "CardTitle";

const CardContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 ${className}`} {...props}>
    {children}
  </div>
));
CardContent.displayName = "CardContent";

const Input = React.forwardRef(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={`flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

const Alert = React.forwardRef(({ className, variant, children, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={`relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground ${className}`}
    {...props}
  >
    {children}
  </div>
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef(({ className, children, ...props }, ref) => (
  <h5
    ref={ref}
    className={`mb-1 font-medium leading-none tracking-tight ${className}`}
    {...props}
  >
    {children}
  </h5>
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={`text-sm [&_p]:leading-relaxed ${className}`} {...props}>
      {children}
    </div>
  )
);
AlertDescription.displayName = "AlertDescription";

// --- New Animation Components ---

const GlobalStyles = () => (
  <style>{`
    @keyframes fall {
      0% { transform: translateY(-100px); opacity: 0; }
      100% { transform: translateY(100vh); opacity: 1; }
    }

    .rain-drop {
      position: fixed;
      left: 0;
      top: 0;
      width: 1px;
      height: 50px;
      background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.4));
      animation: fall 1s linear infinite;
      opacity: 0;
      z-index: 0;
      pointer-events: none;
    }

    @keyframes snow-fall {
        0% { transform: translateY(-100px) rotate(0deg); opacity: 0; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0.8; }
    }

    .snowflake {
        position: fixed;
        top: -100px;
        width: 5px;
        height: 5px;
        background: white;
        border-radius: 50%;
        opacity: 0;
        animation: snow-fall 10s linear infinite;
        pointer-events: none;
        z-index: 0;
    }

    /* Animate 'transform' for performance, not 'left' */
    @keyframes drift {
      0% { transform: translateX(-200px); } /* Start 200px off-screen left */
      100% { transform: translateX(calc(100vw + 200px)); } /* End 200px off-screen right */
    }

    /* New animation for sun rays */
    @keyframes shine {
      0% {
        transform: scale(0.5) rotate(0deg);
        opacity: 0.8;
      }
      100% {
        transform: scale(2) rotate(360deg);
        opacity: 0;
      }
    }

    /* Ensure app content stays on top */
    .app-content {
      position: relative;
      z-index: 1;
    }
  `}</style>
);

const SunnyEffect = () => {
  const rays = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      // Randomly position rays near edges, some within the screen
      const edge = Math.random();
      let left, top;
      if (edge < 0.25) { // Top edge
        top = `${Math.random() * 10}vh`;
        left = `${Math.random() * 100}vw`;
      } else if (edge < 0.5) { // Right edge
        top = `${Math.random() * 100}vh`;
        left = `${90 + Math.random() * 10}vw`;
      } else if (edge < 0.75) { // Bottom edge
        top = `${90 + Math.random() * 10}vh`;
        left = `${Math.random() * 100}vw`;
      } else { // Left edge
        top = `${Math.random() * 100}vh`;
        left = `${Math.random() * 10}vw`;
      }

      return {
        id: i,
        left,
        top,
        size: `${50 + Math.random() * 100}px`,
        duration: `${3 + Math.random() * 5}s`,
        delay: `-${Math.random() * 8}s`, // Negative delay for immediate start
      };
    });
  }, []); // Only generate rays once

  return (
    <div className="sunny-effect-container fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {rays.map(ray => (
        <div
          key={ray.id}
          className="absolute rounded-full bg-yellow-300/30 blur-lg"
          style={{
            left: ray.left,
            top: ray.top,
            width: ray.size,
            height: ray.size,
            animation: `shine ${ray.duration} linear infinite`,
            animationDelay: ray.delay,
          }}
        />
      ))}
    </div>
  );
};

const WeatherAnimation = React.memo(({ weatherCode }) => {
  const code = weatherCode ? weatherCode.slice(0, 2) : null;
  const isDay = weatherCode ? weatherCode.endsWith('d') : false;

  // Render SunnyEffect only for clear day
  if (code === "01" && isDay) {
    return <SunnyEffect />;
  }

  if (code === "09" || code === "10") { // Rain
    return (
      <div className="rain-container fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {[...Array(50)].map((_, i) => (
          <div
            className="rain-drop"
            key={i}
            style={{
              left: `${Math.random() * 100}vw`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${0.5 + Math.random() * 0.5}s`
            }}
          />
        ))}
      </div>
    );
  }

  if (code === "13") { // Snow
    return (
      <div className="snow-container fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {[...Array(50)].map((_, i) => (
          <div
            className="snowflake"
            key={i}
            style={{
              left: `${Math.random() * 100}vw`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>
    );
  }

  if (code === "02" || code === "03" || code === "04") { // Clouds
    return (
      <div className="cloud-container fixed top-0 left-0 w-full h-[60vh] overflow-hidden pointer-events-none z-0">
        {[...Array(8)].map((_, i) => (
          <Cloud
            key={i}
            className="absolute text-white/20" // Use opacity for softness
            style={{
              top: `${Math.random() * 50}vh`, // Scatter in the top 60% of viewport
              width: `${70 + Math.random() * 100}px`, // Random sizes
              height: `${70 + Math.random() * 100}px`,
              animation: `drift ${20 + Math.random() * 20}s linear infinite`, // Random speeds
              animationDelay: `-${Math.random() * 40}s`, // UPDATED to negative delay
            }}
          />
        ))}
      </div>
    );
  }

  if (code === "50") { // Mist/Fog (using Wind icon)
    return (
      <div className="wind-container fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <Wind
            key={i}
            className="absolute text-white/10" // Very subtle
            style={{
              top: `${Math.random() * 100}vh`, // Full height
              width: `${20 + Math.random() * 30}px`,
              height: `${20 + Math.random() * 30}px`,
              animation: `drift ${7 + Math.random() * 7}s linear infinite`, // Faster
              animationDelay: `-${Math.random() * 14}s`, // UPDATED to negative delay
            }}
          />
        ))}
      </div>
    );
  }

  return null;
});
WeatherAnimation.displayName = "WeatherAnimation";


// --- App Logic ---

// API Key for OpenWeatherMap
const API_KEY = "ee4c6227b00bd4f73f93bb3061a42782"; // User's API key

// Function to get dynamic background based on weather
const getBackgroundStyle = (weatherCode) => {
  const code = weatherCode ? weatherCode.slice(0, 2) : "01"; // Default to clear
  const isNight = weatherCode ? weatherCode.endsWith('n') : false;

  if (isNight) {
    return "from-gray-800 via-slate-900 to-black"; // Richer Night
  }

  switch (code) {
    case "01": // Clear
      return "from-blue-500 via-indigo-600 to-indigo-700"; // Deeper Sunny Day
    case "02": // Few clouds
    case "03": // Scattered clouds
    case "04": // Broken clouds
      return "from-slate-500 via-gray-600 to-slate-700"; // Moody Cloudy Day
    case "09": // Shower rain
    case "10": // Rain
      return "from-gray-600 via-slate-700 to-gray-800"; // Darker Rainy Day
    case "11": // Thunderstorm
      return "from-gray-700 via-gray-900 to-black"; // Stormy
    case "13": // Snow
      return "from-slate-300 via-gray-400 to-slate-400"; // Snowy Gray
    case "50": // Mist
      return "from-slate-400 via-gray-500 to-slate-600"; // Foggy
    default:
      return "from-slate-700 to-slate-900"; // Default dark
  }
};

// Helper to format UNIX timestamp to readable time
// Uses the timezone offset from the API for accuracy
const formatTime = (timestamp, timezoneOffsetInSeconds, options = {}) => {
  const defaultOptions = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: "UTC"
  };
  const mergedOptions = { ...defaultOptions, ...options };
  
  // Create a date object in UTC
  const date = new Date(timestamp * 1000);
  // Apply the city's timezone offset
  const localDate = new Date(date.getTime() + timezoneOffsetInSeconds * 1000);
  
  return localDate.toLocaleTimeString("en-US", mergedOptions);
};

// Simple fuzzy search helper function
const isFuzzyMatch = (searchTerm, target) => {
  const lowerTarget = target.toLowerCase();
  let sIdx = 0;
  let tIdx = 0;
  while (sIdx < searchTerm.length && tIdx < lowerTarget.length) {
    if (searchTerm[sIdx] === lowerTarget[tIdx]) {
      sIdx++;
    }
    tIdx++;
  }
  return sIdx === searchTerm.length;
};


function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  
  // 'selectedCity' is the object { lat, lon, name, country }
  const [selectedCity, setSelectedCity] = useState(null); 
  // 'currentCoords' is ONLY for the initial geolocation coords
  const [currentCoords, setCurrentCoords] = useState(null); 
  
  const [units, setUnits] = useState("metric"); // 'imperial' = F, 'metric' = C (Default C)
  
  // Reverted to old structure
  const [weather, setWeather] = useState(null); 
  const [forecast, setForecast] = useState(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isGeolocating, setIsGeolocating] = useState(true); // For initial load
  const [error, setError] = useState(null);
  
  const debounceTimeoutRef = useRef(null);

  // --- API Reverted ---
  const fetchWeatherAndForecast = async (lat, lon, currentUnits) => {
    setIsLoading(true);
    setError(null);
    setWeather(null);
    setForecast(null);
    
    try {
      const [weatherResponse, forecastResponse] = await Promise.all([
        // Old 'weather' endpoint
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${currentUnits}&appid=${API_KEY}`
        ),
        // Old 'forecast' endpoint
        fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${currentUnits}&appid=${API_KEY}`
        ),
      ]);

      if (!weatherResponse.ok) {
        throw new Error(`Failed to fetch current weather (Code: ${weatherResponse.status})`);
      }
      if (!forecastResponse.ok) {
        throw new Error(`Failed to fetch forecast data (Code: ${forecastResponse.status})`);
      }

      const weatherData = await weatherResponse.json();
      const forecastData = await forecastResponse.json();

      setWeather(weatherData); // Set current weather
      setForecast(forecastData); // Set forecast
      
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
      setIsGeolocating(false);
    }
  };


  // --- Geolocation Effect ---
  // On first load, try to get user's location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Geolocation Success
        const { latitude: lat, longitude: lon } = position.coords;
        setCurrentCoords({ lat, lon });
        // We'll fetch the name *after* the weather data loads
      },
      (geoError) => {
        // Geolocation Failed or Denied
        console.warn("Geolocation error:", geoError.message);
        // Default to Cologne, Germany
        const defaultCity = { lat: 50.9375, lon: 6.9603, name: "Cologne", country: "DE" };
        setSelectedCity(defaultCity); // Set the display name to Cologne
        setCurrentCoords({ lat: defaultCity.lat, lon: defaultCity.lon });
      }
    );
  }, []); // Empty array, runs ONCE on mount

  
  // Effect for fetching data when currentCoords or units change
  useEffect(() => {
    if (currentCoords) {
      fetchWeatherAndForecast(currentCoords.lat, currentCoords.lon, units);
    }
  }, [currentCoords, units]);

  
  // Effect for debouncing the search input
  useEffect(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    
    // Start search at 2 characters
    if (searchTerm.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    debounceTimeoutRef.current = setTimeout(() => {
      const fetchSuggestions = async () => {
        try {
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${searchTerm}&limit=5&appid=${API_KEY}`
          );
          if (!response.ok) {
            throw new Error("Failed to fetch city suggestions.");
          }
          const apiResults = await response.json();
          
          // Expanded famous cities list
          const famousCities = [
            { lat: 52.5200, lon: 13.4050, name: "Berlin", country: "DE" },
            { lat: 40.7128, lon: -74.0060, name: "New York", country: "US", state: "NY" },
            { lat: 51.5074, lon: -0.1278, name: "London", country: "GB" },
            { lat: 48.8566, lon: 2.3522, name: "Paris", country: "FR" },
            { lat: 35.6895, lon: 139.6917, name: "Tokyo", country: "JP" },
            { lat: 3.1390, lon: 101.6869, name: "Kuala Lumpur", country: "MY" },
            { lat: 34.0522, lon: -118.2437, name: "Los Angeles", country: "US", state: "CA" },
            { lat: -33.8688, lon: 151.2093, name: "Sydney", country: "AU" },
            { lat: 50.9375, lon: 6.9603, name: "Cologne", country: "DE" },
            { lat: 1.3521, lon: 103.8198, name: "Singapore", country: "SG" },
            { lat: 25.2048, lon: 55.2708, name: "Dubai", country: "AE" },
            { lat: 41.9028, lon: 12.4964, name: "Rome", country: "IT" },
            { lat: 19.4326, lon: -99.1332, name: "Mexico City", country: "MX" },
            { lat: 28.6139, lon: 77.2090, name: "New Delhi", country: "IN" },
            { lat: -22.9068, lon: -43.1729, name: "Rio de Janeiro", country: "BR" },
            { lat: 39.9042, lon: 116.4074, name: "Beijing", country: "CN" },
          ];

          const lowerSearchTerm = searchTerm.toLowerCase();

          // 1. Find famous cities that *fuzzy match* the search term
          const famousMatches = famousCities.filter(city => 
            isFuzzyMatch(lowerSearchTerm, city.name)
          );

          // 2. Create a set of famous matches for easy duplicate checking
          const famousMatchSet = new Set(famousMatches.map(city => `${city.name},${city.country}`));

          // 3. Filter API results to remove any duplicates
          const filteredApiResults = apiResults.filter(apiCity => {
            const apiCityIdentifier = `${apiCity.name},${apiCity.country}`;
            return !famousMatchSet.has(apiCityIdentifier);
          });


          // 4. Combine lists, with famous matches first
          const finalSuggestions = [...famousMatches, ...filteredApiResults];

          setSuggestions(finalSuggestions);
        } catch (err) {
          console.error("Error fetching suggestions:", err);
          setError(err.message);
          setSuggestions([]);
        }
      };
      
      fetchSuggestions();
    }, 300); // 300ms debounce

    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [searchTerm]);

  const handleSuggestionClick = (city) => {
    // We only need lat, lon, name, country, and state
    const cityToSelect = {
      lat: city.lat,
      lon: city.lon,
      name: city.name,
      country: city.country,
      state: city.state || null
    };
    
    setSelectedCity(cityToSelect); // Store the selected city details
    setCurrentCoords({ lat: city.lat, lon: city.lon }); // Trigger refetch
    setSearchTerm("");
    setSuggestions([]);
  };

  const backgroundClass = getBackgroundStyle(weather ? weather.weather[0].icon : null);
  const cardStyle = "bg-gray-900/40 backdrop-blur-lg border border-gray-700/50 shadow-lg text-gray-100";
  const unitsSymbol = units === "metric" ? "°C" : "°F";
  const windSpeedUnit = units === "metric" ? "m/s" : "mph";

  // Determine display name
  const displayName = selectedCity ? selectedCity.name : (weather ? weather.name : "Loading...");
  const displayCountry = selectedCity ? selectedCity.country : (weather ? weather.sys.country : "");

  return (
    <div className={`min-h-screen w-full text-foreground flex flex-col items-center justify-start p-4 sm:p-8 font-sans bg-gradient-to-br transition-all duration-1000 ${backgroundClass}`}>
      <GlobalStyles />
      <WeatherAnimation weatherCode={weather ? weather.weather[0].icon : null} />
      
      <div className="w-full max-w-lg app-content">
        <div className="flex justify-center items-center mb-6 relative">
          <h1 className="text-3xl font-bold text-center text-white shadow-sm">Weather App</h1>
          <button 
            onClick={() => setUnits(units === "imperial" ? "metric" : "imperial")}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm text-white font-semibold py-1.5 px-3 rounded-full text-sm transition-all hover:bg-white/50"
          >
            {unitsSymbol}
          </button>
        </div>
        
        <Card className="mb-4 bg-transparent border-none shadow-none">
          <CardContent className="p-0">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for a city..."
                className="pl-12 h-12 rounded-full bg-white/10 dark:bg-gray-800/90 text-white placeholder:text-gray-400 border-none shadow-md focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-0"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {suggestions.length > 0 && (
                <Card className="absolute top-full left-0 right-0 mt-2 z-10 shadow-xl bg-gray-800 rounded-2xl overflow-hidden border border-gray-700">
                  <CardContent className="p-2">
                    {suggestions.map((city, index) => (
                      <div
                        key={`${city.lat}-${city.lon}-${index}`}
                        className="p-3 text-sm text-gray-200 hover:bg-gray-700 rounded-md cursor-pointer"
                        onClick={() => handleSuggestionClick(city)}
                      >
                        {city.name}
                        {city.state ? `, ${city.state}` : ""}
                        , {city.country}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {isGeolocating && (
        <div className="text-center text-white mt-16 p-6">
          <Loader2 className="h-10 w-10 animate-spin mx-auto" />
          <p className="text-lg font-semibold mt-4">Finding your location...</p>
        </div>
      )}

      {isLoading && !isGeolocating && <Loader2 className="h-10 w-10 animate-spin mt-16 text-white" />}
      
      {error && (
          <Alert variant="destructive" className={`mt-4 max-w-lg backdrop-blur-sm bg-red-900/60 border-red-700/50 text-red-100 [&>svg]:text-red-200 ${cardStyle}`}>
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
      )}
      
      {!isGeolocating && !isLoading && !error && !weather && (
        <div className={`text-center text-gray-200 mt-16 p-6 rounded-lg max-w-lg ${cardStyle}`}>
          <p className="text-lg font-semibold">Welcome to the Weather App!</p>
          <p>We couldn't get your location. Please search for a city to begin.</p>
        </div>
      )}

      {/* Main Weather Display */}
      {!isLoading && !error && weather && forecast && (
        <div className="w-full max-w-lg animate-fade-in space-y-4">
          
          <CurrentWeatherCard 
            weather={weather}
            cardStyle={cardStyle} 
            unitsSymbol={unitsSymbol} 
            displayName={displayName}
            displayCountry={displayCountry}
          />
          <HourlyForecastCard 
            forecastList={forecast.list.slice(0, 8)} // Next 24 hrs
            timezone={weather.timezone} 
            cardStyle={cardStyle} 
            unitsSymbol={unitsSymbol} 
          />
          <DailyForecastCard 
            forecastList={forecast.list}
            cardStyle={cardStyle} 
            unitsSymbol={unitsSymbol} 
          />
          
          <WeatherDetailsCard 
            weather={weather} 
            cardStyle={cardStyle} 
            unitsSymbol={unitsSymbol} 
            windSpeedUnit={windSpeedUnit} 
          />

        </div>
      )}
    </div>
  );
}

// --- Components ---

function CurrentWeatherCard({ weather, cardStyle, unitsSymbol, displayName, displayCountry }) {
  if (!weather) return null;

  return (
    <Card className={`w-full max-w-lg ${cardStyle}`}>
      <CardContent className="p-6 text-center relative">
        <h2 className="text-2xl font-bold text-white pt-6">
          {displayName}, {displayCountry}
        </h2>
        <WeatherIcon
          iconCode={weather.weather[0].icon}
          className="w-32 h-32 text-white mx-auto"
        />
        <span className="text-7xl font-bold text-gray-100">
          {Math.round(weather.main.temp)}{unitsSymbol}
        </span>
        <p className="text-xl capitalize text-gray-300 mt-2">
          {weather.weather[0].description}
        </p>
        <p className="text-lg text-gray-300 mt-1">
          H: {Math.round(weather.main.temp_max)}{unitsSymbol} / L:{" "}
          {Math.round(weather.main.temp_min)}{unitsSymbol}
        </p>
      </CardContent>
    </Card>
  );
}

function HourlyForecastCard({ forecastList, timezone, cardStyle, unitsSymbol }) {
  if (!forecastList || forecastList.length === 0) return null;

  return (
    <Card className={`w-full max-w-lg ${cardStyle}`}>
      <CardHeader>
        <CardTitle className="text-2xl text-white">Hourly Forecast</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex overflow-x-auto gap-4 p-4 pt-0">
          {forecastList.map((item) => (
            <div
              key={item.dt}
              className="flex flex-col items-center justify-center min-w-[70px] p-3 bg-black/20 rounded-lg gap-2 text-center"
            >
              <div className="text-sm font-medium text-gray-300">
                {formatTime(item.dt, timezone).split(" ")[0]} 
                <span className="text-xs">{formatTime(item.dt, timezone).split(" ")[1]}</span>
              </div>
              <WeatherIcon
                iconCode={item.weather[0].icon}
                className="w-10 h-10 text-white"
              />
              <div className="text-lg font-semibold text-gray-200">
                {Math.round(item.main.temp)}{unitsSymbol}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// --- REVERTED DAILY FORECAST ---
function DailyForecastCard({ forecastList, cardStyle, unitsSymbol }) {
  
  // Process forecast data to get one forecast per day
  const dailyForecasts = useMemo(() => {
    if (!forecastList) return [];
    
    // Use reduce to group forecasts by day
    const dailyData = forecastList.reduce((acc, item) => {
      const date = item.dt_txt.split(" ")[0];
      if (!acc[date]) {
        acc[date] = {
          day: new Date(item.dt * 1000).toLocaleDateString("en-US", {
            weekday: "long",
          }),
          iconCode: item.weather[0].icon,
          minTemp: item.main.temp_min,
          maxTemp: item.main.temp_max,
        };
      } else {
        // Update min/max temps for the day
        acc[date].minTemp = Math.min(acc[date].minTemp, item.main.temp_min);
        acc[date].maxTemp = Math.max(acc[date].maxTemp, item.main.temp_max);
        // Use icon from around midday (12:00:00) if available
        if (item.dt_txt.includes("12:00:00")) {
          acc[date].iconCode = item.weather[0].icon;
        }
      }
      return acc;
    }, {});

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    // Convert object to array, filter out today, and take next 5 days
    return Object.values(dailyData)
      .filter((day, index) => Object.keys(dailyData)[index] !== today)
      .slice(0, 5);

  }, [forecastList]);


  if (!dailyForecasts || dailyForecasts.length === 0) return null;

  return (
    <Card className={`w-full max-w-lg ${cardStyle}`}>
      <CardHeader>
        <CardTitle className="text-2xl text-white">5-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        {dailyForecasts.length > 0 ? (
          <div className="flex flex-col gap-3">
            {dailyForecasts.map((day) => (
              <ForecastItem
                key={day.day}
                day={day.day}
                iconCode={day.iconCode}
                minTemp={day.minTemp}
                maxTemp={day.maxTemp}
                unitsSymbol={unitsSymbol}
              />
            ))}
          </div>
        ) : (
          <div className="h-32 flex justify-center items-center">
            <Loader2 className="h-8 w-8 animate-spin text-gray-300" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ForecastItem({ day, iconCode, minTemp, maxTemp, unitsSymbol }) {
  return (
    <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg transition-all duration-200 cursor-pointer hover:bg-white/20">
      <div className="text-base font-medium text-gray-300 w-1/3">
        {day}
      </div>
      <WeatherIcon iconCode={iconCode} className="w-10 h-10 text-white" />
      <div className="text-base font-semibold text-gray-200 w-1/3 text-right">
        {Math.round(maxTemp)}{unitsSymbol} / {Math.round(minTemp)}{unitsSymbol}
      </div>
    </div>
  );
}

function WeatherDetailsCard({ weather, cardStyle, unitsSymbol, windSpeedUnit }) {
  if (!weather) return null;

  const visibilityInKm = (weather.visibility / 1000).toFixed(1);
  const visibilityInMi = (weather.visibility / 1609).toFixed(1);
  const visibilityValue = unitsSymbol === "°C" ? `${visibilityInKm} km` : `${visibilityInMi} mi`;

  return (
    <Card className={`w-full max-w-lg ${cardStyle}`}>
      <CardHeader>
        <CardTitle className="text-2xl text-white">Weather Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <DetailItem 
            icon={<Sunrise className="w-6 h-6" />}
            label="Sunrise"
            value={formatTime(weather.sys.sunrise, weather.timezone)}
          />
          <DetailItem 
            icon={<Sunset className="w-6 h-6" />}
            label="Sunset"
            value={formatTime(weather.sys.sunset, weather.timezone)}
          />
          <DetailItem 
            icon={<Thermometer className="w-6 h-6" />}
            label="Feels Like"
            value={`${Math.round(weather.main.feels_like)}${unitsSymbol}`}
          />
          <DetailItem 
            icon={<Droplet className="w-6 h-6" />}
            label="Humidity"
            value={`${weather.main.humidity}%`}
          />
          <DetailItem 
            icon={<Wind className="w-6 h-6" />}
            label="Wind"
            value={`${Math.round(weather.wind.speed)} ${windSpeedUnit}`}
          />
          <DetailItem 
            icon={<Eye className="w-6 h-6" />}
            label="Visibility"
            value={visibilityValue}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function DetailItem({ icon, label, value }) {
  // Clone the icon element to add the className
  const iconWithClass = React.cloneElement(icon, {
    className: "w-6 h-6 text-gray-300"
  });

  return (
    <div className="flex items-center gap-3 p-3 bg-black/20 rounded-lg">
      {iconWithClass}
      <div>
        <div className="text-sm font-medium text-gray-400">{label}</div>
        <div className="text-lg font-semibold text-gray-200">{value}</div>
      </div>
    </div>
  );
}


function WeatherIcon({ iconCode, className }) {
  const iconMap = {
    "01d": <Sun className={className} />,
    "01n": <Moon className={className} />,
    "02d": <CloudSun className={className} />,
    "02n": <CloudMoon className={className} />,
    "03d": <Cloud className={className} />,
    "03n": <Cloud className={className} />,
    "04d": <Cloud className={className} />, // Often 'broken clouds'
    "04n": <Cloud className={className} />, // Often 'broken clouds'
    "09d": <CloudRain className={className} />,
    "09n": <CloudRain className={className} />,
    "10d": <CloudRain className={className} />, // Often 'light rain'
    "10n": <CloudRain className={className} />, // Often 'light rain'
    "11d": <CloudLightning className={className} />,
    "11n": <CloudLightning className={className} />,

    "13d": <CloudSnow className={className} />,
    "13n": <CloudSnow className={className} />,
    "50d": <Wind className={className} />, // Mist/Fog
    "50n": <Wind className={className} />, // Mist/Fog
  };

  return iconMap[iconCode] || <Sun className={className} />; // Default to Sun
}

export default App;