import { describe } from '../api/weather';

export default function CurrentWeather({ current }) {
  const wx = describe(current.weather_code);
  return (
    <section className="current" aria-label="Current weather">
      <div className="current-main">
        <span className="big-icon" role="img" aria-label={wx.label}>{wx.icon}</span>
        <div>
          <p className="temp">{Math.round(current.temperature_2m)}°C</p>
          <p>{wx.label}</p>
        </div>
      </div>
      <dl className="stats">
        <div><dt>Feels like</dt><dd>{Math.round(current.apparent_temperature)}°C</dd></div>
        <div><dt>Humidity</dt><dd>{current.relative_humidity_2m}%</dd></div>
        <div><dt>Wind</dt><dd>{Math.round(current.wind_speed_10m)} km/h</dd></div>
      </dl>
    </section>
  );
}
