// Environment variables would be better for the API key
const API_KEY = 'cc7490ce7b105d080609b78c2acdfdc4';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Type definitions for the API responses
interface WeatherData {
  coord: {
    lon: number;
    lat: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  name: string;
  cod: number;
  [key: string]: any;
}

interface ForecastData {
  list: Array<{
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
      pressure: number;
      humidity: number;
    };
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
    wind: {
      speed: number;
      deg: number;
    };
    dt_txt: string;
  }>;
  city: {
    name: string;
    country: string;
  };
  cod: string;
  [key: string]: any;
}

export const fetchWeatherData = async (city: string): Promise<WeatherData> => {
  // Input validation
  if (!city || typeof city !== 'string' || city.trim() === '') {
    throw new Error('Invalid city parameter');
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
      {
        mode: 'cors',
        headers: {
          'Accept': 'application/json',
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch weather data');
    }

    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw new Error(
      error instanceof Error 
        ? error.message 
        : 'An unknown error occurred while fetching weather data'
    );
  }
};

export const fetchForecastData = async (city: string): Promise<ForecastData> => {
  // Input validation
  if (!city || typeof city !== 'string' || city.trim() === '') {
    throw new Error('Invalid city parameter');
  }

  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
      {
        mode: 'cors',
        headers: {
          'Accept': 'application/json',
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch forecast data');
    }

    return data;
  } catch (error) {
    console.error('Error fetching forecast data:', error);
    throw new Error(
      error instanceof Error 
        ? error.message 
        : 'An unknown error occurred while fetching forecast data'
    );
  }
};

// Utility function to handle API errors consistently
function handleApiError(error: unknown): never {
  if (error instanceof Error) {
    throw error;
  }
  throw new Error('An unknown API error occurred');
}