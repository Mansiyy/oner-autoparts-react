import { useEffect, useState } from 'react';
import { getWeatherLabel } from '../utils/weatherCodes.js';

const fallbackWeather = {
  // Эти данные показываются, если запрос к API не прошел.
  city: 'Казань',
  temperature: 18,
  condition: 'облачно',
  isFallback: true,
};

// Загружает текущую погоду через API Open-Meteo и дает резервные данные при ошибке.
export function useWeather() {
  // weather хранит город, температуру и текстовое описание погоды.
  const [weather, setWeather] = useState(fallbackWeather);
  // status показывает состояние запроса: idle, loading, success или fallback.
  const [status, setStatus] = useState('idle');

  // useEffect запускает запрос один раз после первого отображения компонента.
  useEffect(() => {
    // AbortController позволяет отменить fetch, если компонент исчезнет со страницы.
    const controller = new AbortController();

    // Выполняет асинхронный запрос и обновляет состояние погоды.
    async function loadWeather() {
      try {
        // Перед запросом отмечаем, что данные загружаются.
        setStatus('loading');
        // URL содержит координаты Москвы и список нужных текущих параметров.
        const url =
          'https://api.open-meteo.com/v1/forecast?latitude=55.7558&longitude=37.6173&current=temperature_2m,weather_code&timezone=Europe%2FMoscow';
        // fetch отправляет HTTP-запрос к Open-Meteo.
        const response = await fetch(url, { signal: controller.signal });

        // Если сервер ответил ошибкой, переводим выполнение в catch.
        if (!response.ok) {
          throw new Error('Weather request failed');
        }

        // Превращаем JSON-ответ сервера в обычный JavaScript-объект.
        const data = await response.json();
        // current содержит текущую температуру и погодный код.
        const current = data.current;

        // Сохраняем погоду в состоянии, из-за этого React обновит WeatherBadge.
        setWeather({
          city: 'Москва',
          // Math.round округляет температуру до целого числа.
          temperature: Math.round(current.temperature_2m),
          // Код погоды переводится в понятный русский текст.
          condition: getWeatherLabel(current.weather_code),
          isFallback: false,
        });
        // Успешный статус нужен, чтобы отличать реальные данные от резервных.
        setStatus('success');
      } catch (error) {
        // AbortError появляется при отмене запроса, это не настоящая ошибка приложения.
        if (error.name !== 'AbortError') {
          // При любой другой ошибке показываем резервные данные.
          setWeather(fallbackWeather);
          setStatus('fallback');
        }
      }
    }

    // Запускаем функцию загрузки погоды.
    loadWeather();

    // Cleanup-функция отменяет запрос при размонтировании компонента.
    return () => controller.abort();
  }, []);

  // Хук возвращает данные и статус, чтобы компонент сам решил, как их показать.
  return { weather, status };
}
