import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import WeatherCard from './components/WeatherCard';

const API_KEY = '50011caf8f061c01e3263278fe6b9228'; 
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const App = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');

  // Настройки axios: базовый URL и параметры по умолчанию
  const api = axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5',
    params: {
      appid: API_KEY,
      units: 'metric',
      lang: 'ru',
    },
  });

  // погода по городу
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/weather', {
        params: { q: cityName },
      });
      setWeather(response.data);
    } catch (err) {
      console.error('Ошибка:', err);
      if (err.response) {
        // для сервера (если что-то не так) ответил с кодом 4**/5**
        const { status, data } = err.response;
        if (status === 404) {
          setError('Город не найден. Попробуйте на английском: Moscow, London');
        } else if (status === 401) {
          setError('Неверный API-ключ. Проверьте ключ в коде.');
        } else {
          setError(`Ошибка сервера: ${status}`);
        }
      } else if (err.request) {
        // Нет ответа от сервера (нет интернета и прочая фигня)
        setError('Нет подключения к серверу погоды. Проверьте интернет.');
      } else {
        // Ошибка в настройке запроса
        setError('Ошибка запроса: ' + err.message);
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Получить погоду по геолокации
  const fetchWeatherByLocation = () => {
    if (!navigator.geolocation) {
      setError('Геолокация не поддерживается в этом браузере');
      return;
    }

    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await api.get('/weather', {
            params: { lat: latitude, lon: longitude },
          });
          setWeather(response.data);
        } catch (err) {
          console.error('Геолокация ошибка:', err);
          setError('Не удалось получить погоду по местоположению');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        setError('Доступ к геолокации запрещён. Разрешите в настройках браузера.');
      }
    );
  };

  useEffect(() => {
    fetchWeatherByLocation();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city.trim());
    }
  };
//смайлики у джипитишки
  return (
    <div className="app">
      <div className="weather-app">
        <header className="weather-header">
          <h1>🌤️ Погодник (на Axios)</h1>
          <p>Быстро. Надёжно. Стильно. надоело</p>
        </header>

        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Город (Moscow...)"
            className="search-input"
          />
          <button type="submit" className="search-btn">
            Искать
          </button>
        </form>

        <button
          onClick={fetchWeatherByLocation}
          disabled={loading}
          className="locate-btn"
        >
          📍 Моё местоположение
        </button>

        {loading && <div className="loading">Запрашиваю погоду...</div>}
        {error && <div className="error">❌ {error}</div>}
        {weather && <WeatherCard weather={weather} />}
      </div>
    </div>
  );
};

export default App;