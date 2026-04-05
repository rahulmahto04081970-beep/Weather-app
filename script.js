const apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q="
const apikey = "dc3fc2008d77d9135bd4588fc0f9b9fc"


const input = document.querySelector(".search input");
const btn = document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")


async function checkWeather(city){
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    let data = await response.json();
    console.log(data)
    if(!response.ok){
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
    }
    else{
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "  km/h";

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "clouds.png"
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "Rain.png"
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "clear.png"
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "drizzle.png"
    }
    else if(data.weather[0].main == "Smoke"){
        weatherIcon.src = "mist.png"
    }
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
    
    

}
}
btn.addEventListener("click", ()=>{
    checkWeather(input.value);
})
