import React from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { ForecastCard } from './components/ForecastCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useWeather } from './hooks/useWeather';
import { Cloud } from 'lucide-react';

function App() {
  const { weatherData, forecastData, loading, error, getWeatherData } = useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center text-white mb-8">
          <div className="flex items-center justify-center mb-4">
            <Cloud className="w-12 h-12 mr-3" />
            <h1 className="text-4xl md:text-5xl font-bold">Weather Dashboard</h1>
          </div>
          <p className="text-lg opacity-90">
            Get real-time weather information for any city worldwide
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={getWeatherData} loading={loading} />

        {/* API Key Notice */}
        {!weatherData && !loading && !error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 max-w-2xl mx-auto mb-8">
            <div className="text-center">
              {/* <h3 className="text-yellow-800 font-semibold mb-2">API Setup Required</h3>
              <p className="text-yellow-700 text-sm leading-relaxed">
                To use this weather dashboard, you'll need to:
              </p>
              <ol className="text-yellow-700 text-sm mt-3 space-y-1 text-left max-w-md mx-auto">
                <li>1. Sign up for a free account at <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="underline">OpenWeatherMap</a></li>
                <li>2. Get your API key from the dashboard</li>
                <li>3. Replace 'your-openweather-api-key-here' in src/services/weatherService.ts</li>
              </ol> */}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Error State */}
        {error && <ErrorMessage message={error} />}

        {/* Weather Data */}
        {weatherData && !loading && (
          <div className="space-y-8">
            <WeatherCard data={weatherData} />
            
            {forecastData && (
              <div className="animate-fade-in">
                <ForecastCard data={forecastData} />
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-white/70 mt-12 text-sm">
          <p>Weather data provided by OpenWeatherMap</p>
        </div>
      </div>
    </div>
  );
}

export default App;