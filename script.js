const searchForm = document.querySelector("#city-search-form");
const cityInput = document.querySelector("#city-input");
const searchMessage = document.querySelector("#search-message");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) {
    searchMessage.textContent = "Please enter a city name to search.";
    searchMessage.className = "search-message search-message--error";
    cityInput.setAttribute("aria-invalid", "true");
    cityInput.focus();
    return;
  }

  cityInput.removeAttribute("aria-invalid");
  searchMessage.textContent = `Thanks! Searching for ${city} is a preview only—sample weather is shown for Hyderabad.`;
  searchMessage.className = "search-message search-message--success";
});

cityInput.addEventListener("input", () => {
  if (cityInput.value.trim()) {
    cityInput.removeAttribute("aria-invalid");
    searchMessage.className = "search-message";
    searchMessage.textContent = "Showing sample weather for Hyderabad.";
  }
});
