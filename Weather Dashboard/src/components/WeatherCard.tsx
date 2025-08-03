import React from 'react';
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  CloudSnow, 
  Zap, 
  Wind, 
  Droplets, 
  Thermometer,
  Eye,
  Gauge
} from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherCardProps {
  data: WeatherData;
}

const getWeatherIcon = (weatherMain: string) => {
  switch (weatherMain.toLowerCase()) {
    case 'clear':
      return <Sun className="w-16 h-16 text-yellow-400" />;
    case 'clouds':
      return <Cloud className="w-16 h-16 text-gray-400" />;
    case 'rain':
      return <CloudRain className="w-16 h-16 text-blue-400" />;
    case 'snow':
      return <CloudSnow className="w-16 h-16 text-blue-200" />;
    case 'thunderstorm':
      return <Zap className="w-16 h-16 text-purple-400" />;
    default:
      return <Sun className="w-16 h-16 text-yellow-400" />;
  }
};

const getBackgroundGradient = (weatherMain: string) => {
  switch (weatherMain.toLowerCase()) {
    case 'clear':
      return 'from-blue-400 via-blue-500 to-blue-600';
    case 'clouds':
      return 'from-gray-400 via-gray-500 to-gray-600';
    case 'rain':
      return 'from-blue-600 via-blue-700 to-blue-800';
    case 'snow':
      return 'from-blue-200 via-blue-300 to-blue-400';
    case 'thunderstorm':
      return 'from-purple-600 via-purple-700 to-purple-800';
    default:
      return 'from-blue-400 via-blue-500 to-blue-600';
  }
};

export const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
  const weatherMain = data.weather[0]?.main || 'Clear';
  const backgroundGradient = getBackgroundGradient(weatherMain);

  return (
    <div className={`bg-gradient-to-br ${backgroundGradient} rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-all duration-300`}>
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-2">
          {data.name}, {data.sys.country}
        </h1>
        <div className="flex items-center justify-center mb-4">
          {getWeatherIcon(weatherMain)}
        </div>
        <div className="text-6xl font-light mb-2">
          {Math.round(data.main.temp)}°C
        </div>
        <div className="text-xl opacity-90 capitalize">
          {data.weather[0]?.description}
        </div>
        <div className="text-lg opacity-75">
          Feels like {Math.round(data.main.feels_like)}°C
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
          <Wind className="w-6 h-6 mx-auto mb-2 opacity-75" />
          <div className="text-sm opacity-75">Wind</div>
          <div className="font-semibold">{data.wind.speed} m/s</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
          <Droplets className="w-6 h-6 mx-auto mb-2 opacity-75" />
          <div className="text-sm opacity-75">Humidity</div>
          <div className="font-semibold">{data.main.humidity}%</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
          <Thermometer className="w-6 h-6 mx-auto mb-2 opacity-75" />
          <div className="text-sm opacity-75">Min/Max</div>
          <div className="font-semibold">
            {Math.round(data.main.temp_min)}°/{Math.round(data.main.temp_max)}°
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
          <Gauge className="w-6 h-6 mx-auto mb-2 opacity-75" />
          <div className="text-sm opacity-75">Pressure</div>
          <div className="font-semibold">{data.main.pressure} hPa</div>
        </div>
      </div>
    </div>
  );
};