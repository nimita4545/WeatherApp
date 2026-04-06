const apiKey = 'your_api_key_here'; // Replace with your OpenWeatherMap API key

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    if (!city) return;
    
    try {
        // Current weather
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        
        if (!response.ok) throw new Error('City not found');
        
        const data = await response.json();
        displayWeather(data);
        
        // Forecast
        const forecastResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
        );
        const forecastData = await forecastResponse.json();
        displayForecast(forecastData);
        
    } catch (error) {
        alert('City not found. Please try again.');
    }
}

function displayWeather(data) {
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('country').textContent = data.sys.country;
    document.getElementById('temp').textContent = Math.round(data.main.temp);
    document.getElementById('weatherDesc').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('wind').textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
    
    // Set weather icon
    const icon = getWeatherIcon(data.weather[0].main);
    document.getElementById('weatherIcon').textContent = icon;
}

function displayForecast(data) {
    const forecastElement = document.getElementById('forecast');
    forecastElement.innerHTML = '';
    
    // Get forecast for next 5 days (every 24 hours)
    for (let i = 0; i < 40; i += 8) {
        const forecast = data.list[i];
        const date = new Date(forecast.dt * 1000);
        const day = date.toLocaleDateString('en-US', { weekday: 'short' });
        const temp = Math.round(forecast.main.temp);
        
        const forecastDay = document.createElement('div');
        forecastDay.className = 'forecast-day';
        forecastDay.innerHTML = `
            <div class="day">${day}</div>
            <div class="icon">${getWeatherIcon(forecast.weather[0].main)}</div>
            <div class="temp">${temp}°</div>
        `;
        
        forecastElement.appendChild(forecastDay);
    }
}

function getWeatherIcon(condition) {
    switch(condition.toLowerCase()) {
        case 'clear': return '☀️';
        case 'clouds': return '☁️';
        case 'rain': return '🌧️';
        case 'snow': return '❄️';
        case 'thunderstorm': return '⛈️';
        case 'drizzle': return '🌦️';
        case 'mist':
        case 'fog': return '🌫️';
        default: return '🌤️';
    }
}

// Load default city on startup
window.onload = function() {
    document.getElementById('cityInput').value = 'London';
    getWeather();
};

// Enter key support
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});