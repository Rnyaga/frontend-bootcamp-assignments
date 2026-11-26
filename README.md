# Frontend Bootcamp Assignments

# ⛅ Skycast – Weather App

A React weather app built for **Project 4 (Final)** of the Frontend Web Development Bootcamp.

Search any city, see current conditions and a 5-day forecast, and save favourite cities.

**Live demo:** Add your Vercel or Netlify link here.

## Screenshots

Add screenshots of Home, Details and Favourites (mobile and desktop) in a `/screenshots` folder.

## Features

- Controlled search form with debounced live search (Open-Meteo Geocoding API).
- Responsive result cards with flag image, region and live temperature.
- Details page (`/city/:id`) with current weather and a 5-day forecast.
- Loading spinners, friendly error messages and empty states.
- Add/remove favourites from cards and the details page, saved in `localStorage`.
- Navbar with active-link styling, footer and a 404 page.
- Dark mode toggle (saved to `localStorage`), accessible markup, responsive from 320px.

## Tech Stack

React 18 · Vite · React Router v6 · Context API · Open-Meteo (no API key needed).

## Setup

```bash
npm install
npm run dev
npm run build
```

## Deployment

- **Vercel:** `vercel.json` rewrites all routes to `index.html`, so refreshing `/city/123` works.
- **Netlify:** `public/_redirects` does the same.

## Project Structure

```text
src/
  api/
  components/
  context/
  hooks/
  pages/
```

## What I Learned

This project helped me understand React components, custom hooks, routing, asynchronous data fetching and deployment. It also improved my understanding of state management using Context API and browser local storage.

## Author

Rnyaga

