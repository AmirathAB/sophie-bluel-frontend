// ============================
// CONNEXION UTILISATEUR
// ============================

const API_BASE_URL = "http://localhost:5678/api";

const form = document.getElementById("login-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      window.location.href = "index.html";
    } else {
      afficherErreur("Email ou mot de passe incorrect");
    }
  } catch {
    afficherErreur("Erreur serveur");
  }
});

function afficherErreur(message) {
  const error = document.getElementById("error-message");
  error.textContent = message;
  error.style.color = "red";
}
