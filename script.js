const apiKey = "472ae8f9b3b84985921154051261406";

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    try{

        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
        );

        const data = await response.json();

        if(data.error){
            alert(data.error.message);
            return;
        }

        document.getElementById("location").innerHTML =
        `📍 ${data.location.name}, ${data.location.country}`;

        document.getElementById("temperature").innerHTML =
        `${data.current.temp_c}°C`;

        document.getElementById("condition").innerHTML =
        `☁️ ${data.current.condition.text}`;

        document.getElementById("humidity").innerHTML =
        `${data.current.humidity}%`;

        document.getElementById("wind").innerHTML =
        `${data.current.wind_kph} km/h`;

        document.getElementById("weatherIcon").src =
        "https:" + data.current.condition.icon;

        document.getElementById("weatherIcon").style.display =
        "block";

    }

    catch(error){

        console.log(error);
        alert("Unable to fetch weather data");

    }

}

document.getElementById("cityInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        getWeather();
    }

});