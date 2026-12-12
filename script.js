
const HOUSE_MAPS_LINK = "https://maps.app.goo.gl/RJqEjQtMvjrRzxb39";


const ROUTES = [
  { title: "From the railway station", note: "Add the station name and any useful local landmark.", origin: "Railway Station Lakhimpur" },
  { title: "From the bus stand", note: "Add the bus stand name and the easiest approach road.", origin: "UPSRTC Bus Station" },
  { title: "From the main city", note: "Add the city or chowk visitors are likely to recognise.", origin: "Lakhimpur" }
];


const FAMILY_PHONE = "";

const directionsUrl = (origin) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(HOUSE_MAPS_LINK)}&travelmode=driving`;

["heroMap", "locationMap", "bigMap"].forEach(id => {
  const link = document.getElementById(id);
  link.href = HOUSE_MAPS_LINK;
});

const grid = document.getElementById("routeGrid");
ROUTES.forEach((route, index) => {
  const card = document.createElement("article");
  card.className = "route-card";
  card.innerHTML = `
    <span class="route-number">ROUTE 0${index + 1}</span>
    <h3>${route.title}</h3>
    <p>${route.note}</p>
    <a href="${directionsUrl(route.origin)}" target="_blank" rel="noopener">VIEW DIRECTIONS <span>↗</span></a>
  `;
  grid.appendChild(card);
});

const contact = document.getElementById("contactBtn");
if (FAMILY_PHONE.trim()) {
  contact.href = `tel:${FAMILY_PHONE.replace(/[^+\\d]/g, "")}`;
} else {
  contact.hidden = true;
}
