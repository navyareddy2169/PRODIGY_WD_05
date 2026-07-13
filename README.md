# Premium Weather Dashboard

A state-of-the-art, premium dark-themed weather dashboard built using HTML, Vanilla CSS, and JavaScript. The application provides dynamic dark weather backgrounds, precise detailed weather highlights (such as AQI, Sunrise/Sunset, Wind Speed, Humidity, and Pressure), a vertical 5-day forecast, and a horizontally scrollable hourly forecast.

---

## 🌟 Key Features

* **Sleek Dark Dashboard Layout**: Designed after premium, dashboard-style weather interfaces with rounded corners, reflective borders, and modern fonts (`Inter` and `Material Symbols`).
* **Dynamic Background Gradients**: The background smoothly transitions between dark gradients representing different weather conditions (Clear, Clouds, Rain, Thunderstorm, Snow, or Fog/Mist).
* **Today's Highlights Panel**:
  * **Air Quality Index (AQI)**: A component grid displaying levels of PM2.5, PM10, SO2, CO, NO, NO2, NH3, and O3, complete with a color-coded quality badge (Good, Fair, Moderate, Poor, Very Poor).
  * **Sunrise & Sunset times**: Calculated and formatted dynamically to match the local time zone of the searched location.
  * **Detail Widgets**: Grid cards showing Humidity, Pressure, Visibility, Wind Speed, and Feels Like temperature.
* **5-Day & Hourly Forecasts**:
  * Vertical list displaying dates, days, weather icons, and forecasted temperatures for the next 5 days.
  * Horizontal scrolling list showing 3-hourly forecast projections ("Today at") for the next 24 hours.
* **Interactive Controls**:
  * **City Search**: Fast autocomplete lookup caching your last search in `localStorage` so it loads on page open.
  * **GPS Geolocation**: Fetch weather immediately around your coordinates using the browser's geolocation API.
  * **Reset Button**: One-click wipe that clears the search input, removes caching, and reverts the background and dashboard grid back to a clean initial welcome screen.

---

## 🛠️ Technology Stack

* **Structure**: HTML5 (Semantic elements)
* **Styling**: Vanilla CSS3 (Custom Properties, Flexbox, Grid, CSS Transitions, Backdrop filters)
* **Logic**: Vanilla ES6+ JavaScript (Asynchronous API orchestration with `Promise.all` and fetch APIs)
* **Fonts & Icons**: Google Fonts (`Inter`) & Google Material Symbols Outlined
* **Weather Data Provider**: OpenWeatherMap API

---

## 🚀 Getting Started

### Prerequisites
You need an OpenWeatherMap API key to fetch weather data. A default developer API key is already configured in `script.js` for quick demonstration:
```javascript
const apiKey = "YOUR_API_KEY_HERE";
```

### Installation & Running Locally
1. Clone or download this project workspace.
2. Open the project root folder.
3. Launch `weather-app/index.html` directly:
   * **Option A**: Double-click `index.html` to open it in any modern browser using the file protocol.
   * **Option B (Recommended)**: Use a local server extension (like VS Code **Live Server**) to serve the directory locally on `http://127.0.0.1:5500/weather-app/index.html`.

---

## 📂 Project Structure

```text
weather-app/
├── .vscode/
│   └── settings.json
├── weather-app/
│   ├── index.html     # HTML page structure & grid wrappers
│   ├── style.css      # CSS styles (dark-theme, layouts, overlays, media-queries)
│   └── script.js      # JS controller (API fetchers, renderers, resets, timezone offsets)
└── README.md          # Project documentation (this file)
```
