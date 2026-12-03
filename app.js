
const date = document.getElementById('date');
const city = document.getElementById('city');
const temp = document.getElementById('temp');
const tempimg = document.getElementById('tempimg');
const description = document.getElementById('description');
const tempmax = document.getElementById('tempmax');
const tempmin = document.getElementById('tempmin');

const searchInput = document.getElementById('searchbarinput');

// Add today's date
const dateobj = new Date();

date.innerHTML = dateobj.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
});

// OpenWeatherMap API key
const API_KEY = "313287b0ab4145e9f7ebf5fba848ed38";

// Get weather
const getweather = async () => {

    try {

        const cityname = searchInput.value.trim();

        if (!cityname) {
            alert("Please enter a city name");
            return;
        }

        const weatherdatafetch = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityname)}&appid=${API_KEY}&units=metric`
        );

        const weatherdata = await weatherdatafetch.json();

        // Check API response
        if (!weatherdatafetch.ok) {
            throw new Error(weatherdata.message || "Unable to fetch weather");
        }

        console.log(weatherdata);

        // City name
        city.innerHTML = weatherdata.name;

        // Weather description
        description.innerHTML =
            weatherdata.weather[0].description;

        // Weather icon
        const icon = weatherdata.weather[0].icon;

        tempimg.innerHTML = `
            <img
                src="https://openweathermap.org/img/wn/${icon}@2x.png"
                alt="Weather icon"
            >
        `;

        // Current temperature
        temp.innerHTML = `
            <h2>${Math.round(weatherdata.main.temp)}°C</h2>
        `;

        // Maximum temperature
        tempmax.innerHTML =
            `${Math.round(weatherdata.main.temp_max)}°C`;

        // Minimum temperature
        tempmin.innerHTML =
            `${Math.round(weatherdata.main.temp_min)}°C`;

    }

    catch (error) {

        console.error("Weather Error:", error);

        alert(error.message || "Something went wrong!");

    }

};

// Search using Enter key
searchInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        getweather();
    }

});
