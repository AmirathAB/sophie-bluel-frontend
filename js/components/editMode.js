// ============================
// COMPOSANT : MODE ÉDITION
// ============================

/**
 * Active le mode édition :
 * - Affiche le bandeau d'administration
 * - Remplace le lien "login" par "logout"
 * - Affiche le bouton "Modifier"
 */
export function activerModeEdition() {
  const banner = document.getElementById("edit-banner");
  if (banner) banner.style.display = "block";

  const loginLink = document.getElementById("login-link");
  if (loginLink) {
    loginLink.textContent = "logout";
    loginLink.href = "#";
    loginLink.addEventListener("click", () => {
      localStorage.removeItem("token");
      window.location.reload();
    });
  }

  const editButton = document.getElementById("edit-button");
  if (editButton) editButton.style.display = "inline";
}
