const api = "https://api.open-meteo.com/v1/forecast?latitude=1.12&longitude=104.03&hourly=temperature_2m,uv_index,wind_speed_10m&current=temperature_2m,wind_speed_10m,relative_humidity_2m,is_day&timezone=auto&start_date=2026-09-15&end_date=2026-09-22";
const celciusText = document.getElementById("CelciusOutput");
const cityText = document.getElementById("CityOutput");
const percentWindText = document.getElementById("PercentWind");
const percentHumadityText = document.getElementById("PercentHumadity");
const cloudImage = document.getElementById("cloudImage");

function getWeather() {
    fetch(api) 
        .then(resolve => {
            if(!resolve) {
                return new Promise(Error);
            };
            return resolve.json();
        })
        .then(data => {    
            if(data.current.is_day == 1)         {
                cloudImage.src = "Pictures/erasebg-transformed.png"
            } else if( data.current.is_day == 0) {
                cloudImage.src = "Pictures/cloudy-night.png"
            }
            celciusText.innerText = data.current.temperature_2m + data.hourly_units.temperature_2m
            cityText.innerText = data.timezone
            percentWindText.innerText = data.current.wind_speed_10m + " km/h"
            percentHumadityText.innerText = data.current.relative_humidity_2m + data.current_units.relative_humidity_2m
        })    
        .catch(error => console.log(error));
};

getWeather();

setInterval(getWeather,900000);