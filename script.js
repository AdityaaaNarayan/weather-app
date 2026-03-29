// Weather App with Real Location & Weather Data using Open-Meteo API

// Global state
let currentWeatherData = null;
let currentForecastData = null;
let currentLocation = {
    lat: null,
    lon: null,
    name: 'Unknown Location'
};

// Weather condition icons mapping
const weatherIcons = {
    0: '☀️', // Clear sky
    1: '🌤️', // Mainly clear
    2: '⛅', // Partly cloudy
    3: '☁️', // Overcast
    45: '🌫️', // Foggy
    48: '🌫️', // Rime fog
    51: '🌧️', // Light drizzle
    53: '🌧️', // Moderate drizzle
    55: '🌧️', // Dense drizzle
    61: '🌧️', // Slight rain
    63: '🌧️', // Moderate rain
    65: '⛈️', // Heavy rain
    71: '🌨️', // Slight snow
    73: '🌨️', // Moderate snow
    75: '🌨️', // Heavy snow
    77: '🌨️', // Snow grains
    80: '🌧️', // Slight rain showers
    81: '🌧️', // Moderate rain showers
    82: '⛈️', // Violent rain showers
    85: '🌨️', // Slight snow showers
    86: '🌨️', // Heavy snow showers
    95: '⛈️', // Thunderstorm
    96: '⛈️', // Thunderstorm with slight hail
    97: '⛈️' // Thunderstorm with heavy hail
};

const weatherConditions = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime Fog',
    51: 'Light Drizzle',
    53: 'Moderate Drizzle',
    55: 'Dense Drizzle',
    61: 'Slight Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    71: 'Slight Snow',
    73: 'Moderate Snow',
    75: 'Heavy Snow',
    77: 'Snow Grains',
    80: 'Rain Showers',
    81: 'Moderate Rain Showers',
    82: 'Violent Rain Showers',
    85: 'Snow Showers',
    86: 'Heavy Snow Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Hail',
    97: 'Thunderstorm with Heavy Hail'
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌤️ Weather App Initialized');
    setupEventListeners();
    getLocationAndWeather();
});

// Setup event listeners
function setupEventListeners() {
    const searchBtn = document.getElementById('searchBtn');
    const locationInput = document.getElementById('locationInput');

    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }

    if (locationInput) {
        locationInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
}


// Handle search functionality
function handleSearch() {
    const locationInput = document.getElementById('locationInput');
    const location = locationInput.value.trim();

    if (!location) {
        alert('Please enter a city name');
        return;
    }

    showSpinner(true);
    searchLocationAndFetchWeather(location);
}

// Search location and fetch weather
async function searchLocationAndFetchWeather(location) {
    try {
        // Use Nominatim OpenStreetMap API to geocode location
        const geoResponse = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`
        );

        if (!geoResponse.ok) throw new Error('Location not found');

        const geoData = await geoResponse.json();

        if (geoData.length === 0) {
            showSpinner(false);
            alert('Location not found. Please try another search.');
            return;
        }

        const { lat, lon, display_name } = geoData[0];
        currentLocation.name = display_name.split(',')[0]; // Get city name

        fetchWeatherByCoordinates(lat, lon);
    } catch (error) {
        showSpinner(false);
        console.error('Search error:', error);
        alert('Error searching for location. Please try again.');
    }
}

// Get location initially - defaults to New Delhi
function getLocationAndWeather() {
    showSpinner(true);
    // Default to New Delhi
    fetchWeatherByCoordinates(28.6139, 77.2090);
}

// Fetch weather data by coordinates using Open-Meteo API
async function fetchWeatherByCoordinates(lat, lon) {
    try {
        currentLocation.lat = lat;
        currentLocation.lon = lon;

        // Fetch current and forecast data
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,weather_code,apparent_temperature,pressure_msl,visibility,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto`
        );

        if (!response.ok) throw new Error('Weather data fetch failed');

        const data = await response.json();
        currentWeatherData = data.current;
        currentForecastData = data.daily;

        // Get location name if not already set
        if (currentLocation.name === 'Unknown Location' || currentLocation.name.includes(',')) {
            await getLocationNameFromCoordinates(lat, lon);
        }

        updateWeatherDisplay();
        updateForecastDisplay();
        showSpinner(false);
    } catch (error) {
        showSpinner(false);
        console.error('Weather fetch error:', error);
        alert('Error fetching weather data. Please try again.');
    }
}

// Get readable location name from coordinates
async function getLocationNameFromCoordinates(lat, lon) {
    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
        );

        if (response.ok) {
            const data = await response.json();
            const parts = data.address;
            currentLocation.name = parts.city || parts.town || parts.village || 'Unknown Location';
        }
    } catch (error) {
        console.error('Reverse geocoding error:', error);
    }
}

// Update weather display with current data
function updateWeatherDisplay() {
    if (!currentWeatherData) return;

    const temp = Math.round(currentWeatherData.temperature_2m);
    const feelsLike = Math.round(currentWeatherData.apparent_temperature);
    const weatherCode = currentWeatherData.weather_code;
    const condition = weatherConditions[weatherCode] || 'Unknown';
    const icon = weatherIcons[weatherCode] || '🌤️';

    // Update temperature
    document.getElementById('temperature').textContent = temp + '°C';
    document.getElementById('feelsLike').textContent = feelsLike + '°';
    document.getElementById('feelsLikeMetric').textContent = feelsLike + '°';
    document.getElementById('weatherType').textContent = condition;
    document.getElementById('locationName').textContent = currentLocation.name;

    // Update weather description
    const description = generateWeatherDescription(temp, condition, currentWeatherData.wind_speed_10m);
    document.getElementById('weatherDescription').textContent = description;

    // Update metrics
    document.getElementById('windSpeed').textContent = Math.round(currentWeatherData.wind_speed_10m) + ' km/h';
    document.getElementById('humidity').textContent = currentWeatherData.relative_humidity_2m + '%';
    document.getElementById('visibility').textContent = (currentWeatherData.visibility / 1000).toFixed(1) + ' km';
    document.getElementById('pressure').textContent = Math.round(currentWeatherData.pressure_msl) + ' mb';
    document.getElementById('uvIndex').textContent = Math.round(currentWeatherData.uv_index);

    // Update weather icon
    document.getElementById('weatherIcon').textContent = icon;
    document.getElementById('weatherIcon').style.fontSize = '64px';
    document.getElementById('weatherIcon').style.lineHeight = '1';
    document.getElementById('weatherIcon').style.display = 'flex';
    document.getElementById('weatherIcon').style.alignItems = 'center';
    document.getElementById('weatherIcon').style.justifyContent = 'center';

    // Update current time
    updateCurrentTime();
}

// Generate weather description based on conditions
function generateWeatherDescription(temp, condition, windSpeed) {
    let desc = `Current conditions: ${condition}. `;
    
    if (temp > 30) {
        desc += 'It\'s quite hot today. ';
    } else if (temp < 10) {
        desc += 'It\'s cold today. ';
    }

    if (windSpeed > 10) {
        desc += 'Windy conditions.';
    } else if (windSpeed < 2) {
        desc += 'Calm weather.';
    } else {
        desc += 'Light winds.';
    }

    return desc;
}

// Update forecast display
function updateForecastDisplay() {
    if (!currentForecastData) return;

    const forecastContainer = document.getElementById('dailyForecast');
    forecastContainer.innerHTML = '';

    // Display 5-day forecast
    for (let i = 0; i < 5; i++) {
        const date = new Date(currentForecastData.time[i]);
        const dayName = getDayName(date, i);
        const high = Math.round(currentForecastData.temperature_2m_max[i]);
        const low = Math.round(currentForecastData.temperature_2m_min[i]);
        const weatherCode = currentForecastData.weather_code[i];
        const icon = weatherIcons[weatherCode] || '🌤️';

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <span class="day-label">${dayName}</span>
            <span style="font-size: 40px; line-height: 1;">${icon}</span>
            <div class="temp-range">
                <span class="high-temp">${high}°</span>
                <span class="low-temp">${low}°</span>
            </div>
        `;

        card.addEventListener('click', function() {
            const condition = weatherConditions[weatherCode] || 'Unknown';
            showNotification(`${dayName}: ${high}°/${low}° - ${condition}`);
        });

        forecastContainer.appendChild(card);
    }

    // Update overview
    updateOverviewText();
}

// Get day name
function getDayName(date, index) {
    if (index === 0) return 'Today';
    if (index === 1) return 'Tomorrow';
    
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[date.getDay()];
}

// Update overview text
function updateOverviewText() {
    if (!currentWeatherData || !currentForecastData) return;

    const condition = weatherConditions[currentWeatherData.weather_code] || 'Unknown conditions';
    const temp = Math.round(currentWeatherData.temperature_2m);
    const high = Math.round(currentForecastData.temperature_2m_max[0]);
    const wind = Math.round(currentWeatherData.wind_speed_10m);
    const humidity = currentWeatherData.relative_humidity_2m;

    let overview = `${condition} with a high of ${high}°C. `;
    overview += `Current temperature is ${temp}°C with ${humidity}% humidity. `;
    overview += wind > 10 ? `Windy conditions with speeds around ${wind} km/h.` : `Light winds around ${wind} km/h.`;

    document.getElementById('overviewText').textContent = overview;
}

// Update current time display
function updateCurrentTime() {
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
        timeElement.textContent = `${hours}:${minutes} ${ampm}`;
    }
}

// Update time every minute
setInterval(updateCurrentTime, 60000);

// Show/hide spinner
function showSpinner(show) {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        if (show) {
            spinner.classList.remove('hidden');
        } else {
            spinner.classList.add('hidden');
        }
    }
}

// Simple notification
function showNotification(message) {
    alert(message);
}

// Add location info styling to header
const style = document.createElement('style');
style.textContent = `
    .location-info {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
    
    .location-name {
        color: var(--text-gray);
        font-size: 14px;
        font-weight: 500;
    }
`;
document.head.appendChild(style);

console.log('🌤️ Weather App Ready - Search for any city!');
