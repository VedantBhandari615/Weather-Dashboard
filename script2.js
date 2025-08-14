const apiKey = '6eb55518c6c4fd127835a84f89a89555';

function getWeatherData()
{  
    const city = document.getElementById('input-box').value;
    const button = document.getElementById('weather-button');
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    button.innerText = 'Loading...';
    button.disabled = true;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => {
            if (!response.ok) {
                throw new Error('City not found');
            }
            return response.json();
        })
        .then(data => {
            const temperature = data.main.temp;
            const description = data.weather[0].description.toLowerCase();
            const humidity = data.main.humidity;
            const windSpeed = data.wind.speed;
            const travelAdvice = getTravelAdvice(description);
            document.getElementById('temperature').innerText = `Temperature: ${temperature}°C`;
            document.getElementById('description').innerText = `Conditions: ${description}`;
            document.getElementById('humidity').innerText = `Humidity: ${humidity}%`;
            document.getElementById('wind-speed').innerText = `Wind Speed: ${windSpeed} m/s`;
            document.getElementById('travel-advice').innerText = travelAdvice;
            button.innerText = 'Get Weather';
            button.disabled = false;
        })
        .catch(error => {
            if (error.message === 'City not found') {
                document.getElementById('temperature').innerText = '';
                document.getElementById('description').innerText = '';
                document.getElementById('humidity').innerText = '';
                document.getElementById('wind-speed').innerText = '';
                document.getElementById('travel-advice').innerText = 'City not found. Please try again.';
            } else {
                alert('An error occurred while fetching data. Please try again later.');
            }
            button.innerText = 'Get Weather';
            button.disabled = false;
        });
}

document.getElementById('weather-button').addEventListener('click', getWeatherData);

function getTravelAdvice(description) {
    if (description.includes('clear') || description.includes('sunny')) {
        return 'The weather is clear. It is safe to travel!';
    } else if (description.includes('thunderstorm') || description.includes('snow') || description.includes('hail')) {
        return 'The weather is dangerous. It is not safe to travel right now.';
    } else if (description.includes('broken clouds') || description.includes('cloudy') || description.includes('rain') || description.includes('mist') || description.includes('few clouds') || description.includes('overcast') || description.includes('smoke')) {
        return 'The weather is moderate. Be cautious if you are travelling!';
    } else {
        return 'Check the weather conditions before you travel.';
    }
}
