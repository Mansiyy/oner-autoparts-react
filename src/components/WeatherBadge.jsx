import { CloudSun } from 'lucide-react';
import { useWeather } from '../hooks/useWeather.js';

export default function WeatherBadge() {
  const { weather, status } = useWeather();

  return (
    <aside className="weather-badge" aria-label="Weather in Moscow">
      <CloudSun size={17} />
      <div>
        <span>Weather</span>
        <strong>
          {weather.city} · {weather.temperature}°C · {weather.condition}
        </strong>
      </div>
      {status === 'fallback' && <small>offline data</small>}
    </aside>
  );
}
