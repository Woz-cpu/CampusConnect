// Événements de démonstration : remplacez-les par les vrais.
// Format de la date de début : "AAAA-MM-JJThh:mm" (heure locale).
const CAMPUSES = ["Campus Nord", "Campus Sud"];

const EVENTS = [
  { campus: "Campus Nord", name: "Forum des associations", start: "2027-01-21T12:00", place: "Hall principal",
    organizer: "Bureau des étudiants", description: "Rencontrez les associations du campus et inscrivez-vous." },
  { campus: "Campus Nord", name: "Soirée jeux de société", start: "2026-12-15T18:30", place: "Foyer étudiant",
    organizer: "Club Ludique", description: "Jeux en libre accès, débutants bienvenus." },
  { campus: "Campus Nord", name: "Atelier CV", start: "2027-01-08T14:00", place: "Salle B204",
    organizer: "Service carrières", description: "Relecture de CV et conseils pour trouver un stage." },
  { campus: "Campus Nord", name: "Journée de rentrée", start: "2026-09-07T09:00", place: "Amphi A",
    organizer: "Administration", description: "Événement passé : il ne doit pas s'afficher." },
  { campus: "Campus Sud", name: "Conférence cybersécurité", start: "2026-12-17T17:00", place: "Amphi C",
    organizer: "Club Informatique", description: "Les bons réflexes pour protéger ses comptes." },
  { campus: "Campus Sud", name: "Tournoi de futsal", start: "2027-02-03T19:00", place: "Gymnase",
    organizer: "Association sportive", description: "Tournoi par équipes de cinq." },
];

// Même connexion que le reste du site (voir app.js, non modifié).
const connected = sessionStorage.getItem("user");
const campuses = JSON.parse(localStorage.getItem("campuses") || "{}");

function fillCampuses(select) {
  CAMPUSES.forEach((campus) => select.add(new Option(campus, campus)));
}

function addLine(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
}

function showEvents(campus) {
  const list = document.getElementById("events");
  const message = document.getElementById("events-message");
  const now = new Date();
  const upcoming = EVENTS
    .filter((e) => e.campus === campus && new Date(e.start) > now)
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  list.replaceChildren();
  if (!campus) message.textContent = "Choisissez votre campus pour voir les événements.";
  else if (!upcoming.length) message.textContent = "Aucun événement à venir sur ce campus.";
  else message.textContent = "";

  upcoming.forEach((e) => {
    const start = new Date(e.start);
    const item = document.createElement("li");
    addLine(item, "h3", e.name);
    addLine(item, "p", "Date : " + start.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
    addLine(item, "p", "Heure : " + start.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }));
    addLine(item, "p", "Lieu : " + e.place);
    addLine(item, "p", "Organisateur : " + e.organizer);
    addLine(item, "p", e.description);
    list.append(item);
  });
}

if (!connected) {
  location.href = "login.html";
} else {
  const select = document.getElementById("campus");
  fillCampuses(select);
  // Le campus est demandé une seule fois, puis le menu disparaît.
  const display = () => {
    const campus = campuses[connected] || "";
    if (campus) {
      select.closest("p").hidden = true;
      document.querySelector("h2").textContent = "Événements à venir, " + campus;
    }
    showEvents(campus);
  };
  select.onchange = () => {
    campuses[connected] = select.value;
    localStorage.setItem("campuses", JSON.stringify(campuses));
    display();
  };
  display();
}
