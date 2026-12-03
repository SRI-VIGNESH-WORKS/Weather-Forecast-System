# Real-Time-Weather-Forecasting-System

## About the Project

The Real-Time Weather Forecasting System is a web-based platform that allows users to search for a city and retrieve its current weather information.

It integrates the OpenWeatherMap API to fetch real-time weather data and dynamically displays the current temperature, weather conditions, weather icon, and minimum and maximum temperatures.

The platform provides a simple and user-friendly interface for accessing weather information across different cities.

## Features

- **City-Based Search:** Search for weather information by entering a city name.
- **Real-Time Weather Data:** Retrieves current weather information using the OpenWeatherMap API.
- **Current Temperature:** Displays the current temperature in Celsius.
- **Weather Conditions:** Shows the current weather description and corresponding weather icon.
- **Temperature Details:** Displays the maximum and minimum temperatures.
- **Current Date:** Automatically displays the current date.
- **Keyboard Support:** Allows users to search by pressing the Enter key.
- **Input Validation:** Prompts users when the search field is empty.
- **Error Handling:** Handles invalid city names and API request errors.

## Technologies Used

- **HTML5:** Provides the structure and layout of the platform.
- **CSS3:** Handles styling, positioning, layout, and visual presentation.
- **JavaScript (ES6+):** Manages API requests, user interactions, and dynamic content updates.
- **OpenWeatherMap API:** Provides real-time weather information.
- **Font Awesome:** Provides the search icon.

## API Integration

This project uses the OpenWeatherMap Current Weather Data API to retrieve weather information based on the entered city name.

**API Endpoint:**

https://api.openweathermap.org/data/2.5/weather

The platform retrieves weather data in JSON format, including:

- City name
- Current temperature
- Weather description
- Weather icon
- Maximum temperature
- Minimum temperature

Temperature values are retrieved in Celsius using the API's metric units parameter.

## How It Works

1. The platform displays the current date when the webpage loads.
2. The user enters a city name in the search field.
3. The user clicks the search button or presses Enter.
4. JavaScript validates the input and sends an asynchronous request to the OpenWeatherMap API.
5. The API response is converted into JSON format.
6. The platform extracts the required weather information from the response.
7. The webpage is dynamically updated with the city's weather details.
8. Error handling displays an appropriate message if the request fails or the city is not found.

## Project Structure

```text
Real-Time-Weather-Forecasting-System/
│
├── index.html
├── style.css
└── app.js
```

## How to Run the Project

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project directory.
3. Open `index.html` in your web browser.
4. Enter a city name in the search bar.
5. Click the search icon or press Enter to view the weather information.

**Note:** An active internet connection and a valid OpenWeatherMap API key are required to retrieve weather data.

## Future Improvements

- Add a five-day weather forecast.
- Display additional weather details such as humidity, wind speed, and pressure.
- Improve the responsive design for different screen sizes.
- Replace alert messages with user-friendly error notifications.
- Add dynamic background changes based on weather conditions.
- Improve API key security by handling API requests through a backend service.
