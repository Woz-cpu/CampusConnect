// Événements de démonstration : remplacez-les par les vrais.
// Format de la date de début : "AAAA-MM-JJThh:mm" (heure locale).
const CAMPUSES = ["Campus Nord", "Campus Sud"];

const EVENTS = [
  { id: "nord-forum-associations", campus: "Campus Nord", name: "Forum des associations", start: "2027-01-21T12:00", place: "Hall principal",
    organizer: "Bureau des étudiants", description: "Rencontrez les associations du campus et inscrivez-vous." },
  { id: "nord-soiree-jeux", campus: "Campus Nord", name: "Soirée jeux de société", start: "2026-12-15T18:30", place: "Foyer étudiant",
    organizer: "Club Ludique", description: "Jeux en libre accès, débutants bienvenus." },
  { id: "nord-atelier-cv", campus: "Campus Nord", name: "Atelier CV", start: "2027-01-08T14:00", place: "Salle B204",
    organizer: "Service carrières", description: "Relecture de CV et conseils pour trouver un stage." },
  { id: "nord-journee-rentree", campus: "Campus Nord", name: "Journée de rentrée", start: "2026-09-07T09:00", place: "Amphi A",
    organizer: "Administration", description: "Événement passé : il ne doit pas s'afficher." },
  { id: "sud-conference-cybersecurite", campus: "Campus Sud", name: "Conférence cybersécurité", start: "2026-12-17T17:00", place: "Amphi C",
    organizer: "Club Informatique", description: "Les bons réflexes pour protéger ses comptes." },
  { id: "sud-tournoi-futsal", campus: "Campus Sud", name: "Tournoi de futsal", start: "2027-02-03T19:00", place: "Gymnase",
    organizer: "Association sportive", description: "Tournoi par équipes de cinq." },
];

// US8 (PE-12) : on ajoute au catalogue les événements créés par les organisateurs.
try {
  const createdEvents = JSON.parse(localStorage.getItem("createdEvents") || "[]");
  if (Array.isArray(createdEvents)) EVENTS.push(...createdEvents);
} catch {
  // Stockage illisible : on garde seulement les événements de démonstration.
}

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

// Affiche les événements à venir du campus choisi.
function showEvents(campus) {
  const list = document.getElementById("events");
  const message = document.getElementById("events-message");
  const registrationMessage = document.getElementById("registration-message");
  // Affiche un message d'inscription (vert = succès, rouge = erreur).
  const setMsg = (text) => {
    registrationMessage.textContent = text;
    registrationMessage.className = !text ? "" : /bien été prise|déjà|plus inscrit/.test(text) ? "success" : "error";
  };
  let registrationLoadError = false;
  let registrations = [];
  try {
    const savedRegistrations = JSON.parse(localStorage.getItem("eventRegistrations") || "[]");
    if (!Array.isArray(savedRegistrations)) throw new Error("Invalid registrations");
    registrations = savedRegistrations;
  } catch {
    registrationLoadError = true;
    setMsg("Impossible de charger les inscriptions enregistrées.");
  }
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
    if (e.description) addLine(item, "p", e.description);

    // Une inscription est liée à la fois à l'étudiant et à l'événement.
    const isRegistered = () => registrations.some((registration) =>
      registration.user === connected && registration.eventId === e.id
    );
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = isRegistered() ? "Se désinscrire" : "S'inscrire";
    button.disabled = registrationLoadError;
    button.onclick = () => {
      if (registrationLoadError) return;
      setMsg("");
      if (isRegistered()) {
        if (!window.confirm("Confirmer votre désinscription de « " + e.name + " » ?")) return;

        // Relit le stockage pour vérifier l'inscription avant de la retirer.
        try {
          const latestRegistrations = JSON.parse(localStorage.getItem("eventRegistrations") || "[]");
          if (!Array.isArray(latestRegistrations)) throw new Error("Invalid registrations");
          const registrationExists = latestRegistrations.some((registration) =>
            registration.user === connected && registration.eventId === e.id
          );
          if (!registrationExists) {
            registrations = latestRegistrations;
            button.textContent = isRegistered() ? "Se désinscrire" : "S'inscrire";
            setMsg("Vous n'êtes plus inscrit à cet événement.");
            return;
          }

          const updatedRegistrations = latestRegistrations.filter((registration) =>
            registration.user !== connected || registration.eventId !== e.id
          );
          localStorage.setItem("eventRegistrations", JSON.stringify(updatedRegistrations));
          registrations = updatedRegistrations;
          button.textContent = "S'inscrire";
          setMsg("Votre désinscription de « " + e.name + " » a bien été prise en compte.");
        } catch {
          setMsg("La désinscription n'a pas pu être enregistrée. Vérifiez le stockage du navigateur et réessayez.");
        }
        return;
      }
      if (!window.confirm("Confirmer votre inscription à « " + e.name + " » ?")) return;

      try {
        const latestRegistrations = JSON.parse(localStorage.getItem("eventRegistrations") || "[]");
        if (!Array.isArray(latestRegistrations)) throw new Error("Invalid registrations");
        if (latestRegistrations.some((registration) =>
          registration.user === connected && registration.eventId === e.id
        )) {
          registrations = latestRegistrations;
          button.textContent = "Se désinscrire";
          setMsg("Vous êtes déjà inscrit à cet événement.");
          return;
        }

        const updatedRegistrations = [...latestRegistrations, {
          user: connected,
          eventId: e.id,
          eventName: e.name,
          campus: e.campus,
          start: e.start,
          place: e.place,
        }];
        localStorage.setItem("eventRegistrations", JSON.stringify(updatedRegistrations));
        registrations = updatedRegistrations;
        button.textContent = "Se désinscrire";
        setMsg("Votre inscription à « " + e.name + " » a bien été prise en compte.");
      } catch {
        setMsg("L'inscription n'a pas pu être enregistrée. Vérifiez le stockage du navigateur et réessayez.");
      }
    };
    item.append(button);
    list.append(item);
  });
}

if (!connected) {
  location.href = "login.html";
} else {
  const select = document.getElementById("campus");
  fillCampuses(select);
  // Restaure le campus mémorisé pour cet étudiant.
  const display = () => {
    const campus = select.value;
    document.querySelector("h2").textContent = campus
      ? "Événements à venir, " + campus
      : "Événements à venir";
    showEvents(campus);
  };
  if (CAMPUSES.includes(campuses[connected])) select.value = campuses[connected];
  select.onchange = () => {
    campuses[connected] = select.value;
    localStorage.setItem("campuses", JSON.stringify(campuses));
    display();
  };
  display();
}

// Déconnexion
document.getElementById("logout").onclick = () => {
  sessionStorage.removeItem("user");
  location.href = "login.html";
};
