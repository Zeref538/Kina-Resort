// Firebase-integrated Weather Service
// Calls Firebase Cloud Function to fetch weather data with caching

import { functions } from '../lib/firebaseClient.js';
import { httpsCallable } from 'firebase/functions';

/**
 * Fetch weather data using Firebase Cloud Function
 * Implements caching to reduce API calls
 */
export async function fetchWeatherFromFirebase(location = 'Island Province, Philippines') {
  try {
    // Check if functions is properly initialized
    if (!functions || functions._error) {
      throw new Error('Firebase Functions not available');
    }
    
    const getWeather = httpsCallable(functions, 'getWeather');
    const result = await getWeather({ location });
    
    if (result.data.success) {
      return {
        success: true,
        data: result.data.data,
        cached: result.data.cached
      };
    }
    
    throw new Error('Failed to fetch weather data');
  } catch (error) {
    console.error('Weather fetch error:', error);
    throw error;
  }
}

/**
 * Transform Firebase weather data to app format
 */
export function transformWeatherData(firebaseData) {
  if (!firebaseData || !firebaseData.current) {
    return null;
  }
  
  const { current, location } = firebaseData;
  
  return {
    location: location.name || 'Island Province, Philippines',
    current: {
      tempC: current.temperature || current.temp_c || 0,
      condition: current.weather_descriptions?.[0] || current.weather_description || 'Clear',
      icon: getWeatherIcon(current.weather_descriptions?.[0] || current.weather_description),
      humidity: current.humidity || 0,
      windSpeed: current.wind_speed || 0,
      feelsLike: current.feelslike || current.feels_like || current.temperature
    },
    nextDays: [], // Weatherstack free tier doesn't include forecast
    suggestion: getWeatherSuggestion(current.temperature || 0)
  };
}

/**
 * Get weather icon emoji based on condition
 */
function getWeatherIcon(condition) {
  const conditionLower = (condition || '').toLowerCase();
  
  if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) return '🌧️';
  if (conditionLower.includes('cloud')) return '☁️';
  if (conditionLower.includes('storm') || conditionLower.includes('thunder')) return '⛈️';
  if (conditionLower.includes('sun') || conditionLower.includes('clear')) return '☀️';
  if (conditionLower.includes('fog') || conditionLower.includes('mist')) return '🌫️';
  
  return '🌤️';
}

/**
 * Get booking suggestion based on temperature
 */
function getWeatherSuggestion(temp) {
  if (temp >= 30) return 'Perfect weather for pool and water activities!';
  if (temp >= 25) return 'Great weather for outdoor activities!';
  if (temp >= 20) return 'Pleasant weather for exploring!';
  return 'Comfortable weather for relaxation!';
}

export default {
  fetchWeatherFromFirebase,
  transformWeatherData
};

