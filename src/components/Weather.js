// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Settings, Home, Sun, Cloud, Wind, Droplet, Gauge, ChevronDown, Search, ArrowRight, X } from 'lucide-react';

// // --- Placeholder Data Structure (for rendering the details cards) ---
// const getIconForCondition = (conditionText) => {
//   const text = conditionText.toLowerCase();
//   if (text.includes('sunny') || text.includes('clear')) return Sun;
//   if (text.includes('cloud') || text.includes('overcast')) return Cloud;
//   if (text.includes('rain') || text.includes('shower')) return Droplet;
//   if (text.includes('wind')) return Wind;
//   return Sun;
// };

// // Function to convert time from "2025-12-02 21:30" format to "21:30"
// const formatTime = (isoDateTime) => {
//     if (!isoDateTime) return 'Loading...';
//     try {
//         // Find the last space and take the part after it
//         const parts = isoDateTime.split(' ');
//         return parts.length > 1 ? parts[1] : isoDateTime;
//     } catch (e) {
//         return isoDateTime;
//     }
// };

// // Dummy data for the hourly forecast line at the bottom
// const DUMMY_HOURLY_FORECAST = [
//     { time: 'Now', temp: 10, icon: Sun },
//     { time: '22:00', temp: 9, icon: Cloud },
//     { time: '23:00', temp: 8, icon: Cloud },
//     { time: '00:00', temp: 6, icon: Cloud },
//     { time: '01:00', temp: 6, icon: Cloud },
//     { time: '02:00', temp: 5, icon: Cloud },
// ];


// // --- Main App Component ---
// export default function Weather() {
//   const [city, setCity] = useState('Chennai'); // Default city for initial render
//   const [inputCity, setInputCity] = useState('');
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // NOTE: In a real environment, you MUST replace this with a secure backend call
//   const API_KEY = "3359cf20aae24779b4b73343252904"; 
//   const API_URL = "https://api.weatherapi.com/v1/current.json";

//   const fetchWeather = async (targetCity) => {
//     if (!targetCity) {
//         setError("Please enter a city name.");
//         return;
//     }

//     setLoading(true);
//     setError(null);
//     setWeatherData(null);

//     const url = `${API_URL}?key=${API_KEY}&q=${targetCity}`;

//     try {
//       const response = await axios.get(url);
//       setWeatherData(response.data);
//       setCity(targetCity); // Update main city state on success
//     } catch (e) {
//       console.error("Weather fetching error:", e);
//       setError("City not found or error fetching data. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch data on initial load
//   useEffect(() => {
//     fetchWeather(city);
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   // Extract data for easy rendering
//   const locationName = weatherData?.location?.name || city;
//   const country = weatherData?.location?.country || '';
//   const currentTemp = weatherData?.current?.temp_c;
//   const conditionText = weatherData?.current?.condition?.text || 'Loading...';
//   const feelsLike = weatherData?.current?.feelslike_c;
//   const windKph = weatherData?.current?.wind_kph;
//   const humidity = weatherData?.current?.humidity;
//   const pressureHpa = weatherData?.current?.pressure_hpa;
//   const uvIndex = weatherData?.current?.uv;
//   const localTime = formatTime(weatherData?.location?.localtime);
//   const ConditionIcon = getIconForCondition(conditionText);


//   // Reusable Detail Card Component
//   const DetailCard = ({ Icon, title, value }) => (
//     <div className="flex flex-col p-3 m-1 bg-white/10 backdrop-blur-sm rounded-xl shadow-lg w-full h-24 transition-all duration-300 hover:scale-[1.02]">
//       <div className="flex items-center text-gray-200">
//         <Icon size={16} className="mr-2" />
//         <span className="font-semibold text-sm">{title}</span>
//       </div>
//       <div className="mt-1 text-2xl font-light text-white leading-none">
//         {value}
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen p-4 flex justify-center items-start bg-gray-900 transition-colors duration-500">
      
//       {/* Search Bar for Desktop/Tablet */}
//       <div className="hidden md:flex fixed top-0 left-0 right-0 justify-center p-4 z-20">
//         <div className="flex w-full max-w-lg bg-gray-800/80 backdrop-blur-lg rounded-full shadow-2xl p-2">
//             <input
//                 type="text"
//                 className="flex-grow bg-transparent text-white placeholder-gray-400 p-2 focus:outline-none ml-2"
//                 placeholder={`Search city (e.g., Paris, Tokyo)`}
//                 value={inputCity}
//                 onChange={(e) => setInputCity(e.target.value)}
//                 onKeyDown={(e) => e.key === 'Enter' && fetchWeather(inputCity)}
//                 disabled={loading}
//             />
//             <button
//                 onClick={() => fetchWeather(inputCity)}
//                 className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-full transition duration-300 disabled:opacity-50"
//                 disabled={loading}
//                 aria-label="Get Weather"
//             >
//                 {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Search size={20} />}
//             </button>
//         </div>
//       </div>
      
//       {/* Main Glassmorphism Card (Centered and Responsive) */}
//       <div className="relative w-full max-w-md mt-16 md:mt-24 bg-gray-700/50 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden p-6 text-white min-h-[80vh] flex flex-col justify-between">
        
//         {/* Loading/Error Feedback */}
//         {loading && (
//             <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/80 z-50 rounded-3xl">
//                 <div className="animate-spin h-8 w-8 border-4 border-white border-t-blue-500 rounded-full"></div>
//                 <p className="mt-4 text-white text-lg">Fetching Weather...</p>
//             </div>
//         )}

//         {/* Top Header Row (Time, Icons) */}
//         <header className="flex justify-between items-center mb-6">
//           <div className="text-3xl font-light tracking-wider">{localTime}</div>
//           {/* <div className="flex space-x-3 text-white">
//             <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Settings size={20} /></button>
//             <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Home size={20} /></button>
//           </div> */}
//         </header>

//         {/* City and Condition */}
//         <section className="flex flex-col mb-8">
//           <h2 className="text-5xl font-light border-b border-white/30 pb-2">{locationName}</h2>
//           <h2 className="text-2xl font-light  pb-2">{country}</h2>

//           <p className="text-2xl font-extralight opacity-75 pt-1 mt-1">{conditionText}</p>
//         </section>

//         {/* Temperature Block */}
//         <section className="flex items-center justify-between mb-8">
//           <div className="relative w-28 h-28 flex items-center justify-center rounded-full border-2 border-dashed border-white/50 opacity-75">
//             <ConditionIcon size={64} className="text-yellow-300" />
//             {/* Simulation of the dotted circle */}
//             <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
//                 <circle cx="50" cy="50" r="48" stroke="rgba(255,255,255,0.3)" strokeDasharray="2, 4" fill="none" strokeWidth="1" />
//             </svg>
//           </div>

//           <div className="text-right">
//             <p className="text-8xl font-thin leading-none">{currentTemp}°</p>
//             <p className="text-xl font-light opacity-80 mt-2">/ Real Feel</p>
//             <p className="text-4xl font-light leading-none">{feelsLike}°</p>
//           </div>
//         </section>
        
//         {/* Error Message Display */}
//         {error && (
//             <div className="flex items-center p-3 mb-4 bg-red-600/70 backdrop-blur rounded-xl shadow-xl text-sm font-medium">
//                 <X size={18} className="mr-2" />
//                 {error}
//             </div>
//         )}

//         {/* Details Section */}
//         <section className="mb-8">
//           <div className="flex justify-between items-center mb-3">
//             <h3 className="text-lg font-normal">Details:</h3>
//             <a href="https://weatherglobal.com" target="_blank" rel="noopener noreferrer" className="text-sm font-light px-3 py-1 bg-white/10 rounded-full hover:bg-white/20 transition flex items-center">
//                 weatherglobal.com
//                 <ArrowRight size={14} className="ml-1" />
//             </a>
//           </div>

//           <div className="grid grid-cols-2 gap-3">
//             <DetailCard Icon={Wind} title="Wind" value={windKph ? `${windKph} km/h` : '--'} />
//             <DetailCard Icon={Droplet} title="Humidity" value={humidity ? `${humidity}%` : '--'} />
//             <DetailCard Icon={ChevronDown} title="UV Index" value={uvIndex ? `${uvIndex}` : '--'} />
//             <DetailCard Icon={Gauge} title="Pressure" value={pressureHpa ? `${pressureHpa} hpa` : '--'} />
//           </div>
//         </section>

//         {/* Hourly Forecast (Simulated as Horizontal Scroll List) */}
//         <section className="mt-auto pt-4 border-t border-white/20">
//             <h3 className="text-lg font-normal mb-3">Hourly Forecast</h3>
//             <div className="flex overflow-x-scroll pb-2 space-x-6 scrollbar-hide">
//                 {DUMMY_HOURLY_FORECAST.map((hour, index) => (
//                     <div key={index} className="flex-shrink-0 text-center w-16">
//                         <p className="text-sm opacity-75">{hour.time}</p>
//                         <hour.icon size={24} className="my-1 mx-auto text-white" />
//                         <p className="text-lg font-medium">{hour.temp}°</p>
//                     </div>
//                 ))}
//             </div>
//         </section>

//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Settings, Home, Sun, Cloud, Wind, Droplet, Gauge, MapPin, Search, ArrowRight, X, Sunrise, Sunset, CloudLightning } from 'lucide-react';

// Helper to get the correct icon for weather conditions
const getIconForCondition = (conditionText) => {
  const text = conditionText.toLowerCase();
  if (text.includes('thunder') || text.includes('storm')) return CloudLightning;
  if (text.includes('sunny') || text.includes('clear')) return Sun;
  if (text.includes('cloud') || text.includes('overcast') || text.includes('partly cloudy')) return Cloud;
  if (text.includes('rain') || text.includes('shower')) return Droplet;
  if (text.includes('wind')) return Wind;
  return Sun;
};

// Function to convert time from "YYYY-MM-DD HH:MM" format to "HH:MM"
const formatTime = (isoDateTime) => {
    if (!isoDateTime) return 'Loading...';
    try {
        const parts = isoDateTime.split(' ');
        return parts.length > 1 ? parts[1] : isoDateTime;
    } catch (e) {
        return isoDateTime;
    }
};

// Helper to convert time (e.g., "06:17 AM" or "17:51") to minutes since midnight for slider logic
const timeToMinutes = (timeStr) => {
    if (!timeStr) return 0;
    
    const parts = timeStr.split(/[: ]/);
    let hours = parseInt(parts[0], 10);
    const minutes = parseInt(parts[1], 10);
    const modifier = parts[2]?.toLowerCase(); // AM/PM modifier

    if (modifier === 'pm' && hours !== 12) {
        hours += 12;
    } else if (modifier === 'am' && hours === 12) {
        hours = 0; // Midnight case
    }
    
    // If the time string is already in 24h format (like "17:51"), modifier will be undefined
    return hours * 60 + minutes;
};


// --- Main App Component ---
export default function App() {
  const [city, setCity] = useState('Chennai'); // Default city for initial render
  const [inputCity, setInputCity] = useState('Chennai');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = process.env.REACT_APP_API_KEY; 
  // FIX: Switched to forecast endpoint to get multi-day and sunrise/sunset data
  const API_URL = "https://api.weatherapi.com/v1/forecast.json";

  const fetchWeather = async (query) => {
    if (!query) {
        setError("Please enter a city name or use current location.");
        return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);

    // Query can be city name (string) or "lat,lon" (string)
    // Requesting 7 days of forecast data
    const url = `${API_URL}?key=${API_KEY}&q=${query}&days=7`; 

    try {
      const response = await axios.get(url);
      setWeatherData(response.data);
      // Update city state only with the location name returned by the API
      setCity(response.data.location.name); 
      setInputCity(response.data.location.name); // Also update the input field
    } catch (e) {
      console.error("Weather fetching error:", e);
      setError("Location not found or error fetching data. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  // Function to handle geolocation (Current Location feature)
  const fetchCurrentLocationWeather = () => {
    setLoading(true);
    setError(null);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetchWeather(`${lat},${lon}`); 
        },
        (geoError) => {
          setLoading(false);
          if (geoError.code === geoError.PERMISSION_DENIED) {
            setError("Location access denied. Please manually enter a city.");
          } else {
            setError("Could not retrieve current location.");
          }
          console.error("Geolocation Error:", geoError);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      setLoading(false);
      setError("Geolocation is not supported by this browser.");
    }
  };


  // Fetch data on initial load
  useEffect(() => {
    fetchWeather(city);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Extract data for easy rendering
  const locationName = weatherData?.location?.name || city;
  const state = weatherData?.location?.region ? `${weatherData.location.region}, ` : '';
  const country = weatherData?.location?.country || '';
  const currentTemp = weatherData?.current?.temp_c;
  const conditionText = weatherData?.current?.condition?.text || 'Loading...';
  const feelsLike = weatherData?.current?.feelslike_c;
  const windKph = weatherData?.current?.wind_kph;
  const humidity = weatherData?.current?.humidity;
  const pressureHpa = weatherData?.current?.pressure_mb;
  const uvIndex = weatherData?.current?.uv;
  const localTime = formatTime(weatherData?.location?.localtime);
  const ConditionIcon = getIconForCondition(conditionText);

  // New Forecast Data
  const todayForecast = weatherData?.forecast?.forecastday[0];
  const sunrise = todayForecast?.astro?.sunrise || '--';
  const sunset = todayForecast?.astro?.sunset || '--';
  const forecastDays = weatherData?.forecast?.forecastday || [];
  
  // Real Hourly Forecast Data (for today)
  const hourlyForecastData = todayForecast?.hour.map(hour => ({
    time: formatTime(hour.time),
    temp: Math.round(hour.temp_c),
    icon: getIconForCondition(hour.condition.text)
  })) || [];

  // --- Sunrise/Sunset Slider Logic ---
  const currentLocalTimeStr = weatherData?.location?.localtime?.split(' ')[1] || '00:00';
  const sunriseMinutes = timeToMinutes(sunrise);
  const sunsetMinutes = timeToMinutes(sunset);
  const currentTimeMinutes = timeToMinutes(currentLocalTimeStr);

  let sunProgress = 0;
  let daylightDuration = sunsetMinutes - sunriseMinutes;

  if (daylightDuration > 0) {
      if (currentTimeMinutes >= sunriseMinutes && currentTimeMinutes <= sunsetMinutes) {
          // Daytime
          const minutesElapsed = currentTimeMinutes - sunriseMinutes;
          sunProgress = (minutesElapsed / daylightDuration) * 100;
      } else if (currentTimeMinutes < sunriseMinutes) {
          // Before sunrise
          sunProgress = 0;
      } else {
          // After sunset (visual progress set to 100 for the night transition)
          sunProgress = 100;
      }
  }
  sunProgress = Math.min(100, Math.max(0, sunProgress)); // Clamp between 0 and 100
  // -------------------------------------


  // Reusable Detail Card Component
  const DetailCard = ({ Icon, title, value }) => (
    <div className="flex flex-col p-3 m-1 bg-white/10 backdrop-blur-sm rounded-xl shadow-lg w-full h-24 transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center text-gray-200">
        <Icon size={16} className="mr-2" />
        <span className="font-semibold text-sm">{title}</span>
      </div>
      <div className="mt-1 text-2xl font-light text-white leading-none">
        {value}
      </div>
    </div>
  );

  // Reusable 7-Day Forecast Item Component
  const ForecastItem = ({ date, dayOfWeek, Icon, minTemp, maxTemp }) => (
    <div className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0">
        <div className="flex-1 text-left text-sm font-medium">
            <span className="font-bold">{date}</span> {dayOfWeek}
        </div>
        <div className="flex items-center justify-center w-16">
            <Icon size={20} className="text-gray-200" />
        </div>
        <div className="w-20 text-right text-sm font-light">
            {minTemp}° / <span className="font-medium">{maxTemp}°</span>
        </div>
    </div>
  );


  return (
    <div className="min-h-screen p-4 flex justify-center items-start bg-gray-900 transition-colors duration-500">
      
      {/* Search Bar for Desktop/Tablet */}
      <div className="hidden md:flex fixed top-0 left-0 right-0 justify-center p-4 z-20">
        <div className="flex flex-col w-full max-w-lg bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-4">
            {/* Input and Search Button */}
            <div className="flex space-x-2">
                <input
                    type="text"
                    className="flex-grow bg-transparent text-white placeholder-gray-400 p-2 focus:outline-none rounded-full border border-white/20"
                    placeholder={`Search city (e.g., Paris, Tokyo)`}
                    value={inputCity}
                    onChange={(e) => setInputCity(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && fetchWeather(inputCity)}
                    disabled={loading}
                />
                <button
                    onClick={() => fetchWeather(inputCity)}
                    className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-full transition duration-300 disabled:opacity-50"
                    disabled={loading}
                    aria-label="Get Weather"
                >
                    {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Search size={20} />}
                </button>
            </div>
            
            {/* Current Location Button */}
            <button
                onClick={fetchCurrentLocationWeather}
                className="mt-3 flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-500 text-white py-2 rounded-xl transition duration-300 disabled:opacity-50 font-semibold"
                disabled={loading}
            >
                <MapPin size={20} />
                <span>Use Current Location</span>
            </button>
        </div>
      </div>
      
      {/* Main Glassmorphism Card (Centered and Responsive) */}
      <div className="relative w-full max-w-md mt-4 md:mt-24 bg-gray-700/50 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden p-6 text-white flex flex-col justify-between">
        
        {/* Mobile Search/Location Input (always visible inside the card) */}
        <div className="md:hidden mb-4 p-2 bg-gray-800/70 rounded-xl shadow-lg">
            <div className="flex space-x-2">
                <input
                    type="text"
                    className="flex-grow bg-transparent text-white placeholder-gray-400 p-2 focus:outline-none rounded-lg border border-white/10"
                    placeholder={`Search city...`}
                    value={inputCity}
                    onChange={(e) => setInputCity(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && fetchWeather(inputCity)}
                    disabled={loading}
                />
                <button
                    onClick={() => fetchWeather(inputCity)}
                    className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-lg transition duration-300 disabled:opacity-50"
                    disabled={loading}
                    aria-label="Get Weather"
                >
                    {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Search size={20} />}
                </button>
            </div>
            <button
                onClick={fetchCurrentLocationWeather}
                className="mt-3 w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg transition duration-300 disabled:opacity-50 font-medium text-sm"
                disabled={loading}
            >
                <MapPin size={18} />
                <span>Use Current Location</span>
            </button>
        </div>


        {/* Loading/Error Feedback */}
        {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/80 z-50 rounded-3xl">
                <div className="animate-spin h-8 w-8 border-4 border-white border-t-blue-500 rounded-full"></div>
                <p className="mt-4 text-white text-lg">Fetching Weather...</p>
            </div>
        )}

        {/* Top Header Row (Time, Icons) */}
        <header className="flex justify-between items-center mb-6">
          <div className="text-3xl font-light tracking-wider">{localTime}</div>
          {/* <div className="flex space-x-3 text-white">
            <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Settings size={20} /></button>
            <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Home size={20} /></button>
          </div> */}
        </header>

        {/* City and Condition */}
        <section className="flex flex-col mb-8">
          <h2 className="text-5xl font-light border-b border-white/30 pb-2">{locationName}</h2>
          <h2 className="text-2xl font-light pb-2">{state}{country}</h2>

          <p className="text-2xl font-extralight opacity-75 pt-1 mt-1">{conditionText}</p>
        </section>

        {/* Temperature Block */}
        <section className="flex items-center justify-between mb-8">
          <div className="relative w-28 h-28 flex items-center justify-center rounded-full border-2 border-dashed border-white/50 opacity-75">
            <ConditionIcon size={64} className="text-yellow-300" />
            {/* Simulation of the dotted circle */}
            <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <circle cx="50" cy="50" r="48" stroke="rgba(255,255,255,0.3)" strokeDasharray="2, 4" fill="none" strokeWidth="1" />
            </svg>
          </div>

          <div className="text-right">
            <p className="text-8xl font-thin leading-none">{currentTemp}°</p>
            <p className="text-xl font-light opacity-80 mt-2">/ Real Feel</p>
            <p className="text-4xl font-light leading-none">{feelsLike}°</p>
          </div>
        </section>
        
        {/* Error Message Display */}
        {error && (
            <div className="flex items-center p-3 mb-4 bg-red-600/70 backdrop-blur rounded-xl shadow-xl text-sm font-medium">
                <X size={18} className="mr-2" />
                {error}
            </div>
        )}

        {/* Details Section */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-normal">Details:</h3>
            <a href="https://weatherglobal.com" target="_blank" rel="noopener noreferrer" className="text-sm font-light px-3 py-1 bg-white/10 rounded-full hover:bg-white/20 transition flex items-center">
                weatherglobal.com
                <ArrowRight size={14} className="ml-1" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DetailCard Icon={Wind} title="Wind" value={windKph ? `${windKph} km/h` : '--'} />
            <DetailCard Icon={Droplet} title="Humidity" value={humidity ? `${humidity}%` : '--'} />
            <DetailCard Icon={Sun} title="UV Index" value={uvIndex ? `${uvIndex}` : '--'} /> 
            <DetailCard Icon={Gauge} title="Pressure" value={pressureHpa ? `${pressureHpa} mb` : '--'} />
          </div>
        </section>

        {/* --- SUNRISE / SUNSET SLIDER (New Section) --- */}
        <section className="mb-8 p-4 bg-gray-800/60 rounded-xl shadow-xl">
            <div className="flex justify-between mb-4">
                <div className="text-center">
                    <Sunrise size={32} className="text-yellow-400 mx-auto mb-1" />
                    <span className="text-sm font-light opacity-75">Sunrise</span>
                </div>
                <div className="text-center">
                    <Sunset size={32} className="text-orange-400 mx-auto mb-1" />
                    <span className="text-sm font-light opacity-75">Sunset</span>
                </div>
            </div>

            <div className="relative h-2 bg-gray-600 rounded-full">
                {/* Progress Bar (White segment) */}
                <div 
                    className="absolute h-2 bg-white rounded-full transition-all duration-1000" 
                    style={{ left: `${sunProgress > 0 ? 0 : 0}%`, width: `${sunProgress}%` }}
                ></div>
                
                {/* Sun Position Indicator */}
                <div 
                    className="absolute top-1/2 -translate-y-1/2 p-1 bg-white rounded-full shadow-lg transition-all duration-1000"
                    style={{ left: `calc(${sunProgress}% - 8px)` }}
                >
                    <Sun size={12} className="text-yellow-500" />
                </div>
            </div>

            <div className="flex justify-between mt-4 text-lg font-medium">
                <span>{sunrise}</span>
                <span>{sunset}</span>
            </div>
        </section>


        {/* --- 7-DAY FORECAST LIST (New Section) --- */}
        <section className="mb-8 p-4 bg-gray-800/60 rounded-xl shadow-xl">
            <h3 className="text-lg font-semibold mb-3">3-Day Forecast</h3>
            {forecastDays.slice(0, 7).map((dayData, index) => {
                const date = new Date(dayData.date);
                const dayOfWeek = index === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
                const monthDay = date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
                
                return (
                    <ForecastItem 
                        key={dayData.date_epoch}
                        date={monthDay}
                        dayOfWeek={dayOfWeek}
                        Icon={getIconForCondition(dayData.day.condition.text)}
                        minTemp={Math.round(dayData.day.mintemp_c)}
                        maxTemp={Math.round(dayData.day.maxtemp_c)}
                    />
                );
            })}
             {/* <button className="mt-4 w-full text-sm font-semibold py-2 bg-white/10 rounded-xl hover:bg-white/20 transition">
                15-day weather forecast
            </button> */}
        </section>


        {/* Hourly Forecast (Now using REAL API data) */}
        <section className="pt-4 border-t border-white/20">
            <h3 className="text-lg font-normal mb-3">Hourly Forecast</h3>
            <div className="flex overflow-x-scroll pb-2 space-x-6 scrollbar-hide">
                {hourlyForecastData.map((hour, index) => (
                    <div key={index} className="flex-shrink-0 text-center w-16">
                        <p className="text-sm opacity-75">{hour.time}</p>
                        <hour.icon size={24} className="my-1 mx-auto text-white" />
                        <p className="text-lg font-medium">{hour.temp}°</p>
                    </div>
                ))}
            </div>
        </section>

      </div>
    </div>
  );
}