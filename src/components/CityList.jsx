import CityCard from './CityCard';

export default function CityList({ cities }) {
  return (
    <ul className="grid">
      {cities.map((city) => <CityCard key={city.id} city={city} />)}
    </ul>
  );
}
