const apiKey = "f03e3d669f827608daee5b5855953973";

const loader = document.getElementById("loader");
const weatherCard = document.getElementById("weatherCard");
const forecastDiv = document.getElementById("forecast");

function getWeather() {
    const city = document.getElementById("cityInput").value;
    fetchWeatherByCity(city);
}

function getLocationWeather() {
    navigator.geolocation.getCurrentPosition(position => {
        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
    });
}

function fetchWeatherByCity(city) {
    loader.style.display = "block";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(res => res.json())
        .then(data => {
            displayCurrentWeather(data);
            fetchForecast(data.coord.lat, data.coord.lon);
        });
}

function fetchWeatherByCoords(lat, lon) {
    loader.style.display = "block";
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
        .then(res => res.json())
        .then(data => {
            displayCurrentWeather(data);
            fetchForecast(lat, lon);
        });
}

function displayCurrentWeather(data) {
    loader.style.display = "none";
    weatherCard.style.display = "block";

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = `${data.main.temp}°C`;
    document.getElementById("condition").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText = `Wind: ${data.wind.speed} m/s`;
    document.getElementById("feels").innerText = `Feels: ${data.main.feels_like}°C`;

    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}
function fetchWeatherByCity(city) {
    loader.style.display = "block";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(res => res.json())
        .then(data => {

            if (data.cod != 200) {
                loader.style.display = "none";
                alert(data.message);
                return;
            }

            displayCurrentWeather(data);
            fetchForecast(data.coord.lat, data.coord.lon);
        })
        .catch(error => {
            loader.style.display = "none";
            alert("Something went wrong!");
            console.log(error);
        });
}

function fetchForecast(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
        .then(res => res.json())
        .then(data => {
            forecastDiv.innerHTML = "";
            const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

            dailyData.slice(0,5).forEach(day => {
                const date = new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" });

                forecastDiv.innerHTML += `
                    <div class="forecast-day">
                        <p>${date}</p>
                        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
                        <p>${day.main.temp}°C</p>
                    </div>
                `;
            });
        });
}

document.getElementById("themeToggle").addEventListener("change", function() {
    document.body.classList.toggle("light");
});