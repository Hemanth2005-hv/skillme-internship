# WeatherNow - Real-Time Weather Dashboard

## Project Overview

WeatherNow is a responsive, real-time weather dashboard built as the final milestone of the SkillMe Full Stack Developer internship. It combines city search, live Open-Meteo data, persistent favourite cities, temperature-unit preferences, and accessible responsive controls in a no-build vanilla JavaScript application.

## Project Description

Users can search for a city or use their browser location to view:

- Current temperature and weather condition
- Wind speed and humidity
- A seven-day weather forecast
- Celsius or Fahrenheit temperature units
- Saved favourite cities that load instantly

The application was developed across four weeks:

- **Week 1:** Static HTML and CSS dashboard
- **Week 2:** Dynamic JavaScript rendering and temperature conversion
- **Week 3:** Open-Meteo geocoding and forecast integration
- **Week 4:** LocalStorage persistence, favourites, accessibility, and responsive deployment preparation

## Features

- City search with Open-Meteo Geocoding
- Live current weather and exactly seven forecast cards
- Favourite city chips with save and remove controls
- Duplicate prevention using normalized city names and coordinates
- Persistent favourites using `LocalStorage`
- Automatic restoration of the last successful city search
- Persistent Celsius/Fahrenheit preference
- Browser geolocation support
- Loading, validation, and friendly error states
- Responsive desktop, tablet, and 375px mobile layouts
- Horizontally scrollable mobile forecast cards
- Semantic HTML, labels, keyboard focus states, and ARIA live feedback
- Reduced-motion support

## Technologies Used

- HTML5
- CSS3, Flexbox, and CSS Grid
- Vanilla JavaScript ES6+
- Fetch API
- Async/Await
- Open-Meteo REST APIs
- Browser LocalStorage
- CSS media queries
- Git and GitHub

No API key, framework, package installation, or backend is required.

## Open-Meteo API Integration

City searches use the Open-Meteo Geocoding API:

```text
https://geocoding-api.open-meteo.com/v1/search?name=Hyderabad&count=1&language=en&format=json
```

Weather requests use the Open-Meteo Forecast API:

```text
https://api.open-meteo.com/v1/forecast
```

The app requests current temperature, humidity, weather code, and wind speed, plus seven daily weather-code and temperature records. Favourite cities reuse saved coordinates and do not call the Geocoding API again.

## Favourite Cities

Favourite cities are maintained in a JavaScript array and stored under the meaningful LocalStorage key `weatherNowFavorites`. Each entry contains:

```javascript
{
  name: "Hyderabad",
  latitude: 17.385,
  longitude: 78.4867
}
```

City names are trimmed and compared without case sensitivity. Coordinates provide an additional duplicate check. Removing a favourite updates the UI and storage immediately.

## LocalStorage Implementation

The project uses the following keys:

| Key | Purpose |
| --- | --- |
| `weatherNowFavorites` | Persisted favourite city objects |
| `weatherNowLastCity` | Most recent successful city or saved-city load |
| `weatherNowUnit` | Selected Celsius or Fahrenheit unit |

Stored JSON is validated inside reusable try/catch helpers. Invalid or corrupted values fall back safely without blocking the app.

## Screenshots

Add final screenshots below after visual verification:

- Desktop dashboard: `screenshots/weather-now-desktop.png`
- Mobile dashboard at 375px: `screenshots/weather-now-mobile.png`
- Saved favourite cities: `screenshots/weather-now-favourites.png`

## Live Deployment

Live deployment URL: **Not yet added. Deploy the project to enable this section.**

GitHub repository: [Hemanth2005-hv/-Weatherly](https://github.com/Hemanth2005-hv/-Weatherly)

## Installation

No package installation or build step is required.

1. Clone the repository.
2. Open the `SkillMe-Weather-App` folder.
3. Open `index.html` directly, or serve the folder with VS Code Live Server.

## How to Run Locally

```powershell
cd SkillMe-Weather-App
python -m http.server 5500
```

Then open `http://localhost:5500` in a browser.

Test the app with:

- Hyderabad or Bangalore searches
- A duplicate favourite-city save
- Favourite city loading and removal
- Page refresh and browser reopen
- Celsius/Fahrenheit switching
- Browser geolocation
- A 375px mobile viewport
- Keyboard-only navigation

## GitHub Pages Deployment

The repository can be deployed with GitHub Pages:

1. Push the project to the `main` branch.
2. Open the repository **Settings > Pages**.
3. Select **Deploy from a branch**.
4. Choose `main` and the repository root.
5. Wait for GitHub to publish the site.
6. Replace the live URL placeholder above with the published URL.

## Project Structure

```text
SkillMe-Weather-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## JavaScript Guide

- `getCoordinates(city)` obtains location coordinates
- `getWeather(lat, lon)` obtains live weather
- `mapWeatherResponse(location, forecast)` validates and maps API data
- `loadFavorites()` and `saveFavorites()` manage persisted favourites
- `addFavorite(city)` and `removeFavorite(city)` update favourites
- `renderFavorites()` renders clickable favourite chips
- `formatTemperature(celsius)` converts original Celsius values for display
- `initializeApp()` restores preferences and the last searched city

## Internship Information

**SkillMe Full Stack Developer Internship**

**Final milestone:** Week 4 — Favourite cities, LocalStorage, responsive design, accessibility, documentation, and deployment
