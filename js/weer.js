const melding = document.getElementById("weer-status");
const lijst = document.getElementById("weer-resultaat");
const sjabloon = document.getElementById("weer-sjabloon");
fetch("https://api.open-meteo.com/v1/forecast?latitude=51.221&longitude=4.465&current=temperature_2m,wind_speed_10m")
.then(response => {
    if (response.ok) {
        return response.json();
    } else {
        return Promise.reject(response.status);
    }
})
.then(data => {
    if (!data.current) {
        melding.textContent = "Er zijn geen weergegevens beschikbaar.";
        return;
    }

    melding.textContent = "";

    const kaartje = sjabloon.content.cloneNode(true);

    kaartje.querySelector('[data-veld="temperatuur"]').textContent = data.current.temperature_2m + " °C";

    kaartje.querySelector('[data-veld="windsnelheid"]').textContent = data.current.wind_speed_10m + " km/h";

    lijst.append(kaartje);
})
.catch(fout => {
    melding.textContent = "De weergegevens konden niet worden geladen.";
    console.error(fout);
});