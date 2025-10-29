let display = document.getElementById('main');

async function fetchData() {
    const API = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=karachi')
    const data = await API.json()
    // const weather = data.results[0]
    
    for (let i = 0; i < data.results.length; i++) {
        let weather = data.results[i]
        
        display.innerHTML += `
            <div id="box">
                <h4>Name: ${weather.name}</h4>
                <p>Latitude: ${weather.latitude} <br></p>
                <p>Longitude: ${weather.longitude} <br></p>
                <p>Country_code: ${weather.country_code} <br></p>
                <p>Timezone: ${weather.timezone} <br></p>
                <p>Country: ${weather.country} <br></p>
                <p>Province: ${weather.admin1} <br></p>
            </div>`
        
    }
}