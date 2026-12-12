
const HOUSE_LOCATION = "Gouri Shankar Sadan, Lakhimpur";


const ROUTES = [
  { title: "From Lakhimpur railway station", note: "Get driving directions from Lakhimpur railway station to Gouri Shankar Sadan.", origin: "Lakhimpur Railway Station, Uttar Pradesh" },
  { title: "From Lakhimpur bus stand", note: "Get driving directions from the UPSRTC bus station to Gouri Shankar Sadan.", origin: "UPSRTC Bus Station, Lakhimpur" },
  { title: "From central Lakhimpur", note: "Get driving directions from central Lakhimpur to Gouri Shankar Sadan.", origin: "Lakhimpur, Uttar Pradesh" }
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
