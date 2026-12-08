# WeatherNow – Dynamic Weather Dashboard

## Project overview

WeatherNow is a responsive sample weather dashboard for the SkillMe Full Stack Developer internship. Week 2 upgrades the Week 1 static interface with JavaScript data objects, dynamic DOM rendering, a Celsius/Fahrenheit toggle, and city search. It intentionally uses sample data only; it does not connect to a weather API.

## Features

- Dynamic current weather with city, temperature, condition, weather emoji, wind speed, and humidity.
- Seven forecast cards generated from a JavaScript array.
- Separate five-day forecast generated from a JavaScript array.
- Celsius/Fahrenheit toggle that always converts from the original Celsius sample values.
- City search with empty-input validation and sample-only results.
- Sunny, cloudy, and rainy background themes.
- Responsive layouts and horizontally scrollable forecast cards on smaller screens.
- Semantic HTML, keyboard focus styles, and accessible status messages.

## Technologies

- HTML5
- CSS3 (custom properties, Flexbox, and CSS Grid)
- Vanilla JavaScript and DOM manipulation

## Project files

```text
SkillMe-Weather-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run in Visual Studio Code

1. Open the `SkillMe-Weather-App` folder in VS Code.
2. Open `index.html` in a browser, or install the **Live Server** extension and choose **Open with Live Server** from the editor context menu.
3. Use the search field to enter a city. The city labels update, while the dashboard continues to show the same clearly identified sample conditions.
4. Choose the temperature button to switch between Celsius and Fahrenheit. Choose it again to return to Celsius.

No package installation, build step, API key, or server is required. The selected display font is loaded from Google Fonts when an internet connection is available; local fallback fonts are used otherwise.

## JavaScript guide

- `sampleWeather` stores current conditions and exactly seven forecast entries. All stored temperatures are Celsius.
- `getWeatherEmoji(condition)` returns the corresponding weather emoji for sunny, cloudy, rain, storm, snow, and clear conditions.
- `toFahrenheit(celsius)` applies `(celsius * 9 / 5) + 32`.
- `formatTemperature(celsius)` formats a Celsius source value for the currently selected unit.
- `renderCurrent(data)` updates the current-weather card, city labels, emoji, details, and condition-based background.
- `renderForecast(days)` creates all forecast cards with a template literal.
- `renderFiveDayForecast(days)` creates the separate five-day outlook cards with the same reusable forecast-card styling.
- `renderWeather()` re-renders the current conditions and forecast after a unit change, without modifying the source temperatures.
- The search form prevents page reload, validates blank input, and updates the displayed city using the sample weather object.

## SkillMe internship milestone

**Full Stack Developer Internship — Week 2**

- [x] Sample current weather object and seven-entry forecast array created.
- [x] Current conditions and forecast render dynamically.
- [x] Weather emoji mapping implemented.
- [x] Celsius/Fahrenheit toggle updates current and forecast temperatures.
- [x] Separate 5-day forecast added alongside the 7-day forecast.
- [x] Search validation and city-name updates implemented without API integration.
- [x] Responsive design and mobile forecast scrolling maintained.
- [x] HTML, CSS, and JavaScript remain in separate files.
- [x] Requirement checks and Git commit completed.

Suggested commit message: `Week 2: Implement dynamic weather rendering and temperature conversion`
