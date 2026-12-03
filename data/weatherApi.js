import {cities} from "./citiesInfo.js";
import axios from "axios";
import {errorHandler} from "./api.js";

const date = new Date();
const hours = date.getHours().toString().padStart(2, '0');
const minutes = date.getMinutes().toString().padStart(2, '0');
const cityInput = document.getElementById("cityInput")
const citySuggestions = document.getElementById("citySuggestions");
const showWeather = document.getElementById("showWeather")
const weatherTime = document.getElementById("weatherTime")
const weatherCity = document.getElementById("weatherCity")
const temperatureValue = document.getElementById("temperatureValue")
const windValue = document.getElementById("windValue")
const rainfallValue = document.getElementById("rainfallValue")
const rainRiskValue = document.getElementById("rainRiskValue")
const maintenanceAdvice = document.getElementById("maintenanceAdvice")
weatherTime.textContent = `${hours}:${minutes}`;

async function getWeatherData() {
    const selectedCity = cities.find(city => city.name.toLowerCase() === cityInput.value.trim().toLowerCase())
    if (!selectedCity) {
        return false;
    }
    const params = new URLSearchParams()
    params.append("latitude", selectedCity.latitude)
    params.append("longitude", selectedCity.longitude)
    params.append("current", "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation")

    const WEATHER_API_URL = `https://api.open-meteo.com/v1/forecast?${params.toString()}`
    try {
        const weatherResponse = await axios.get(WEATHER_API_URL)
        const weatherState = weatherResponse.data
        weatherInfo(weatherState, selectedCity)
    } catch (e) {
        errorHandler(e)
    }
}

cityInput.addEventListener("input", () => {
    const searchValue = cityInput.value.trim().toLowerCase();
    citySuggestions.innerHTML = "";
    if (!searchValue) {
        citySuggestions.style.display = "none";
        return false;
    }
    const filteredCities = cities.filter(city => city.name.toLowerCase().includes(searchValue));
    if (filteredCities.length === 0) {
        const li = document.createElement("li");
        li.className = "list-group-item text-muted";
        li.textContent = "Aucune ville trouvée";
        citySuggestions.appendChild(li);
    } else {
        filteredCities.forEach(city => {
            const li = document.createElement("li");
            li.className = "list-group-item list-group-item-action";
            li.textContent = city.name;
            li.addEventListener("click", () => {
                cityInput.value = city.name;
                citySuggestions.style.display = "none";
            });
            citySuggestions.appendChild(li);
        });
    }
    citySuggestions.style.display = "block";
});

function weatherInfo(weatherData, selectedCity) {
    const current = weatherData.current
    const currentUnits = weatherData.current_units
    weatherCity.textContent = selectedCity.name
    temperatureValue.textContent = `${current.temperature_2m} ${currentUnits.temperature_2m}`
    windValue.textContent = `${current.wind_speed_10m} ${currentUnits.wind_speed_10m}`
    rainfallValue.textContent = `${current.precipitation} ${currentUnits.precipitation}`
    rainRiskValue.textContent = `${current.relative_humidity_2m} ${currentUnits.relative_humidity_2m}`

    const temperature = current.temperature_2m;
    const wind = current.wind_speed_10m;
    const precipitation = current.precipitation;
    const rainRisk = current.precipitation_probability;

    if (temperature >= 10 && temperature <= 25 && wind < 15 && precipitation === 0 && rainRisk < 20) {
        maintenanceAdvice.textContent = "Conditions favorables : arrosage habituel, de préférence le matin.";
    } else if (temperature > 30) {
        maintenanceAdvice.textContent = "Temps chaud : privilégier l'arrosage tôt le matin et éviter les travaux aux heures chaudes.";
    } else if (temperature < 5) {
        maintenanceAdvice.textContent = "Temps froid : limiter l'arrosage et protéger les plantes sensibles.";
    } else if (wind >= 25) {
        maintenanceAdvice.textContent = "Vent fort : éviter les interventions extérieures et protéger les plantes fragiles.";

    } else if (precipitation > 0 || rainRisk >= 60) {
        maintenanceAdvice.textContent = "Risque de pluie : réduire l'arrosage et profiter des précipitations naturelles.";
    } else {
        maintenanceAdvice.textContent = "Conditions modérées : entretien habituel et arrosage selon les besoins.";
    }
}

showWeather.addEventListener("click", getWeatherData)