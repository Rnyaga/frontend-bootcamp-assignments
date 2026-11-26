import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { describe, flagUrl, forecastUrl, placeLine } from '../api/weather';
import FavouriteButton from './FavouriteButton';

export default function CityCard({ city }) {
  const { data } = useFetch(forecastUrl(city.latitude, city.longitude));
  const current = data?.current;
  const wx = current ? describe(current.weather_code) : null;
  const flag = flagUrl(city.country_code);

  return (
    <li className="card">
      <Link to={`/city/${city.id}`} className="card-link">
        {flag ? (
          <img src={flag} alt={`Flag of ${city.country}`} width="48" height="32" loading="lazy" />
        ) : (
          <div className="flag-ph" aria-hidden="true">🌍</div>
        )}
        <h3>{city.name}</h3>
        <p className="muted">{placeLine(city) || 'Unknown region'}</p>
        <p className="card-temp" aria-live="polite">
          {wx ? (
            <>
              <span aria-hidden="true">{wx.icon}</span> {Math.round(current.temperature_2m)}°C · {wx.label}
            </>
          ) : (
            <span className="muted">Loading weather…</span>
          )}
        </p>
        {city.population ? <p className="muted small">Population: {city.population.toLocaleString()}</p> : null}
      </Link>
      <FavouriteButton city={city} />
    </li>
  );
}
