import React from "react";

function WeatherCard({ data, unit, addFavorite }) {
  return (
    <div className="weather-card">
      <h2>{data.name}, {data.sys.country}</h2>
      <p>{Math.round(data.main.temp)}° {unit === "metric" ? "C" : "F"}</p>
      <p>{data.weather[0].description}</p>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
      <button onClick={() => addFavorite(data.name)}>⭐ Ajouter aux favoris</button>
    </div>
  );
}

export default WeatherCard;
