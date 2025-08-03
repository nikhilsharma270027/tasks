import { useState, useEffect } from 'react';
import { WeatherData, ForecastData } from '../types/weather';
import { fetchWeatherData, fetchForecastData } from '../services/weatherService';

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getWeatherData = async (city: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weather, forecast] = await Promise.all([
        fetchWeatherData(city),
        fetchForecastData(city)
      ]);
      
      setWeatherData(weather);
      setForecastData(forecast);
      
      // Save to localStorage
      localStorage.setItem('lastSearchedCity', city);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  // Load last searched city on mount
  useEffect(() => {
    const lastCity = localStorage.getItem('lastSearchedCity');
    if (lastCity) {
      getWeatherData(lastCity);
    }
  }, []);

  return {
    weatherData,
    forecastData,
    loading,
    error,
    getWeatherData
  };
};