# Weather Forecasting Web App 🌤️

A modern, responsive weather forecasting website built with HTML, CSS, and JavaScript. Get real-time weather data for any location worldwide.

## Features ✨

- 📍 **Search Weather by City** - Search for any city to get instant weather data
- 🌡️ **Current Weather Display** - Temperature, "feels like" temperature, and weather conditions
- 📅 **5-Day Forecast** - Plan ahead with a 5-day weather forecast
- 📊 **Weather Metrics** - Wind speed, humidity, visibility, pressure, and UV index
- 🎨 **Beautiful UI** - Modern glassmorphism design with smooth animations
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- ⚡ **No API Key Required** - Uses free, public APIs

## Live Demo

Open `index.html` in your browser to see the app in action!

## Technologies Used

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling with gradients, animations, and responsive design
- **JavaScript (Vanilla)** - Dynamic data fetching and DOM manipulation

## APIs Used

### 1. Open-Meteo API
- **Purpose:** Real-time weather data
- **URL:** `https://api.open-meteo.com/v1/forecast`
- **No API key needed!**

### 2. OpenStreetMap Nominatim API
- **Purpose:** Geocoding (city name to coordinates)
- **URL:** `https://nominatim.openstreetmap.org/`
- **No API key needed!**

## Project Structure

```
weatherApp/
├── index.html       # Main HTML structure
├── styles.css       # All styling and responsive design
├── script.js        # JavaScript functionality and API calls
└── README.md        # This file
```

## How to Use

1. **Open the app** - Open `index.html` in your browser
2. **Default Location** - The app loads weather for New Delhi by default
3. **Search** - Type a city name in the search bar and click "Search" or press Enter
4. **View Weather** - See current conditions, metrics, and forecast

## Features Breakdown

### Current Weather Section
- Current temperature with weather emoji indicator
- "Feels like" temperature
- Weather description (e.g., Clear Sky, Overcast, Rainy)
- Key metrics: Wind speed, Humidity, Visibility, Pressure, UV Index

### 5-Day Forecast
- Daily weather icons
- High and low temperatures for each day
- Click any day to see details

### Overview Section
- Detailed weather summary based on current conditions
- Wind, temperature, and humidity analysis

## Default Location

The app defaults to **New Delhi** if no search is performed.

## Browser Compatibility

- Chrome/Chromium ✅
- Firefox ✅
- Safari ✅
- Edge ✅

## Responsive Breakpoints

- Desktop: Full-width experience
- Tablet (768px): Optimized layout
- Mobile (480px): Compact, touch-friendly interface

## Future Enhancements

- 🗺️ Interactive weather map
- 📍 Multiple location tracking
- 🔔 Weather alerts and notifications
- 📊 Historical weather data
- 🌙 Dark/Light mode toggle
- 🌍 Multi-language support

## License

Open source - feel free to use and modify!

## Author

Created as a beginner-friendly weather app project.

---

**Enjoy checking the weather!** 🌦️
