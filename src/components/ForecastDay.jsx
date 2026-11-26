import { describe } from '../api/weather';

export default function ForecastDay({ date, code, max, min, rain }) {
  const wx = describe(code);
  const label = new Date(`${date}T00:00`).toLocaleDateString(undefined, {
    weekday: 'short', day: 'numeric', month: 'short',
  });
  return (
    <li className="day">
      <h3>{label}</h3>
      <span className="day-icon" role="img" aria-label={wx.label}>{wx.icon}</span>
      <p className="small">{wx.label}</p>
      <p><strong>{Math.round(max)}°</strong> <span className="muted">/ {Math.round(min)}°</span></p>
      <p className="muted small">💧 {rain ?? 0}%</p>
    </li>
  );
}
