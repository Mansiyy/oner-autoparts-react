import { useEffect, useState } from 'react';
import { getWeatherLabel } from '../utils/weatherCodes.js';

const fallbackWeather = {
  city: 'Moscow',
  temperature: 18,
  condition: 'Cloudy',
  isFallback: true,
};

export function useWeather() {
  const [weather, setWeather] = useState(fallbackWeather);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      try {
        setStatus('loading');
        const url =
          'https://api.open-meteo.com/v1/forecast?latitude=55.7558&longitude=37.6173&current=temperature_2m,weather_code&timezone=Europe%2FMoscow';
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Weather request failed');
        }

        const data = await response.json();
        const current = data.current;

        setWeather({
          city: 'Moscow',
          temperature: Math.round(current.temperature_2m),
          condition: getWeatherLabel(current.weather_code),
          isFallback: false,
        });
        setStatus('success');
      } catch (error) {
        if (error.name !== 'AbortError') {
          setWeather(fallbackWeather);
          setStatus('fallback');
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, []);

  return { weather, status };
}
