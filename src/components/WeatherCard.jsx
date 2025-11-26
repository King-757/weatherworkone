import React from 'react';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { main, weather: conditions, name, sys, wind } = weather;
  const condition = conditions[0];
  const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="location">
        <h2>{name}, {sys.country}</h2>
      </div>

      <div className="temp-section">
        <img src={iconUrl} alt={condition.description} className="weather-icon" />
        <div className="temp">
          {Math.round(main.temp)}°C
        </div>
      </div>

      <div className="description">
        {condition.description.charAt(0).toUpperCase() + condition.description.slice(1)}
      </div>

      <div className="details">
        <div className="detail-item">
          <span>📉 Ощущается как:</span>
          <span>{Math.round(main.feels_like)}°C</span>
        </div>
        <div className="detail-item">
          <span>💧 Влажность:</span>
          <span>{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span>💨 Ветер:</span>
          <span>{wind.speed} м/с</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;