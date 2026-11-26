import { createContext, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const FavouritesContext = createContext(null);

const slim = (c) => ({
  id: c.id, name: c.name, admin1: c.admin1, country: c.country,
  country_code: c.country_code, latitude: c.latitude, longitude: c.longitude,
});

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useLocalStorage('skycast-favourites', []);

  const value = useMemo(() => ({
    favourites,
    isFavourite: (id) => favourites.some((f) => f.id === id),
    toggleFavourite: (city) =>
      setFavourites((prev) =>
        prev.some((f) => f.id === city.id)
          ? prev.filter((f) => f.id !== city.id)
          : [...prev, slim(city)]
      ),
  }), [favourites, setFavourites]);

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export const useFavourites = () => useContext(FavouritesContext);
