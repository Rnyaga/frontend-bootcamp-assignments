export default function SearchForm({ value, onChange, onSubmit }) {
  return (
    <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <label htmlFor="city-search">Search for a city</label>
      <div className="search-row">
        <input
          id="city-search"
          type="search"
          placeholder="e.g. Nairobi, London, Tokyo"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <button type="submit">Search</button>
      </div>
    </form>
  );
}
