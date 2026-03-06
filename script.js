const API_KEY = "a0ddbbc62d74269ae529600cd678ce1a";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherDisplay = document.getElementById("weather-display");

function showLoading(){

weatherDisplay.innerHTML = `
<div class="loading-container">
<div class="spinner"></div>
<p>Loading weather...</p>
</div>
`;

}

function showError(message){

weatherDisplay.innerHTML = `
<div class="error-message">
<h3>⚠️ Error</h3>
<p>${message}</p>
</div>
`;

}

function displayWeather(data){

const html = `
<div class="weather-card">

<h2>${data.name}</h2>

<p class="temp">${data.main.temp}°C</p>

<p>${data.weather[0].description}</p>

<p>Humidity: ${data.main.humidity}%</p>

<p>Wind: ${data.wind.speed} m/s</p>

</div>
`;

weatherDisplay.innerHTML = html;

cityInput.focus();

}

async function getWeather(city){

showLoading();

searchBtn.disabled = true;
searchBtn.textContent = "Searching...";

const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

try{

const response = await axios.get(url);

displayWeather(response.data);

}
catch(error){

if(error.response && error.response.status === 404){

showError("City not found. Please check spelling.");

}
else{

showError("Something went wrong. Try again later.");

}

}
finally{

searchBtn.disabled = false;
searchBtn.textContent = "Search";

}

}

function searchCity(){

const city = cityInput.value.trim();

if(!city){

showError("Please enter a city name");

return;

}

if(city.length < 2){

showError("City name too short");

return;

}

getWeather(city);

cityInput.value = "";

}

searchBtn.addEventListener("click", searchCity);

cityInput.addEventListener("keypress", function(event){

if(event.key === "Enter"){

searchCity();

}

});

weatherDisplay.innerHTML = `
<p>Enter a city name to get weather 🌍</p>
`;