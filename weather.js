// weather from Open-Meteo (no API key needed)

const weatherform = document.getElementById("weather-form");
const cityselect = document.getElementById("city-select");
const cityinput = document.getElementById("city-input");

const weathercity = document.getElementById("weather-city");
const weatherloader = document.getElementById("weather-loader");
const weathererror = document.getElementById("weather-error");
const weatherdata = document.getElementById("weather-data");
const weathertemp = document.getElementById("weather-temp");
const weatherwind = document.getElementById("weather-wind");
const weatherrain = document.getElementById("weather-rain");
const weathertiptext = document.getElementById("weather-tip-text");


// show the weather for one city
async function getWeather(city) {
    weatherloader.classList.remove("hidden");
    weathererror.classList.add("hidden");
    weatherdata.classList.add("hidden");

    try {
        // 1. find the city (latitude and longitude)
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            weatherloader.classList.add("hidden");
            weathererror.classList.remove("hidden");
            return;
        }

        const place = geoData.results[0];

        // 2. get the weather for these coordinates
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);
        const result = await weatherResponse.json();
        const current = result.current;

        // 3. show the numbers
        weathercity.textContent = place.name;
        weathertemp.textContent = Math.round(current.temperature_2m) + "°C";
        weatherwind.textContent = Math.round(current.wind_speed_10m) + " km/h";
        weatherrain.textContent = current.precipitation + " mm";

        // 4. give a small advice
        if (current.precipitation > 0) {
            weathertiptext.textContent = "rain expected, no need to water.";
        } else if (current.temperature_2m >= 30) {
            weathertiptext.textContent = "high heat, water early in the morning.";
        } else if (current.temperature_2m <= 5) {
            weathertiptext.textContent = "risk of frost, protect the plants.";
        } else {
            weathertiptext.textContent = "dry weather, water in the morning.";
        }

        weatherloader.classList.add("hidden");
        weathererror.classList.add("hidden");
        weatherdata.classList.remove("hidden");

    } catch (error) {
        console.error("Could not load the weather:", error);

        weatherloader.classList.add("hidden");
        weathererror.classList.remove("hidden");
        weatherdata.classList.add("hidden");
    }
}


// start the weather form
export function Weather() {
    weatherform.addEventListener("submit", (event) => {
        event.preventDefault();

        let city = cityinput.value.trim();

        // nothing typed = use the selected city
        if (city === "") {
            city = cityselect.value;
        }

        getWeather(city);
    });

    // first load
    getWeather(cityselect.value);
}
