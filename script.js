const sampleWeather = {
  current: {
    city: "Hyderabad",
    temperature: 32,
    condition: "sunny",
    windSpeed: 12,
    humidity: 45,
  },
  daily: [
    { date: "Today", condition: "sunny", maxTemp: 32, minTemp: 24 },
    { date: "Tomorrow", condition: "cloudy", maxTemp: 29, minTemp: 22 },
    { date: "Thursday", condition: "rain", maxTemp: 27, minTemp: 21 },
    { date: "Friday", condition: "storm", maxTemp: 25, minTemp: 20 },
    { date: "Saturday", condition: "snow", maxTemp: 23, minTemp: 18 },
    { date: "Sunday", condition: "clear", maxTemp: 31, minTemp: 23 },
    { date: "Monday", condition: "rain", maxTemp: 26, minTemp: 20 },
  ],
};

const fiveDayForecast = [
  { date: "Today", condition: "sunny", maxTemp: 32, minTemp: 24 },
  { date: "Tue", condition: "cloudy", maxTemp: 29, minTemp: 22 },
  { date: "Wed", condition: "rain", maxTemp: 27, minTemp: 21 },
  { date: "Thu", condition: "storm", maxTemp: 25, minTemp: 20 },
  { date: "Fri", condition: "snow", maxTemp: 23, minTemp: 18 },
];

let unit = "C";
let activeCity = sampleWeather.current.city;

const citySearchForm = document.querySelector("#city-search-form");
const cityInput = document.querySelector("#city-input");
const searchMessage = document.querySelector("#search-message");
const welcomeCity = document.querySelector("#welcome-city");
const currentCity = document.querySelector("#current-city");
const currentTemperature = document.querySelector("#current-temperature");
const temperatureUnit = document.querySelector("#temperature-unit");
const currentCondition = document.querySelector("#current-condition");
const currentWeatherIcon = document.querySelector("#current-weather-icon");
const windSpeed = document.querySelector("#wind-speed");
const humidity = document.querySelector("#humidity");
const unitToggle = document.querySelector("#unit-toggle");
const forecastList = document.querySelector("#forecast-list");
const fiveDayForecastList = document.querySelector("#five-day-forecast-list");

function getWeatherEmoji(condition) {
  const emojiByCondition = {
    sunny: "☀️",
    cloudy: "☁️",
    rain: "🌧️",
    storm: "⛈️",
    snow: "❄️",
    clear: "🌤️",
  };

  return emojiByCondition[condition.toLowerCase()] || "🌡️";
}

function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function formatTemperature(celsius) {
  const temperature = unit === "C" ? celsius : toFahrenheit(celsius);
  return {
    value: Math.round(temperature),
    unit: `°${unit}`,
  };
}

function formatCondition(condition) {
  return condition.charAt(0).toUpperCase() + condition.slice(1);
}

function renderCurrent(data) {
  const temperature = formatTemperature(data.temperature);
  const conditionLabel = formatCondition(data.condition);

  activeCity = data.city;
  welcomeCity.textContent = data.city;
  currentCity.textContent = data.city;
  currentTemperature.textContent = temperature.value;
  temperatureUnit.textContent = temperature.unit;
  currentCondition.textContent = conditionLabel;
  currentWeatherIcon.textContent = getWeatherEmoji(data.condition);
  currentWeatherIcon.setAttribute("aria-label", `${conditionLabel} weather`);
  windSpeed.textContent = data.windSpeed;
  humidity.textContent = data.humidity;

  document.body.classList.remove("weather--sunny", "weather--cloudy", "weather--rainy");
  if (data.condition === "sunny" || data.condition === "clear") {
    document.body.classList.add("weather--sunny");
  } else if (data.condition === "cloudy") {
    document.body.classList.add("weather--cloudy");
  } else {
    document.body.classList.add("weather--rainy");
  }
}

function renderForecast(days) {
  forecastList.innerHTML = days
    .map((day, index) => {
      const maxTemperature = formatTemperature(day.maxTemp);
      const minTemperature = formatTemperature(day.minTemp);
      const conditionLabel = formatCondition(day.condition);

      return `
        <article class="forecast-card${index === 0 ? " forecast-card--today" : ""}" role="listitem">
          <span class="forecast-card__day">${day.date}</span>
          <span class="forecast-card__icon" role="img" aria-label="${conditionLabel}">${getWeatherEmoji(day.condition)}</span>
          <span class="forecast-card__condition">${conditionLabel}</span>
          <span class="forecast-card__temps">
            <strong>${maxTemperature.value}${maxTemperature.unit}</strong>
            <span>${minTemperature.value}${minTemperature.unit}</span>
          </span>
        </article>
      `;
    })
    .join("");
}

function renderFiveDayForecast(days) {
  fiveDayForecastList.innerHTML = days
    .map((day) => {
      const maxTemperature = formatTemperature(day.maxTemp);
      const minTemperature = formatTemperature(day.minTemp);
      const conditionLabel = formatCondition(day.condition);

      return `
        <article class="forecast-card" role="listitem">
          <span class="forecast-card__day">${day.date}</span>
          <span class="forecast-card__icon" role="img" aria-label="${conditionLabel}">${getWeatherEmoji(day.condition)}</span>
          <span class="forecast-card__condition">${conditionLabel}</span>
          <span class="forecast-card__temps">
            <strong>${maxTemperature.value}${maxTemperature.unit}</strong>
            <span>${minTemperature.value}${minTemperature.unit}</span>
          </span>
        </article>
      `;
    })
    .join("");
}

function updateUnitToggle() {
  const nextUnit = unit === "C" ? "F" : "C";
  unitToggle.textContent = `°${unit}`;
  unitToggle.setAttribute("aria-label", `Switch temperatures to ${nextUnit === "C" ? "Celsius" : "Fahrenheit"}`);
  unitToggle.setAttribute("aria-pressed", String(unit === "F"));
}

function renderWeather() {
  renderCurrent({ ...sampleWeather.current, city: activeCity });
  renderForecast(sampleWeather.daily);
  renderFiveDayForecast(fiveDayForecast);
  updateUnitToggle();
}

citySearchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) {
    searchMessage.textContent = "Please enter a city name to search.";
    searchMessage.classList.add("search-message--error");
    searchMessage.classList.remove("search-message--success");
    cityInput.setAttribute("aria-invalid", "true");
    cityInput.focus();
    return;
  }

  cityInput.removeAttribute("aria-invalid");
  renderCurrent({ ...sampleWeather.current, city });
  searchMessage.textContent = `Showing sample weather for ${city}. No live weather data is used.`;
  searchMessage.classList.remove("search-message--error");
  searchMessage.classList.add("search-message--success");
});

cityInput.addEventListener("input", () => {
  if (cityInput.value.trim()) {
    cityInput.removeAttribute("aria-invalid");
    searchMessage.classList.remove("search-message--error");
  }
});

unitToggle.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  renderWeather();
});

renderWeather();
