// Get all the elements from the HTML
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const errorMessage = document.getElementById('error-message');

const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weather-description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');

// Your WeatherAPI.com key (get from https://www.weatherapi.com/)
const apiKey = '0ea9b5d456a243bda7761833250211'; // Replace this!

async function getWeatherData(city) {
    // WeatherAPI.com endpoint - note it's http (not https) for free tier
    const apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;
    
    console.log("Fetching from WeatherAPI.com:", apiUrl);

    try {
        const response = await fetch(apiUrl);
        console.log("Response status:", response.status);

        if (!response.ok) {
            if (response.status === 400) {
                throw new Error('City not found. Please check the spelling.');
            }
            if (response.status === 401) {
                throw new Error('Invalid API key. Please check your WeatherAPI.com key.');
            }
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        console.log("WeatherAPI.com data received:", data);
        showWeatherData(data);
        
    } catch (error) {
        console.error("Error:", error.message);
        showError(error.message);
    }
}

function showWeatherData(data) {
    errorMessage.style.display = 'none';
    weatherCard.style.display = 'block';

    // WeatherAPI.com data structure is different from OpenWeatherMap
    cityName.textContent = `${data.location.name}, ${data.location.country}`;
    temperature.textContent = `${Math.round(data.current.temp_c)}°C`;
    weatherDescription.textContent = data.current.condition.text;
    humidity.textContent = data.current.humidity;
    windSpeed.textContent = data.current.wind_kph;
}

function showError(message) {
    weatherCard.style.display = 'none';
    errorMessage.style.display = 'block';
    errorMessage.textContent = message;
}

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    } else {
        showError('Please enter a city name');
    }
});

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        }
    }
});

console.log("Weather app with WeatherAPI.com initialized");