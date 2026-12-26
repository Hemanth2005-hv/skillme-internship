const FAVORITES_KEY = "weatherNowFavorites";
const LAST_CITY_KEY = "weatherNowLastCity";
const UNIT_KEY = "weatherNowUnit";

let unit = "C";
let weatherData = null;
let currentLocation = null;
let favoriteCities = [];

const citySearchForm = document.querySelector("#city-search-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const locationButton = document.querySelector("#location-button");
const searchMessage = document.querySelector("#search-message");
const welcomeCity = document.querySelector("#welcome-city");
const currentCity = document.querySelector("#current-city");
const currentCountry = document.querySelector("#current-country");
const currentTemperature = document.querySelector("#current-temperature");
const temperatureUnit = document.querySelector("#temperature-unit");
const currentCondition = document.querySelector("#current-condition");
const currentWeatherIcon = document.querySelector("#current-weather-icon");
const windSpeed = document.querySelector("#wind-speed");
const humidity = document.querySelector("#humidity");
const unitToggle = document.querySelector("#unit-toggle");
const footerUnitToggle = document.querySelector("#footer-unit-toggle");
const forecastList = document.querySelector("#forecast-list");
const datePill = document.querySelector("#date-pill");
const currentDate = document.querySelector("#current-date");
const currentSummary = document.querySelector("#current-summary");
const saveCityButton = document.querySelector("#save-city-button");
const favoritesList = document.querySelector("#favorites-list");

function loadLocalValue(key) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    return null;
  }
}

function saveLocalValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    setError("Your browser could not save this preference.");
  }
}

function loadFavorites() {
  const storedFavorites = loadLocalValue(FAVORITES_KEY);
  if (!Array.isArray(storedFavorites)) {
    favoriteCities = [];
  } else {
    favoriteCities = storedFavorites.filter((city) =>
      city &&
      typeof city.name === "string" &&
      typeof city.latitude === "number" &&
      typeof city.longitude === "number"
    );
  }
  renderFavorites();
}

function saveFavorites() {
  saveLocalValue(FAVORITES_KEY, favoriteCities);
}

function normalizeCityName(name) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function isDuplicateFavorite(city) {
  const normalizedName = normalizeCityName(city.name);
  return favoriteCities.some((favorite) => {
    const sameName = normalizeCityName(favorite.name) === normalizedName;
    const sameCoordinates =
      Math.abs(favorite.latitude - city.latitude) < 0.0001 &&
      Math.abs(favorite.longitude - city.longitude) < 0.0001;
    return sameName || sameCoordinates;
  });
}

function addFavorite(city) {
  if (!city || !city.name || typeof city.latitude !== "number" || typeof city.longitude !== "number") {
    setError("This city could not be saved.");
    return;
  }

  if (isDuplicateFavorite(city)) {
    setError(`${city.name} is already saved to your favourites.`);
    return;
  }

  favoriteCities.push({
    name: city.name.trim(),
    latitude: city.latitude,
    longitude: city.longitude,
  });
  saveFavorites();
  renderFavorites();
  setError(`${city.name} was added to your favourites.`);
  searchMessage.className = "search-message search-message--success";
}

function removeFavorite(city) {
  const normalizedName = normalizeCityName(city.name);
  favoriteCities = favoriteCities.filter(
    (favorite) => normalizeCityName(favorite.name) !== normalizedName
  );
  saveFavorites();
  renderFavorites();
  setError(`${city.name} was removed from your favourites.`);
  searchMessage.className = "search-message search-message--success";
}

function renderFavorites() {
  if (favoriteCities.length === 0) {
    favoritesList.innerHTML = '<p class="favorites-empty">No saved cities yet. Search for a city, then select Save City.</p>';
    return;
  }

  favoritesList.innerHTML = favoriteCities
    .map((city, index) => `
      <div class="favorite-chip">
        <button class="favorite-chip__city" type="button" data-favorite-index="${index}" aria-label="Load weather for ${city.name}">
          ${city.name}
        </button>
        <button class="favorite-chip__remove" type="button" data-remove-index="${index}" aria-label="Remove ${city.name} from favourites">
          <span aria-hidden="true">×</span>
        </button>
      </div>
    `)
    .join("");
}

async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Geocoding API request failed.");
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("CITY_NOT_FOUND");
  }

  const normalizedCity = city.trim().replace(/\s+/g, " ").toLowerCase();
  let location =
    data.results.find((result) =>
      String(result.name).trim().replace(/\s+/g, " ").toLowerCase() === normalizedCity
    ) || data.results[0];

  if (normalizedCity === "bangalore" || normalizedCity === "bengaluru") {
    location =
      data.results.find((result) => result.country_code === "IN") ||
      location;
  }
  return {
    city: location.name,
    country: location.country || location.country_code || "",
    latitude: location.latitude,
    longitude: location.longitude,
  };
}

async function getWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "7",
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!response.ok) {
    throw new Error("Weather API request failed.");
  }

  const data = await response.json();
  if (!data.current || !data.daily) {
    throw new Error("Invalid weather data returned by the API.");
  }
  return data;
}

function getWeatherEmoji(weatherCode) {
  if (weatherCode === 0) return "☀️";
  if ([1, 2, 3].includes(weatherCode)) return "🌤️";
  if ([45, 48].includes(weatherCode)) return "🌫️";
  if ([51, 53, 55, 56, 57].includes(weatherCode)) return "🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) return "🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) return "❄️";
  if ([95, 96, 99].includes(weatherCode)) return "⛈️";
  return "🌡️";
}

function getWeatherCondition(weatherCode) {
  if (weatherCode === 0) return "Clear sky";
  if (weatherCode === 1) return "Mainly clear";
  if (weatherCode === 2) return "Partly cloudy";
  if (weatherCode === 3) return "Overcast";
  if ([45, 48].includes(weatherCode)) return "Fog";
  if ([51, 53, 55].includes(weatherCode)) return "Drizzle";
  if ([56, 57].includes(weatherCode)) return "Freezing drizzle";
  if ([61, 63, 65].includes(weatherCode)) return "Rain";
  if ([66, 67].includes(weatherCode)) return "Freezing rain";
  if ([71, 73, 75].includes(weatherCode)) return "Snowfall";
  if (weatherCode === 77) return "Snow grains";
  if ([80, 81, 82].includes(weatherCode)) return "Rain showers";
  if ([85, 86].includes(weatherCode)) return "Snow showers";
  if ([95, 96, 99].includes(weatherCode)) return "Thunderstorm";
  return "Unknown conditions";
}

function mapWeatherResponse(location, forecast) {
  const current = forecast.current;
  const daily = forecast.daily;
  const requiredValues = [
    current.temperature_2m,
    current.relative_humidity_2m,
    current.wind_speed_10m,
    current.weather_code,
  ];

  if (
    requiredValues.some((value) => typeof value !== "number") ||
    !Array.isArray(daily.time) ||
    !Array.isArray(daily.weather_code) ||
    !Array.isArray(daily.temperature_2m_max) ||
    !Array.isArray(daily.temperature_2m_min) ||
    daily.time.length < 7 ||
    daily.weather_code.length < 7 ||
    daily.temperature_2m_max.length < 7 ||
    daily.temperature_2m_min.length < 7
  ) {
    throw new Error("Invalid or incomplete weather data.");
  }

  return {
    current: {
      city: location.city,
      country: location.country,
      temperature: current.temperature_2m,
      condition: getWeatherCondition(current.weather_code),
      weatherCode: current.weather_code,
      windSpeed: current.wind_speed_10m,
      humidity: current.relative_humidity_2m,
    },
    location: {
      city: location.city,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
    },
    daily: daily.time.slice(0, 7).map((date, index) => {
      const weatherCode = daily.weather_code[index];
      return {
        date: formatForecastDate(date, index),
        condition: getWeatherCondition(weatherCode),
        weatherCode,
        maxTemp: daily.temperature_2m_max[index],
        minTemp: daily.temperature_2m_min[index],
      };
    }),
  };
}

function formatForecastDate(dateString, index) {
  if (index === 0) return "Today";
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat("en", { weekday: "short" }).format(date);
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

function renderCurrent(data) {
  const temperature = formatTemperature(data.temperature);

  welcomeCity.textContent = data.city;
  currentCity.textContent = data.city;
  currentCountry.textContent = data.country || "Live location";
  currentTemperature.textContent = temperature.value;
  temperatureUnit.textContent = temperature.unit;
  currentCondition.textContent = data.condition;
  currentWeatherIcon.textContent = getWeatherEmoji(data.weatherCode);
  currentWeatherIcon.setAttribute("aria-label", `${data.condition} weather`);
  windSpeed.textContent = Math.round(data.windSpeed);
  humidity.textContent = Math.round(data.humidity);
  currentSummary.textContent = `${data.condition} with ${Math.round(data.windSpeed)} km/h winds`;

  document.body.classList.remove("weather--sunny", "weather--cloudy", "weather--rainy");
  if ([0, 1].includes(data.weatherCode)) {
    document.body.classList.add("weather--sunny");
  } else if ([2, 3, 45, 48].includes(data.weatherCode)) {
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

      return `
        <article class="forecast-card${index === 0 ? " forecast-card--today" : ""}" role="listitem">
          <span class="forecast-card__day">${day.date}</span>
          <span class="forecast-card__icon" role="img" aria-label="${day.condition}">${getWeatherEmoji(day.weatherCode)}</span>
          <span class="forecast-card__condition">${day.condition}</span>
          <span class="forecast-card__temps">
            <strong>${maxTemperature.value}${maxTemperature.unit}</strong>
            <span>${minTemperature.value}${minTemperature.unit}</span>
          </span>
        </article>
      `;
    })
    .join("");
}

function updateDate() {
  const now = new Date();
  datePill.dateTime = now.toISOString().slice(0, 10);
  currentDate.textContent = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);
}

function updateUnitToggle() {
  const nextUnit = unit === "C" ? "F" : "C";
  unitToggle.textContent = `°${unit}`;
  unitToggle.setAttribute("aria-label", `Switch temperatures to ${nextUnit === "C" ? "Celsius" : "Fahrenheit"}`);
  unitToggle.setAttribute("aria-pressed", String(unit === "F"));
  footerUnitToggle.textContent = `°${unit}`;
  footerUnitToggle.setAttribute("aria-label", `Switch temperatures to ${nextUnit === "C" ? "Celsius" : "Fahrenheit"}`);
  footerUnitToggle.setAttribute("aria-pressed", String(unit === "F"));
}

function loadUnitPreference() {
  const storedUnit = loadLocalValue(UNIT_KEY);
  unit = storedUnit === "F" ? "F" : "C";
  updateUnitToggle();
}

function saveUnitPreference() {
  saveLocalValue(UNIT_KEY, unit);
}

function renderWeather() {
  updateUnitToggle();
  if (!weatherData) return;
  renderCurrent(weatherData.current);
  renderForecast(weatherData.daily);
}

function setLoading(isLoading) {
  searchButton.disabled = isLoading;
  locationButton.disabled = isLoading;
  if (isLoading) {
    searchMessage.textContent = "Loading weather data...";
    searchMessage.className = "search-message";
  }
}

function setError(message) {
  searchMessage.textContent = message;
  searchMessage.className = "search-message search-message--error";
}

async function loadWeatherForCity(city) {
  setLoading(true);
  try {
    const location = await getCoordinates(city);
    const forecast = await getWeather(location.latitude, location.longitude);
    weatherData = mapWeatherResponse(location, forecast);
    currentLocation = weatherData.location;
    saveLocalValue(LAST_CITY_KEY, {
      name: location.city,
      latitude: location.latitude,
      longitude: location.longitude,
    });
    renderWeather();
    searchMessage.textContent = `Showing live weather for ${location.city}, ${location.country}.`;
    searchMessage.className = "search-message search-message--success";
  } catch (error) {
    if (error.message === "CITY_NOT_FOUND") {
      setError("City not found. Please enter a valid city name.");
    } else if (error instanceof TypeError) {
      setError("Unable to connect to the weather service. Check your internet connection.");
    } else {
      setError(error.message || "Unable to load weather data. Please try again.");
    }
  } finally {
    setLoading(false);
  }
}

async function loadWeatherForLocation(latitude, longitude) {
  setLoading(true);
  try {
    const forecast = await getWeather(latitude, longitude);
    weatherData = mapWeatherResponse(
      { city: "Your location", country: "Current location", latitude, longitude },
      forecast
    );
    currentLocation = weatherData.location;
    renderWeather();
    searchMessage.textContent = "Showing live weather for your location.";
    searchMessage.className = "search-message search-message--success";
  } catch (error) {
    if (error instanceof TypeError) {
      setError("Unable to connect to the weather service. Check your internet connection.");
    } else {
      setError(error.message || "Unable to load weather data for your location.");
    }
  } finally {
    setLoading(false);
  }
}

citySearchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) {
    setError("Please enter a city name to search.");
    cityInput.setAttribute("aria-invalid", "true");
    cityInput.focus();
    return;
  }

  cityInput.removeAttribute("aria-invalid");
  await loadWeatherForCity(city);
});

cityInput.addEventListener("input", () => {
  if (cityInput.value.trim()) {
    cityInput.removeAttribute("aria-invalid");
    searchMessage.className = "search-message";
  }
});

locationButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    setError("Location is not supported by this browser.");
    return;
  }

  setLoading(true);
  navigator.geolocation.getCurrentPosition(
    (position) => loadWeatherForLocation(position.coords.latitude, position.coords.longitude),
    (error) => {
      setLoading(false);
      if (error.code === error.PERMISSION_DENIED) {
        setError("Location permission was denied. Please allow location access or search for a city.");
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        setError("Your location is currently unavailable. Please search for a city.");
      } else {
        setError("The location request timed out. Please try again.");
      }
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
  );
});

unitToggle.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  saveUnitPreference();
  renderWeather();
});

footerUnitToggle.addEventListener("click", () => unitToggle.click());

saveCityButton.addEventListener("click", () => {
  if (!currentLocation) {
    setError("Search for a city before saving it.");
    return;
  }
  addFavorite({
    name: currentLocation.city,
    latitude: currentLocation.latitude,
    longitude: currentLocation.longitude,
  });
});

favoritesList.addEventListener("click", async (event) => {
  const removeButton = event.target.closest("[data-remove-index]");
  if (removeButton) {
    const city = favoriteCities[Number(removeButton.dataset.removeIndex)];
    if (city) removeFavorite(city);
    return;
  }

  const cityButton = event.target.closest("[data-favorite-index]");
  if (cityButton) {
    const city = favoriteCities[Number(cityButton.dataset.favoriteIndex)];
    if (!city) return;
    setLoading(true);
    try {
      const forecast = await getWeather(city.latitude, city.longitude);
      weatherData = mapWeatherResponse(
        { city: city.name, country: "", latitude: city.latitude, longitude: city.longitude },
        forecast
      );
      currentLocation = weatherData.location;
      saveLocalValue(LAST_CITY_KEY, city);
      renderWeather();
      searchMessage.textContent = `Showing live weather for ${city.name}.`;
      searchMessage.className = "search-message search-message--success";
    } catch (error) {
      setError("Unable to load the saved city's weather.");
    } finally {
      setLoading(false);
    }
  }
});

async function initializeApp() {
  updateDate();
  loadUnitPreference();
  loadFavorites();

  const lastCity = loadLocalValue(LAST_CITY_KEY);
  if (
    lastCity &&
    typeof lastCity.name === "string" &&
    typeof lastCity.latitude === "number" &&
    typeof lastCity.longitude === "number"
  ) {
    setLoading(true);
    try {
      const forecast = await getWeather(lastCity.latitude, lastCity.longitude);
      weatherData = mapWeatherResponse(
        { city: lastCity.name, country: "", latitude: lastCity.latitude, longitude: lastCity.longitude },
        forecast
      );
      currentLocation = weatherData.location;
      renderWeather();
      searchMessage.textContent = `Showing your last searched city: ${lastCity.name}.`;
      searchMessage.className = "search-message search-message--success";
    } catch (error) {
      await loadWeatherForCity("Hyderabad");
    } finally {
      setLoading(false);
    }
  } else {
    await loadWeatherForCity("Hyderabad");
  }
}

initializeApp();
