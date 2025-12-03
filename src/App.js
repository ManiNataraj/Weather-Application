import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Settings, Home, Sun, Cloud, Wind, Droplet, Gauge, MapPin, Search, ArrowRight, X, Sunrise, Sunset, CloudLightning, Calendar, Clock } from 'lucide-react';

// Helper to get the correct icon for weather conditions
const getIconForCondition = (conditionText) => {
  const text = conditionText.toLowerCase();
  if (text.includes('thunder') || text.includes('storm')) return CloudLightning;
  if (text.includes('sunny') || text.includes('clear')) return Sun;
  if (text.includes('cloud') || text.includes('overcast') || text.includes('partly cloudy')) return Cloud;
  if (text.includes('rain') || text.includes('shower') || text.includes('drizzle')) return Droplet;
  if (text.includes('wind')) return Wind;
  return Sun;
};

// Function to convert time from "YYYY-MM-DD HH:MM" format to "HH:MM"
const formatTime = (isoDateTime) => {
    if (!isoDateTime) return 'Loading...';
    try {
        const parts = isoDateTime.split(' ');
        // Format to H:MM AM/PM for better readability
        const [timePart] = parts.slice(-1);
        const [hours, minutes] = timePart.split(':');
        let h = parseInt(hours, 10);
        const ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12;
        h = h ? h : 12; // the hour '0' should be '12'
        return `${h}:${minutes} ${ampm}`;
    } catch (e) {
        return isoDateTime.split(' ')[1] || isoDateTime;
    }
};

// Helper to convert time (e.g., "6:17 AM" or "17:51") to minutes since midnight for slider logic
const timeToMinutes = (timeStr) => {
    if (!timeStr) return 0;
    
    // Normalize format to 24-hour for internal calculation
    let [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    
    if (modifier && modifier.toLowerCase() === 'pm' && hours !== 12) {
        hours += 12;
    } else if (modifier && modifier.toLowerCase() === 'am' && hours === 12) {
        hours = 0; // Midnight case
    } else if (hours < 10 && time.length === 4) {
        // Handle "6:17" format without AM/PM assuming 24h format for simplicity fallback
    }
    
    return hours * 60 + minutes;
};

// --- Reusable Components ---

// Reusable Detail Card Component
const DetailCard = ({ Icon, title, value }) => (
    <div className="flex flex-col p-4 bg-white/10 backdrop-blur-sm rounded-xl shadow-lg w-full h-24 transition-all duration-300 hover:bg-white/20 hover:shadow-2xl">
      <div className="flex items-center text-gray-200">
        <Icon size={18} className="mr-2 text-blue-300" />
        <span className="font-semibold text-sm uppercase tracking-wider">{title}</span>
      </div>
      <div className="mt-2 text-3xl font-light text-white leading-none">
        {value}
      </div>
    </div>
);

// Reusable Forecast Item Component
const ForecastItem = ({ date, dayOfWeek, Icon, minTemp, maxTemp }) => (
    <div className="flex justify-between items-center py-3 px-2 rounded-lg hover:bg-white/10 transition duration-200">
        <div className="flex-1 text-left text-base font-medium">
            <span className="font-bold">{dayOfWeek}</span>
            <span className="text-sm opacity-70 ml-2 hidden md:inline">{date}</span>
        </div>
        <div className="flex items-center justify-center w-16">
            <Icon size={24} className="text-yellow-300" />
        </div>
        <div className="w-20 text-right text-lg font-light">
            {minTemp}° / <span className="font-medium">{maxTemp}°</span>
        </div>
    </div>
);


// --- Main App Component ---
export default function App() {
  const [city, setCity] = useState('Pudukkottai'); // Default city for initial render
  const [inputCity, setInputCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // NOTE: In a real environment, the API key would be loaded securely.
  // Using a mock key for the simulation, as a real key is not available here.
  const API_KEY = process.env.REACT_APP_API_KEY; 
  const API_URL = "https://api.weatherapi.com/v1/forecast.json";
  
  const fetchWeather = useCallback(async (query) => {
    if (!query || API_KEY === "") {
        if (API_KEY === "") {
            setError("API Key not provided. Displaying mock data.");
            setWeatherData(null);
            setLoading(false);
            return;
        }
        setError("Please enter a city name or use current location.");
        return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);

    // Requesting 7 days of forecast data
    const url = `${API_URL}?key=${API_KEY}&q=${query}&days=7`; 

    try {
      const response = await axios.get(url);
      setWeatherData(response.data);
      setCity(response.data.location.name); 
      setInputCity(response.data.location.name);
    } catch (e) {
      console.error("Weather fetching error:", e);
      // Fallback for API key or network issues
      if (e.response && e.response.status === 403) {
        setError("Invalid API Key or subscription limit reached. Please check the key.");
      } else {
        setError("Location not found or error fetching data. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, [API_KEY, API_URL]);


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
  }, [fetchWeather, city]);

  // Handle Enter key in input field
  const handleSearch = (e) => {
    if (e.key === 'Enter') {
        fetchWeather(inputCity);
    }
  };


  // --- Data Extraction and Processing ---

  const locationName = weatherData?.location?.name || city;
  const state = weatherData?.location?.region ? `${weatherData.location.region}, ` : '';
  const country = weatherData?.location?.country || '';
  const currentTemp = Math.round(weatherData?.current?.temp_c || 25);
  const conditionText = weatherData?.current?.condition?.text || 'Partly Cloudy';
  const feelsLike = Math.round(weatherData?.current?.feelslike_c || 24);
  const windKph = weatherData?.current?.wind_kph || 15;
  const humidity = weatherData?.current?.humidity || 65;
  const pressureHpa = weatherData?.current?.pressure_mb || 1012;
  const uvIndex = weatherData?.current?.uv || 7;
  const localTime = formatTime(weatherData?.location?.localtime || '2025-12-03 12:30');
  const ConditionIcon = getIconForCondition(conditionText);

  // Forecast Data
  const todayForecast = weatherData?.forecast?.forecastday[0];
  const sunrise = todayForecast?.astro?.sunrise || '6:30 AM';
  const sunset = todayForecast?.astro?.sunset || '6:15 PM';
  const forecastDays = weatherData?.forecast?.forecastday || [];
  
  // Real Hourly Forecast Data (for today)
  const hourlyForecastData = todayForecast?.hour.map(hour => ({
    time: formatTime(hour.time).split(' ')[0], // Get only the HH:MM part
    temp: Math.round(hour.temp_c),
    icon: getIconForCondition(hour.condition.text)
  })).slice(0, 10) || []; // Display next 10 hours

  // --- Sunrise/Sunset Slider Logic ---
  const currentLocalTimeStr = weatherData?.location?.localtime?.split(' ')[1] || '12:30';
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
          sunProgress = 0;
      } else {
          // After sunset, treat as 100% complete for visual transition
          sunProgress = 100; 
      }
  }
  sunProgress = Math.min(100, Math.max(0, sunProgress));
  // -------------------------------------


  return (
    <div className="min-h-screen p-4 md:p-10 flex justify-center items-start bg-gray-900 font-sans">
      
      {/* Search Bar for Desktop (Fixed at top) */}
      <div className="hidden md:flex fixed top-0 left-0 right-0 justify-center p-4 z-20">
        <div className="flex flex-col w-full max-w-2xl bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-4">
            <div className="flex space-x-2">
                <input
                    type="text"
                    className="flex-grow bg-transparent text-white placeholder-gray-400 p-3 focus:outline-none rounded-2xl border border-white/20 text-lg"
                    placeholder={`Search city (e.g., Paris, Tokyo)`}
                    value={inputCity}
                    onChange={(e) => setInputCity(e.target.value)}
                    onKeyDown={handleSearch}
                    disabled={loading}
                />
                <button
                    onClick={() => fetchWeather(inputCity)}
                    className="bg-blue-600 hover:bg-blue-500 text-white p-3.5 rounded-2xl transition duration-300 disabled:opacity-50 shadow-md"
                    disabled={loading}
                    aria-label="Get Weather"
                >
                    {loading ? <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full" /> : <Search size={24} />}
                </button>
            </div>
            
            <button
                onClick={fetchCurrentLocationWeather}
                className="mt-3 flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-500 text-white py-2.5 rounded-2xl transition duration-300 disabled:opacity-50 font-semibold shadow-md"
                disabled={loading}
            >
                <MapPin size={20} />
                <span>Use Current Location</span>
            </button>
        </div>
      </div>
      
      {/* --- Main Content Container (Desktop Wide Grid) --- */}
      <div className="w-full max-w-6xl mt-4 md:mt-40">
        
        {/* Loading/Error Feedback */}
        {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/80 z-50 rounded-3xl">
                <div className="animate-spin h-10 w-10 border-4 border-white border-t-blue-500 rounded-full"></div>
                <p className="mt-4 text-white text-xl">Fetching Weather...</p>
            </div>
        )}
        
        {error && (
            <div className="flex items-center p-4 mb-8 bg-red-600/70 backdrop-blur rounded-xl shadow-xl text-lg font-medium w-full text-white">
                <X size={20} className="mr-3" />
                {error}
            </div>
        )}

        {/* Mobile Search/Location Input (moved to a standard top position for mobile) */}
        <div className="md:hidden mb-6 p-3 bg-gray-800/70 rounded-xl shadow-lg">
            <div className="flex space-x-3">
                <input
                    type="text"
                    className="flex-grow bg-transparent text-white placeholder-gray-400 p-2 focus:outline-none rounded-lg border border-white/10"
                    placeholder={`Search city...`}
                    value={inputCity}
                    onChange={(e) => setInputCity(e.target.value)}
                    onKeyDown={handleSearch}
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
        

        {/* Desktop Grid Layout (main content) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          
          {/* LEFT COLUMN (Current Weather, Details, Sun Data) - Takes 2/3 width on desktop */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Current Weather Card - MODIFIED FOR MOBILE RESPONSIVENESS */}
            <div className="p-6 md:p-8 bg-gray-700/50 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl flex flex-col">
              
              {/* Header: Stacks vertically on mobile, horizontally on desktop */}
              <header className="flex flex-col items-start sm:items-center sm:flex-row sm:justify-between mb-6 border-b border-white/20 pb-4">
                <div className="text-left w-full">
                  <h1 className="text-4xl sm:text-6xl font-light">{locationName}</h1>
                  <h2 className="text-lg sm:text-xl font-light opacity-80 mt-1">{state}{country}</h2>
                </div>
                <div className="mt-2 sm:mt-0 flex flex-row items-start sm:items-end w-full sm:w-auto">
                    {/* Hide clock icon on mobile to save space, but keep text smaller */}
                    <p className="text-xl sm:text-3xl font-light tracking-wider flex items-center">
                        <Clock size={16} className="mr-2 opacity-70 hidden sm:inline"/>{localTime}
                    </p>
                    <p className="text-base sm:text-lg font-extralight opacity-75 pt-1"> {conditionText}</p>
                </div>
              </header>

              {/* Temperature and Icon Section: Stacks vertically and centers on mobile */}
              <section className="flex flex-col items-center justify-center sm:flex-row sm:justify-between">
                <div className="flex flex-col items-center sm:flex-row space-x-0 sm:space-x-4 mb-6 sm:mb-0">
                    {/* Icon container size reduced on mobile (w-32/h-32) */}
                    <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center">
                        <ConditionIcon size={100} className="sm:size-[120px] text-yellow-300 animate-pulse-slow" />
                        <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <circle cx="50" cy="50" r="48" stroke="rgba(255,255,255,0.3)" strokeDasharray="4, 6" fill="none" strokeWidth="1.5" />
                        </svg>
                    </div>

                    <div className="relative mt-4 sm:mt-0">
                        {/* Main temperature size reduced on mobile (text-7xl) */}
                        <p className="text-7xl sm:text-9xl font-thin leading-none">{currentTemp}<sup className="text-5xl sm:text-7xl">°</sup></p>
                    </div>
                </div>

                {/* Feels Like Card: Occupies full width on mobile, less padding/smaller text */}
                <div className="text-center sm:text-right p-3 sm:p-4 rounded-xl bg-white/10 w-full sm:w-auto">
                    <p className="text-xl sm:text-2xl font-light opacity-80 mb-1 sm:mb-2">Feels Like</p>
                    <p className="text-4xl sm:text-5xl font-light leading-none">{feelsLike}°</p>
                </div>
              </section>
            </div>
            
            {/* Details Section (Grid of small cards) */}
            <div className="p-6 bg-gray-700/50 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl">
                <h3 className="text-xl font-semibold mb-4 border-b border-white/20 pb-2 flex items-center"><Gauge size={20} className="mr-2 text-red-300"/>Atmospheric Details</h3>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <DetailCard Icon={Wind} title="Wind Speed" value={windKph ? `${windKph} km/h` : '--'} />
                    <DetailCard Icon={Droplet} title="Humidity" value={humidity ? `${humidity}%` : '--'} />
                    <DetailCard Icon={Sun} title="UV Index" value={uvIndex ? `${uvIndex}` : '--'} /> 
                    <DetailCard Icon={Gauge} title="Pressure" value={pressureHpa ? `${pressureHpa} mb` : '--'} />
                </div>
            </div>

            {/* Sunrise / Sunset Slider */}
            <div className="p-6 bg-gray-700/50 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl">
                <h3 className="text-xl font-semibold mb-6 flex items-center"><Sun size={20} className="mr-2 text-yellow-500"/>Solar Cycle</h3>
                <div className="flex justify-between mb-4">
                    <div className="text-center">
                        <Sunrise size={36} className="text-yellow-400 mx-auto mb-1" />
                        <span className="text-sm font-light opacity-75">Sunrise</span>
                    </div>
                    <div className="text-center">
                        <Sunset size={36} className="text-orange-400 mx-auto mb-1" />
                        <span className="text-sm font-light opacity-75">Sunset</span>
                    </div>
                </div>

                <div className="relative h-2 bg-gray-600 rounded-full shadow-inner">
                    {/* Progress Bar (White segment) */}
                    <div 
                        className="absolute h-2 bg-gradient-to-r from-yellow-300 to-white rounded-full transition-all duration-1000" 
                        style={{ left: `${sunProgress > 0 ? 0 : 0}%`, width: `${sunProgress}%` }}
                    ></div>
                    
                    {/* Sun Position Indicator */}
                    <div 
                        className="absolute top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-xl ring-4 ring-yellow-500/50 transition-all duration-1000"
                        style={{ left: `calc(${sunProgress}% - 12px)` }}
                    >
                        <Sun size={16} className="text-yellow-500" />
                    </div>
                </div>

                <div className="flex justify-between mt-4 text-xl font-medium">
                    <span>{sunrise}</span>
                    <span>{sunset}</span>
                </div>
            </div>

          </div> {/* End of LEFT COLUMN */}

          
          {/* RIGHT COLUMN (Forecasts) - Takes 1/3 width on desktop */}
          <div className="md:col-span-1 space-y-8">
            
            {/* 3-Day Forecast List */}
            <div className="p-6 bg-gray-700/50 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl">
                <h3 className="text-xl font-semibold mb-4 border-b border-white/20 pb-2 flex items-center"><Calendar size={20} className="mr-2 text-purple-300"/>3-Day Outlook</h3>
                <div className="divide-y divide-white/10">
                    {forecastDays.map((dayData, index) => {
                        const date = new Date(dayData.date);
                        const dayOfWeek = index === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'long' });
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
                </div>
            </div>

            {/* Hourly Forecast (Horizontal Scroll) */}
            <div className="p-6 bg-gray-700/50 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl">
                <h3 className="text-xl font-semibold mb-4 border-b border-white/20 pb-2 flex items-center"><Clock size={20} className="mr-2 text-cyan-300"/>Hourly Outlook</h3>
                <div className="flex overflow-x-auto pb-2 space-x-6">
                    {hourlyForecastData.map((hour, index) => (
                        <div key={index} className="flex-shrink-0 text-center w-20 p-2 rounded-xl bg-white/5 hover:bg-white/10 transition">
                            <p className="text-base font-medium mb-1">{hour.time}</p>
                            <hour.icon size={32} className="my-1 mx-auto text-cyan-300" />
                            <p className="text-2xl font-semibold mt-1">{hour.temp}°</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Placeholder Footer Link */}
            <footer className="text-center mt-6">
                <a href="https://weatherglobal.com" target="_blank" rel="noopener noreferrer" className="text-sm font-light px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition inline-flex items-center shadow-md">
                    Data provided by weatherglobal.com
                    <ArrowRight size={14} className="ml-2" />
                </a>
            </footer>

          </div> {/* End of RIGHT COLUMN */}
        </div>
      </div>
    </div>
  );
}