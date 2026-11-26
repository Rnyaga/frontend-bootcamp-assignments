HEAD
# frontend-bootcamp-assignments.
# ⛅ Skycast – Weather App

A React weather app built for **Project 4 (Final)** of the Frontend Web Development Bootcamp.
Search any city, see current conditions and a 5-day forecast, and save favourite cities.

**Live demo:** _add your Vercel/Netlify link here_

## Screenshots
_Add screenshots of Home, Details and Favourites (mobile + desktop) in a `/screenshots` folder._

## Features
- Controlled search form with debounced live search (Open-Meteo Geocoding API)
- Responsive result cards with flag image, region and live temperature
- Details page (`/city/:id`) with current weather and a 5-day forecast
- Loading spinners, friendly error messages and empty states
- Add/remove favourites from cards and the details page, saved in `localStorage`
- Navbar with active-link styling, footer and a 404 page
- Dark mode toggle (saved to `localStorage`), accessible markup, responsive from 320px

## Tech Stack
React 18 · Vite · React Router v6 · Context API · Open-Meteo (no API key needed)

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deployment
- **Vercel:** `vercel.json` rewrites all routes to `index.html`, so refreshing `/city/123` works.
- **Netlify:** `public/_redirects` does the same.

## Project Structure
```
src/
  api/         URL builders + weather-code helpers
  components/  Navbar, Footer, SearchForm, CityCard, CityList, CurrentWeather,
               ForecastDay, FavouriteButton, ThemeToggle, Spinner, ErrorMessage, EmptyState
  context/     FavouritesContext
  hooks/       useFetch, useLocalStorage, useDebounce
  pages/       Home, CityDetails, Favourites, NotFound
```

## What I Learned
_Write 3–4 sentences in your own words: custom hooks, routing, async fetching, deployment._
4495e0a (Initial commit - React project)
