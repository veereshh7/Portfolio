import React, { useEffect, useState } from 'react';
import './Weather.css';
import searchIcon from '../assets/search.png';
import clear from '../assets/clear.png';
import cloud from '../assets/cloud.png';
import drizzle from '../assets/drizzle.png';
import humidityIcon from '../assets/humidity.png';
import rain from '../assets/rain.png';
import snow from '../assets/snow.png';
import windIcon from '../assets/wind.png';

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);

  const search1 = async (city) => {
    try {
      const API_KEY = import.meta.env.VITE_APP_ID;

      // Step 1: Get latitude/longitude from city name
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoRes.json();
      if (!geoData.length) {
        console.error("City not found");
        return;
      }

      const { lat, lon } = geoData[0];

      // Step 2: Get weather data from coordinates
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const weatherJson = await weatherRes.json();

      setWeatherData({
        humidity: weatherJson.main.humidity,
        windSpeed: weatherJson.wind.speed,
        temperature: Math.round(weatherJson.main.temp),
        location: weatherJson.name,
        condition: weatherJson.weather[0].main
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    search1("London");
  }, []);

  // Pick icon based on condition
  const getWeatherIcon = (condition) => {
    if (!condition) return clear;
    const cond = condition.toLowerCase();
    if (cond.includes("cloud")) return cloud;
    if (cond.includes("rain")) return rain;
    if (cond.includes("drizzle")) return drizzle;
    if (cond.includes("snow")) return snow;
    if (cond.includes("clear")) return clear;
    return clear;
  };

  return (
    <div className="Weather">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search"
          onKeyDown={(e) => e.key === "Enter" && search1(e.target.value)}
        />
        <img
          src={searchIcon}
          alt="search"
          className="Search"
          onClick={() => {
            const city = document.querySelector(".search-bar input").value;
            search1(city);
          }}
        />
      </div>

      {weatherData && (
        <>
          <img
            src={getWeatherIcon(weatherData.condition)}
            alt={weatherData.condition}
            className="weather-photo"
          />
          <p className="temp">{weatherData.temperature}°C</p>
          <p className="place">{weatherData.location}</p>
          <div className="datainfo">
            <div>
              <img src={windIcon} alt="Wind" />
              <p>{weatherData.windSpeed} m/s</p>
            </div>
            <div>
              <img src={humidityIcon} alt="Humidity" />
              <p>{weatherData.humidity}%</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
