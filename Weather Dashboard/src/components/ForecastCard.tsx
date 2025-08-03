import React from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, Zap } from 'lucide-react';
import { ForecastData } from '../types/weather';

interface ForecastCardProps {
  data: ForecastData;
}

const getWeatherIcon = (weatherMain: string, size: number = 6) => {
  const iconClass = `w-${size} h-${size}`;
  
  switch (weatherMain.toLowerCase()) {
    case 'clear':
      return <Sun className={`${iconClass} text-yellow-400`} />;
    case 'clouds':
      return <Cloud className={`${iconClass} text-gray-400`} />;
    case 'rain':
      return <CloudRain className={`${iconClass} text-blue-400`} />;
    case 'snow':
      return <CloudSnow className={`${iconClass} text-blue-200`} />;
    case 'thunderstorm':
      return <Zap className={`${iconClass} text-purple-400`} />;
    default:
      return <Sun className={`${iconClass} text-yellow-400`} />;
  }
};

export const ForecastCard: React.FC<ForecastCardProps> = ({ data }) => {
  // Get one forecast per day (every 8th item since API returns 3-hour intervals)
  const dailyForecasts = data.list.filter((_, index) => index % 8 === 0).slice(0, 5);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        5-Day Forecast
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {dailyForecasts.map((forecast, index) => {
          const date = new Date(forecast.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const weatherMain = forecast.weather[0]?.main || 'Clear';
          
          return (
            <div 
              key={index} 
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center hover:shadow-md transition-all duration-300 hover:scale-105"
            >
              <div className="font-semibold text-gray-700 mb-2">
                {index === 0 ? 'Today' : dayName}
              </div>
              
              <div className="flex justify-center mb-3">
                {getWeatherIcon(weatherMain)}
              </div>
              
              <div className="text-lg font-bold text-gray-800 mb-1">
                {Math.round(forecast.main.temp)}°C
              </div>
              
              <div className="text-sm text-gray-600 capitalize">
                {forecast.weather[0]?.description}
              </div>
              
              <div className="text-xs text-gray-500 mt-2">
                {Math.round(forecast.main.temp_min)}° / {Math.round(forecast.main.temp_max)}°
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};