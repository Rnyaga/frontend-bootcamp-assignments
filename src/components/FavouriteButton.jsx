import { useFavourites } from '../context/FavouritesContext';

export default function FavouriteButton({ city }) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(city.id);
  return (
    <button
      type="button"
      className={`fav-btn ${saved ? 'saved' : ''}`}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${city.name} from favourites` : `Add ${city.name} to favourites`}
      onClick={() => toggleFavourite(city)}
    >
      <span aria-hidden="true">{saved ? '★' : '☆'}</span>
      <span className="fav-text">{saved ? 'Saved' : 'Save'}</span>
    </button>
  );
}
