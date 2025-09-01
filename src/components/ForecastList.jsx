import React from "react";

function Forecast({ forecast, unit }) {
  return (
    <div className="forecast">
      {forecast.map((f, index) => (
        <div key={index} className="forecast-item">
          <p>{new Date(f.dt * 1000).toLocaleString("fr-FR", { weekday: "short", hour: "2-digit" })}</p>
          <p>{Math.round(f.main.temp)}° {unit === "metric" ? "C" : "F"}</p>
          <img
            src={`https://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png`}
            alt="icon"
          />
        </div>
      ))}
    </div>
  );
}

export default Forecast;
