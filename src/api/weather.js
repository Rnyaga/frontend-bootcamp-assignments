const GEO = 'https://geocoding-api.open-meteo.com/v1';
const WX = 'https://api.open-meteo.com/v1/forecast';

export const searchUrl = (q) =>
  `${GEO}/search?name=${encodeURIComponent(q)}&count=10&language=en&format=json`;
export const cityUrl = (id) => `${GEO}/get?id=${encodeURIComponent(id)}`;
export const forecastUrl = (lat, lon) =>
  `${WX}?latitude=${lat}&longitude=${lon}` +
  `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code` +
  `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
  `&timezone=auto&forecast_days=5`;
export const flagUrl = (cc) => (cc ? `https://flagcdn.com/w80/${cc.toLowerCase()}.png` : null);

const CODES = [
  [[0], 'Clear sky', '☀️'],
  [[1], 'Mainly clear', '🌤️'],
  [[2], 'Partly cloudy', '⛅'],
  [[3], 'Overcast', '☁️'],
  [[45, 48], 'Fog', '🌫️'],
  [[51, 53, 55, 56, 57], 'Drizzle', '🌦️'],
  [[61, 63, 65, 66, 67], 'Rain', '🌧️'],
  [[71, 73, 75, 77, 85, 86], 'Snow', '🌨️'],
  [[80, 81, 82], 'Rain showers', '🌦️'],
  [[95, 96, 99], 'Thunderstorm', '⛈️'],
];

export function describe(code) {
  const hit = CODES.find(([codes]) => codes.includes(code));
  return hit ? { label: hit[1], icon: hit[2] } : { label: 'Unknown', icon: '❔' };
}

export const placeLine = (c) => [c.admin1, c.country].filter(Boolean).join(', ');
