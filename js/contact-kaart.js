const kaart = L.map("kaart").setView([51.221, 4.465], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const mijnIcon = L.icon({
    iconUrl: "assets/images/favicon.ico",
    iconSize: [32, 32],
    iconAnchor: [16, 16]
});

L.marker([51.221, 4.465], {
    icon: mijnIcon,
    alt: "Deurne, Antwerpen",
    title: "Deurne, Antwerpen"
})
    .addTo(kaart)
    .bindPopup("Deurne, Antwerpen");