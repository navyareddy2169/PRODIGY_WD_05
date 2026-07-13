const apiKey = "c3b4eda8da4bc9f57b839aa21996e6cc";

// 🔄 Load Last Searched City on Page Load
window.onload = () => {
  const savedCity = localStorage.getItem("lastCity");
  if (savedCity) {
    document.getElementById("cityInput").value = savedCity;
    getWeather();
  }
};

// 🔍 Get Weather by City Search
async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  // Save searched city name
  localStorage.setItem("lastCity", city);

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  fetchWeatherDashboard(url);
}

// 📍 Get Weather by Current GPS Location
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
        fetchWeatherDashboard(url);
      },
      error => {
        alert("Unable to retrieve location. Please check browser permissions.");
        console.error(error);
      }
    );
  } else {
    alert("Geolocation is not supported by your browser");
  }
}

// 🌦 Main Fetch & Dashboard Coordinator
async function fetchWeatherDashboard(url) {
  try {
    const response = await fetch(url);
    const weatherData = await response.json();

    if (weatherData.cod !== 200) {
      alert(weatherData.message);
      return;
    }

    const { lat, lon } = weatherData.coord;

    // Fetch Air Quality (AQI) and Forecast data in parallel
    const [aqiData, forecastData] = await Promise.all([
      fetchAQI(lat, lon),
      fetchForecast(lat, lon)
    ]);

    // Show dashboard layout and hide welcome message
    document.getElementById("welcomeMessage").classList.add("hidden");
    document.getElementById("dashboardContent").classList.remove("hidden");

    // Update dynamic themed background gradient
    updateBackground(weatherData.weather[0].main);

    // Render Dashboard Panels
    renderNowCard(weatherData);
    renderHighlights(weatherData, aqiData);
    renderForecast(forecastData);
    renderHourlyForecast(forecastData);

  } catch (error) {
    console.error("Error building dashboard:", error);
    alert("Error fetching weather data. Please try again.");
  }
}

// 🌬 Fetch Air Quality Index Data
async function fetchAQI(lat, lon) {
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`);
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Error fetching AQI:", error);
  }
  return null;
}

// 📅 Fetch 5-Day / 3-Hourly Forecast Data
async function fetchForecast(lat, lon) {
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`);
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Error fetching Forecast:", error);
  }
  return null;
}

// 📍 Render "Now" Card
function renderNowCard(data) {
  const nowCard = document.getElementById("nowCard");
  const dateString = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
  
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  nowCard.innerHTML = `
    <h3>Now</h3>
    <div class="now-temp-container">
      <span class="now-temp">${Math.round(data.main.temp)}°C</span>
      <img class="now-icon" src="${iconUrl}" alt="${data.weather[0].description}">
    </div>
    <p class="now-desc">${data.weather[0].description}</p>
    <hr class="now-divider">
    <div class="now-meta">
      <div class="meta-item">
        <span class="material-symbols-outlined meta-icon">calendar_month</span>
        <span>${dateString}</span>
      </div>
      <div class="meta-item">
        <span class="material-symbols-outlined meta-icon">location_on</span>
        <span>${data.name}, ${data.sys.country}</span>
      </div>
    </div>
  `;
}

// 📊 Render Highlights (AQI, Sunrise/Sunset, Widgets)
function renderHighlights(weather, aqi) {
  // 1. AQI details
  const aqiBadge = document.getElementById("aqiBadge");
  const aqiMetrics = document.getElementById("aqiMetrics");

  if (aqi && aqi.list && aqi.list[0]) {
    const aqiItem = aqi.list[0];
    const index = aqiItem.main.aqi; // 1-5
    const comps = aqiItem.components;
    
    const aqiLabels = ["Good", "Fair", "Moderate", "Poor", "Very Poor"];
    aqiBadge.textContent = aqiLabels[index - 1] || "Unknown";
    aqiBadge.className = `aqi-badge level-${index}`;

    aqiMetrics.innerHTML = `
      <div class="aqi-val-box">
        <p class="label">PM2.5</p>
        <p class="value">${comps.pm2_5.toFixed(1)}</p>
      </div>
      <div class="aqi-val-box">
        <p class="label">PM10</p>
        <p class="value">${comps.pm10.toFixed(1)}</p>
      </div>
      <div class="aqi-val-box">
        <p class="label">SO2</p>
        <p class="value">${comps.so2.toFixed(1)}</p>
      </div>
      <div class="aqi-val-box">
        <p class="label">CO</p>
        <p class="value">${comps.co.toFixed(1)}</p>
      </div>
      <div class="aqi-val-box">
        <p class="label">NO</p>
        <p class="value">${comps.no.toFixed(1)}</p>
      </div>
      <div class="aqi-val-box">
        <p class="label">NO2</p>
        <p class="value">${comps.no2.toFixed(1)}</p>
      </div>
      <div class="aqi-val-box">
        <p class="label">NH3</p>
        <p class="value">${comps.nh3.toFixed(1)}</p>
      </div>
      <div class="aqi-val-box">
        <p class="label">O3</p>
        <p class="value">${comps.o3.toFixed(1)}</p>
      </div>
    `;
  } else {
    aqiBadge.textContent = "N/A";
    aqiBadge.className = "aqi-badge";
    aqiMetrics.innerHTML = "<p>Air Quality data unavailable</p>";
  }

  // 2. Sunrise & Sunset (Formatted in query local time)
  document.getElementById("sunriseTime").textContent = formatLocalTime(weather.sys.sunrise, weather.timezone);
  document.getElementById("sunsetTime").textContent = formatLocalTime(weather.sys.sunset, weather.timezone);

  // 3. Widget Details
  document.getElementById("humidityVal").textContent = `${weather.main.humidity}%`;
  document.getElementById("pressureVal").textContent = `${weather.main.pressure} hPa`;
  document.getElementById("visibilityVal").textContent = `${(weather.visibility / 1000).toFixed(1)} km`;
  document.getElementById("windVal").textContent = `${weather.wind.speed} m/s`;
  document.getElementById("feelsLikeVal").textContent = `${Math.round(weather.main.feels_like)}°C`;
}

// 📅 Render 5 Days Forecast Card
function renderForecast(forecast) {
  const forecastList = document.getElementById("forecastList");
  forecastList.innerHTML = "";

  if (!forecast || !forecast.list) {
    forecastList.innerHTML = "<p>Forecast unavailable</p>";
    return;
  }

  // Select one forecast index per unique calendar day
  const dailyForecasts = [];
  const seenDates = new Set();
  const todayStr = new Date().toDateString();

  forecast.list.forEach(item => {
    const date = new Date(item.dt * 1000);
    const dateStr = date.toDateString();
    
    // Skip today to display exactly 5 upcoming days
    if (dateStr !== todayStr && !seenDates.has(dateStr) && dailyForecasts.length < 5) {
      seenDates.add(dateStr);
      dailyForecasts.push(item);
    }
  });

  // Render list
  dailyForecasts.forEach(item => {
    const date = new Date(item.dt * 1000);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dayDate = date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    const temp = Math.round(item.main.temp);
    const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

    forecastList.innerHTML += `
      <div class="forecast-item">
        <div class="forecast-temp">
          <img src="${iconUrl}" alt="${item.weather[0].description}">
          <span>${temp}°C</span>
        </div>
        <span class="forecast-date">${dayDate}</span>
        <span class="forecast-day">${dayName}</span>
      </div>
    `;
  });
}

// ⏰ Render "Today at" Hourly Forecast Card
function renderHourlyForecast(forecast) {
  const hourlyList = document.getElementById("hourlyList");
  hourlyList.innerHTML = "";

  if (!forecast || !forecast.list) {
    hourlyList.innerHTML = "<p>Hourly forecast unavailable</p>";
    return;
  }

  // Display the next 8 periods (covering 24 hours of data points)
  const hourlyItems = forecast.list.slice(0, 8);

  hourlyItems.forEach(item => {
    const date = new Date(item.dt * 1000);
    const hours = date.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHour = `${hours % 12 || 12} ${ampm}`;
    const temp = Math.round(item.main.temp);
    const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

    hourlyList.innerHTML += `
      <div class="hourly-item">
        <p class="hourly-time">${displayHour}</p>
        <img src="${iconUrl}" alt="${item.weather[0].description}">
        <p class="hourly-temp">${temp}°C</p>
      </div>
    `;
  });
}

// Helper: Format UNIX timestamp in local time zone offset
function formatLocalTime(timestamp, timezoneOffsetSeconds) {
  // Convert UTC timestamp to local target timezone using timezone offset shift
  const date = new Date((timestamp + timezoneOffsetSeconds) * 1000);
  const utcHours = date.getUTCHours();
  const utcMinutes = date.getUTCMinutes();
  
  const amampm = utcHours >= 12 ? 'PM' : 'AM';
  const displayHour = utcHours % 12 || 12;
  const displayMinute = utcMinutes.toString().padStart(2, '0');
  
  return `${displayHour}:${displayMinute} ${amampm}`;
}

// 🔄 Reset Application State & View
function resetApp() {
  // Clear input text field
  document.getElementById("cityInput").value = "";
  
  // Clear local storage city cache
  localStorage.removeItem("lastCity");

  // Show welcome panel & Hide dashboard metrics content
  document.getElementById("dashboardContent").classList.add("hidden");
  document.getElementById("welcomeMessage").classList.remove("hidden");

  // Reset background overlay to default
  const bgOverlay = document.getElementById("bgOverlay");
  if (bgOverlay) {
    bgOverlay.className = "bg-weather-overlay";
  }
}

// 🌈 Dynamic Weather Background Gradient Updater
function updateBackground(weatherMain) {
  const bgOverlay = document.getElementById("bgOverlay");
  if (!bgOverlay) return;

  // Clear previous weather classes
  bgOverlay.className = "bg-weather-overlay";

  const main = weatherMain ? weatherMain.toLowerCase() : "";

  if (main === "clear") {
    bgOverlay.classList.add("clear");
  } else if (main === "clouds") {
    bgOverlay.classList.add("clouds");
  } else if (main === "rain" || main === "drizzle") {
    bgOverlay.classList.add("rain");
  } else if (main === "thunderstorm") {
    bgOverlay.classList.add("thunderstorm");
  } else if (main === "snow") {
    bgOverlay.classList.add("snow");
  } else if (
    main === "mist" ||
    main === "smoke" ||
    main === "haze" ||
    main === "dust" ||
    main === "fog" ||
    main === "sand" ||
    main === "ash" ||
    main === "squall" ||
    main === "tornado"
  ) {
    bgOverlay.classList.add("atmosphere");
  }
}