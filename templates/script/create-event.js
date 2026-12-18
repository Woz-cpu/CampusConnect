// US8 (PE-12) : en tant qu'organisateur, je veux créer des événements
// afin de pouvoir les ajouter au catalogue.
// Les événements créés sont gardés dans le navigateur (localStorage "createdEvents"),
// puis ajoutés au catalogue par events.js.

// Même liste que dans events.js.
const CAMPUSES = ["Campus Nord", "Campus Sud"];

const connected = sessionStorage.getItem("user");
if (!connected) location.href = "login.html";

const form = document.getElementById("create-event");
const message = document.getElementById("create-message");
CAMPUSES.forEach((campus) => form.campus.add(new Option(campus, campus)));

form.onsubmit = (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const date = form.date.value;
  const time = form.time.value;
  const place = form.place.value.trim();
  const campus = form.campus.value;

  // Critère 2 : nom, date, heure et lieu obligatoires (et le campus, pour le classer).
  const missing = [];
  if (!name) missing.push("le nom");
  if (!date) missing.push("la date");
  if (!time) missing.push("l'heure");
  if (!place) missing.push("le lieu");
  if (!campus) missing.push("le campus");
  if (missing.length) {
    message.textContent = "Événement non créé. Renseignez " + missing.join(", ") + ".";
    message.className = "error";
    return;
  }

  // Le catalogue n'affiche que les événements à venir.
  const start = date + "T" + time;
  if (new Date(start) <= new Date()) {
    message.textContent = "Événement non créé. La date et l'heure doivent être dans le futur.";
    message.className = "error";
    return;
  }

  // Critère 3 : l'événement est enregistré dans l'application.
  const created = JSON.parse(localStorage.getItem("createdEvents") || "[]");
  created.push({
    id: "cree-" + Date.now(),
    campus,
    name,
    start,
    place,
    organizer: form.organizer.value.trim() || connected,
    description: form.description.value.trim(),
    createdBy: connected,
  });
  localStorage.setItem("createdEvents", JSON.stringify(created));

  message.textContent = "Événement « " + name + " » créé. Il est maintenant visible dans le catalogue.";
  message.className = "success";
  form.reset();
};

// Déconnexion
document.getElementById("logout").onclick = () => {
  sessionStorage.removeItem("user");
  location.href = "login.html";
};
