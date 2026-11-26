import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import CityList from '../components/CityList';
import EmptyState from '../components/EmptyState';

export default function Favourites() {
  const { favourites } = useFavourites();
  return (
    <>
      <h1>Favourite cities</h1>
      {favourites.length === 0 ? (
        <EmptyState icon="☆" title="No favourites yet">
          <p>Save a city from the search results or its details page.</p>
          <Link to="/" className="btn-link">Search cities</Link>
        </EmptyState>
      ) : (
        <CityList cities={favourites} />
      )}
    </>
  );
}
