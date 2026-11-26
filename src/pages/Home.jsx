import { useEffect, useState } from 'react';
import SearchForm from '../components/SearchForm';
import CityList from '../components/CityList';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import { searchUrl } from '../api/weather';

export default function Home() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const debounced = useDebounce(text, 450);

  // live search after the user pauses typing
  useEffect(() => { setQuery(debounced.trim()); }, [debounced]);

  const { data, loading, error } = useFetch(query.length >= 2 ? searchUrl(query) : null);
  const cities = data?.results ?? [];

  return (
    <>
      <section className="hero">
        <h1>Find the weather anywhere</h1>
        <p>Search a city for current conditions and a 5-day forecast.</p>
        <SearchForm value={text} onChange={setText} onSubmit={() => setQuery(text.trim())} />
      </section>

      {loading && <Spinner label="Searching cities…" />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && query.length < 2 && (
        <EmptyState icon="🌍" title="Where to?">
          <p>Type at least two letters to start searching.</p>
        </EmptyState>
      )}
      {!loading && !error && query.length >= 2 && cities.length === 0 && (
        <EmptyState title={`No cities found for “${query}”`}>
          <p>Check the spelling or try a nearby city.</p>
        </EmptyState>
      )}
      {!loading && cities.length > 0 && (
        <>
          <h2 className="results-title">Results for “{query}”</h2>
          <CityList cities={cities} />
        </>
      )}
    </>
  );
}
