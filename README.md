# WeatherNow – Modern Weather Dashboard

## Project overview

WeatherNow is a responsive, static weather dashboard created for the Week 1 milestone of the SkillMe Full Stack Developer internship. It presents sample current conditions for Hyderabad and a seven-day forecast. The city search demonstrates input validation and a friendly response; it does not fetch weather data.

## Features

- Clean dashboard with a blue, white, and light-background palette.
- Current conditions for Hyderabad: 32°C, Sunny, wind speed 12 km/h, and humidity 45%.
- Exactly seven consistently styled forecast cards with sample daily high and low temperatures.
- Responsive layouts for desktop, tablet, and mobile, with horizontally scrollable forecast cards on smaller screens.
- Semantic HTML, an accessible city input label, keyboard focus styles, and a live search message.
- Vanilla JavaScript validates the city input and clearly identifies search as a preview without a weather API.

## Technologies used

- HTML5
- CSS3 (custom properties, Flexbox, and CSS Grid)
- Vanilla JavaScript

## Folder structure

```text
SkillMe-Weather-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to run the application

1. Open the `SkillMe-Weather-App` folder in Visual Studio Code.
2. Open `index.html` in a browser to run the page.
3. Optionally install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server** to preview changes as you edit.
4. Enter a city in the search field and choose **Search**. An empty field displays a validation message; a city name displays a friendly preview message. The sample Hyderabad weather remains unchanged.

No package installation, build step, API key, or server is required. The selected display font is loaded from Google Fonts when an internet connection is available; local fallback fonts are used otherwise.

## File guide

- `index.html` — semantic dashboard structure, sample weather content, search form, and seven forecast cards.
- `style.css` — design tokens, reusable component classes, interaction states, and responsive layouts.
- `script.js` — city input validation and accessible feedback; the submit handler is the future integration point for a weather API.
- `README.md` — project setup, feature, and milestone documentation.

## Internship milestone

**SkillMe Full Stack Developer Internship — Week 1**

### Completion checklist

- [x] Static dashboard built with HTML5, CSS3, and Vanilla JavaScript.
- [x] City search form uses a visible label, basic validation, and friendly feedback.
- [x] Hyderabad current-weather card shows all requested sample conditions.
- [x] Seven-day forecast includes exactly seven cards and the supplied sample temperatures.
- [x] Responsive desktop, tablet, and mobile layouts; forecast scrolls horizontally on smaller screens.
- [x] HTML, CSS, and JavaScript are separate, with no weather API integration.
- [x] Project documentation and browser setup instructions are included.

Suggested commit message: `Week 1: Build responsive static weather dashboard UI`
