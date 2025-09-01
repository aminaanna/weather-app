import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/ForecastList";
import Map from "./components/Map";
import Loader from "./components/Loader";
import { API_KEY, LANG } from "./config";
import "./App.css";

function App() {
  const [city, setCity] = useState("Paris");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState("metric");
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem("favorites")) || []);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=${unit}&lang=${LANG}`);
      const data = await res.json();
      if (data.cod !== 200) throw new Error(data.message);
      setWeather(data);

      const resForecast = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=${unit}&lang=${LANG}`);
      const forecastData = await resForecast.json();
      setForecast(forecastData.list.slice(0, 10));

      // Mode sombre automatique selon heure
      const hour = new Date().getHours();
      setDarkMode(hour >= 19 || hour < 6);
    } catch (err) {
      console.error(err);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWeather(city); }, [city, unit]);

  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${unit}&lang=${LANG}`);
      const data = await res.json();
      setCity(data.name);
    });
  };

  const addFavorite = (cityName) => {
    if (!favorites.includes(cityName)) {
      const newFav = [...favorites, cityName];
      setFavorites(newFav);
      localStorage.setItem("favorites", JSON.stringify(newFav));
    }
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>🌦️ Weather Pro App</h1>

      <div className="controls">
        <SearchBar onSearch={setCity} />
        <button onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}>
          {unit === "metric" ? "Passer en °F" : "Passer en °C"}
        </button>
        <button onClick={detectLocation}>📍 Localisation</button>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Mode clair" : "🌙 Mode sombre"}
        </button>
      </div>

      {loading && <Loader />}

      {weather && (
        <>
          <WeatherCard data={weather} unit={unit} addFavorite={addFavorite} />
          <Map lat={weather.coord.lat} lon={weather.coord.lon} city={weather.name} />
        </>
      )}

      <h2>Prévisions</h2>
      <Forecast forecast={forecast} unit={unit} />

      <h2>⭐ Villes favorites</h2>
      <div className="favorites">
        {favorites.map((fav) => (
          <button key={fav} onClick={() => setCity(fav)}>{fav}</button>
        ))}
      </div>
    </div>
  );
}

export default App;
