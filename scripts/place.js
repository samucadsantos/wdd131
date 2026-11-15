// Static weather values (metric) — must match the weather section content
const temperature = 10; // °C
const windSpeed = 5; // km/h

// Wind chill in °C (metric formula)
function calculateWindChill(temp, speed) {
    return 13.12 + 0.6215 * temp - 11.37 * speed ** 0.16 + 0.3965 * temp * speed ** 0.16;
}

const windChillElement = document.getElementById('windchill');

if (windChillElement) {
    // Wind chill only applies at or below 10 °C with wind above 4.8 km/h
    windChillElement.textContent = (temperature <= 10 && windSpeed > 4.8)
        ? `${calculateWindChill(temperature, windSpeed).toFixed(1)} °C`
        : 'N/A';
}
