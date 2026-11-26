import { NavLink } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { favourites } = useFavourites();
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand">⛅ Skycast</NavLink>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/favourites">Favourites ({favourites.length})</NavLink>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
