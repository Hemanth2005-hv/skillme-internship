# WeatherNow – Real-Time Weather Dashboard

## Project Overview

WeatherNow is a responsive weather dashboard completed for the SkillMe Full Stack Developer internship. It uses real-time weather data from Open-Meteo and preserves the dynamic weather experience developed during Week 2.

## Features

- City search through the Open-Meteo Geocoding API.
- Real-time current temperature, condition, wind speed, and humidity.
- Exactly seven daily forecast cards.
- Open-Meteo weather-code mapping with readable descriptions and emojis.
- Celsius/Fahrenheit toggle that converts directly from original Celsius API values.
- Loading, empty-input, city-not-found, network, API, and incomplete-data states.
- Optional browser geolocation with permission and availability handling.
- Responsive layout and horizontally scrollable forecasts on mobile.

## Technologies

- HTML5
- CSS3, Flexbox, and CSS Grid
- Vanilla JavaScript ES6+
- Fetch API and async/await
- Open-Meteo Geocoding and Forecast REST APIs
- Git and GitHub

No API key or backend service is required.

## Open-Meteo API Integration

1. Enter a city name.
2. `getCoordinates(city)` calls the Geocoding API and retrieves its latitude and longitude.
3. `getWeather(lat, lon)` requests current conditions and seven daily forecast records.
4. `mapWeatherResponse(location, forecast)` converts Open-Meteo fields into the existing `weatherData` structure.
5. Existing rendering functions update the dashboard and forecast cards.

Example endpoints:

- `https://geocoding-api.open-meteo.com/v1/search?name=Hyderabad&count=1&language=en&format=json`
- `https://api.open-meteo.com/v1/forecast?latitude=17.385&longitude=78.486&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`

## Installation

No package installation or build step is required.

1. Clone or open the existing WeatherNow repository.
2. Open the `SkillMe-Weather-App` folder.
3. Open `index.html` directly in a browser, or use the VS Code Live Server extension.
4. An internet connection is required for live Open-Meteo requests.

## How to Run

- Search for Hyderabad, Bangalore, Chennai, Pune, or another city.
- Search for a fake city to verify city-not-found handling.
- Submit an empty field to verify validation.
- Use the `°C`/`°F` button to switch temperature units.
- Use **Use my location** to fetch weather using browser geolocation.

## Project Structure

```text
SkillMe-Weather-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## JavaScript Guide

- `getCoordinates(city)` performs geocoding and validates API results.
- `getWeather(lat, lon)` fetches the current weather and seven-day forecast.
- `mapWeatherResponse(location, forecast)` validates and maps API data.
- `getWeatherCondition(code)` and `getWeatherEmoji(code)` map Open-Meteo weather codes.
- `renderCurrent(data)` updates current conditions.
- `renderForecast(days)` renders exactly seven forecast cards.
- `formatTemperature(celsius)` converts stored Celsius values only for display.

## SkillMe Internship Milestone

**Full Stack Developer Internship — Week 3**

- [x] Open-Meteo geocoding integrated.
- [x] Open-Meteo forecast API integrated.
- [x] City search displays live weather.
- [x] Seven-day forecast displayed.
- [x] Loading and error states implemented.
- [x] Celsius/Fahrenheit toggle preserved.
- [x] Responsive Week 2 design maintained.
- [x] Optional geolocation supported.
- [x] No API key or Week 4 feature added.

Suggested commit message: `Week 3: Integrate Open-Meteo API for live weather data`
