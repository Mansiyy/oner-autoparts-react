import { CloudSun } from 'lucide-react';
import { useWeather } from '../hooks/useWeather.js';

// Показывает данные погоды, полученные через fetch-запрос к Open-Meteo.
export default function WeatherBadge() {
  const { weather, status } = useWeather();

  return (
    <aside className="weather-card" aria-label="Погода в Москве">
      <div className="weather-icon">
        <CloudSun size={24} />
      </div>
      <div>
        <span>Погода для самовывоза</span>
        <strong>
          {weather.city}: {weather.temperature}°C, {weather.condition}
        </strong>
        {status === 'fallback' && <small>Показаны резервные данные</small>}
      </div>
    </aside>
  );
}
