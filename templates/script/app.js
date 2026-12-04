// CampusConnect sans serveur : les comptes sont gardés dans le navigateur.
// Démo uniquement, les mots de passe ne sont pas protégés.

const users = JSON.parse(localStorage.getItem("users") || "{}");
const connected = sessionStorage.getItem("user");
const page = document.body.dataset.page;
const form = document.querySelector("form");

if (page === "account") {
  if (!connected) location.href = "login.html";
  document.getElementById("email").textContent = connected;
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
