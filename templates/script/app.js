// CampusConnect sans serveur : les comptes sont gardés dans le navigateur.
// Démo uniquement, les mots de passe ne sont pas protégés.

const users = JSON.parse(localStorage.getItem("users") || "{}");
const connected = sessionStorage.getItem("user");
const page = document.body.dataset.page;
const form = document.querySelector("form");

if (page === "account") {
  if (!connected) location.href = "login.html";
  document.getElementById("email").textContent = connected;
  const registrationsList = document.getElementById("registrations");
  const registrationsMessage = document.getElementById("registrations-message");
  try {
    const registrations = JSON.parse(localStorage.getItem("eventRegistrations") || "[]");
    if (!Array.isArray(registrations)) throw new Error("Invalid registrations");
    const mine = registrations
      .filter((registration) => registration.user === connected)
      .sort((a, b) => new Date(a.start) - new Date(b.start));

    if (mine.length === 0) {
      registrationsMessage.textContent = "Vous n'êtes inscrit à aucun événement.";
    } else {
      mine.forEach((registration) => {
        const item = document.createElement("li");
        const name = document.createElement("h4");
        const details = document.createElement("p");
        name.textContent = registration.eventName;
        details.textContent = registration.campus + " - " + new Date(registration.start).toLocaleString("fr-FR") + " - " + registration.place;
        item.append(name, details);
        registrationsList.append(item);
      });
    }
  } catch {
    registrationsMessage.textContent = "Impossible de charger vos inscriptions enregistrées.";
  }
  document.getElementById("logout").onclick = () => {
    sessionStorage.removeItem("user");
    location.href = "login.html";
  };
} else if (connected) {
  location.href = "account.html";
}

if (form) {
  form.onsubmit = (event) => {
    event.preventDefault();
    const email = form.email.value.trim().toLowerCase();
    const password = form.password.value;

    if (page === "register") {
      if (users[email]) return alert("Un compte existe déjà avec cette adresse.");
      users[email] = password;
      localStorage.setItem("users", JSON.stringify(users));
      alert("Compte créé, vous pouvez vous connecter.");
      location.href = "login.html";
    } else {
      if (users[email] !== password) return alert("E-mail ou mot de passe incorrect.");
      sessionStorage.setItem("user", email);
      location.href = "account.html";
    }
  };
}
