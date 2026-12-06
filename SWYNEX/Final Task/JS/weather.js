const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    if(city === ""){
        weatherResult.innerHTML =
            "<p>Please enter a city name.</p>";
        return;
    }

    try {

        weatherResult.innerHTML =
            "<p>Loading...</p>";

        // Get coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if(!geoData.results){
            throw new Error("City not found");
        }

        const latitude =
            geoData.results[0].latitude;

        const longitude =
            geoData.results[0].longitude;

        // Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        const weatherData =
            await weatherResponse.json();

        displayWeather(
            geoData.results[0].name,
            weatherData.current_weather
        );

    } catch(error){

        weatherResult.innerHTML = `
            <p>${error.message}</p>
        `;
    }
}

function displayWeather(city, weather){

    weatherResult.innerHTML = `

        <div class="weather-card">

            <h2>${city}</h2>

            <h3>
                ${weather.temperature}°C
            </h3>

            <p>
                Wind Speed:
                ${weather.windspeed} km/h
            </p>

            <p>
                Weather Code:
                ${weather.weathercode}
            </p>

        </div>

    `;
}