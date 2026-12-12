
const HOUSE_LOCATION = "Gouri Shankar Sadan, Lakhimpur";


const ROUTES = [
  { title: "From the railway station", note: "Add the station name and any useful local landmark.", origin: "Railway Station Lakhimpur" },
  { title: "From the bus stand", note: "Add the bus stand name and the easiest approach road.", origin: "UPSRTC Bus Station" },
  { title: "From the main city", note: "Add the city or chowk visitors are likely to recognise.", origin: "Lakhimpur" }
];


const FAMILY_PHONE = "";

const directionsUrl = (origin) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(HOUSE_LOCATION)}&travelmode=driving`;

const locationSearchUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOUSE_LOCATION)}`;

["heroMap", "locationMap", "bigMap"].forEach(id => {
  const link = document.getElementById(id);
  link.href = locationSearchUrl;
});

const grid = document.getElementById("routeGrid");
ROUTES.forEach((route, index) => {
  const card = document.createElement("article");
  card.className = "route-card";
  card.innerHTML = `
    <span class="route-number">ROUTE 0${index + 1}</span>
    <h3>${route.title}</h3>
    <p>${route.note}</p>
    <a href="${directionsUrl(route.origin)}" target="_blank" rel="noopener">VIEW DIRECTIONS <span>&#8599;</span></a>
  `;
  grid.appendChild(card);
});

const contact = document.getElementById("contactBtn");
if (FAMILY_PHONE.trim()) {
  contact.href = `tel:${FAMILY_PHONE.replace(/[^+\\d]/g, "")}`;
} else {
  contact.hidden = true;
}
