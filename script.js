async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const weatherDiv = document.getElementById("weather");

    if (city === "") {
        weatherDiv.innerHTML = "❌ Please enter a city name";
        return;
    }

    weatherDiv.innerHTML = "⏳ Loading...";

    try {
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            weatherDiv.innerHTML = "❌ City not found";
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherRes.json();

        weatherDiv.innerHTML = `
            <h3>📍 ${name}</h3>
            <p>🌡 Temperature: ${weatherData.current_weather.temperature}°C</p>
            <p>💨 Wind Speed: ${weatherData.current_weather.windspeed} km/h</p>
        `;
    } catch (error) {
        weatherDiv.innerHTML = "⚠️ Error fetching weather data";
    }
}
