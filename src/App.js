import React, { useState } from "react";
import axios from "axios";
import Weather from "./components/Weather";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const fetchWeather = async () => {
    const apiKey = "3359cf20aae24779b4b73343252904"; // Replace with your WeatherAPI key
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {
      const response = await axios.get(url);
      setWeatherData(response.data);
    } catch (error) {
      alert("City not found or error fetching data");
    }
  };

  return (
    <div className="App" style={{ textAlign: "center", padding: "2rem" }}>
      <h1>🌤️ Weather App</h1>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {weatherData && <Weather data={weatherData} />}
    </div>
  );
}

export default App;
