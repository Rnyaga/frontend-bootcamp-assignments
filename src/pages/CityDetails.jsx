import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { cityUrl, forecastUrl, flagUrl, placeLine } from '../api/weather';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import CurrentWeather from '../components/CurrentWeather';
import ForecastDay from '../components/ForecastDay';
import FavouriteButton from '../components/FavouriteButton';

export default function CityDetails() {
  const { id } = useParams();
  const { data: city, loading: cityLoading, error: cityError } = useFetch(cityUrl(id));
  const { data: wx, loading: wxLoading, error: wxError } = useFetch(
    city ? forecastUrl(city.latitude, city.longitude) : null
  );

  if (cityLoading) return <Spinner label="Loading city…" />;
  if (cityError) return (
    <>
      <ErrorMessage message="We couldn't find that city." />
      <p><Link to="/">← Back to search</Link></p>
    </>
  );

  const daily = wx?.daily;
  const flag = flagUrl(city.country_code);

  return (
    <article>
      <p><Link to="/">← Back to search</Link></p>
      <div className="details-head">
        <div className="title-row">
          {flag && <img src={flag} alt={`Flag of ${city.country}`} width="48" height="32" />}
          <div>
            <h1>{city.name}</h1>
            <p className="muted">{placeLine(city)} · {city.latitude.toFixed(2)}, {city.longitude.toFixed(2)}</p>
          </div>
        </div>
        <FavouriteButton city={city} />
      </div>

      {wxLoading && <Spinner label="Loading forecast…" />}
      {wxError && <ErrorMessage message={wxError} />}
      {wx && (
        <>
          <CurrentWeather current={wx.current} />
          <h2>5-day forecast</h2>
          <ul className="forecast">
            {daily.time.map((date, i) => (
              <ForecastDay
                key={date}
                date={date}
                code={daily.weather_code[i]}
                max={daily.temperature_2m_max[i]}
                min={daily.temperature_2m_min[i]}
                rain={daily.precipitation_probability_max[i]}
              />
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
