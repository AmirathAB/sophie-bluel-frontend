// ============================
// UTILITAIRE : VALIDATION DU FORMULAIRE
// ============================

/**
 * Vérifie que l'image et le titre sont bien renseignés avant envoi.
 * Affiche un message d'erreur dans #error-message si invalide.
 * @param {string} title
 * @param {string} category
 * @param {File|null} image
 * @returns {boolean}
 */
export function validateForm(title, category, image) {
  const error = document.getElementById("error-message");
  error.style.display = "none";

  if (!image) {
    error.textContent = "Veuillez ajouter une image";
    error.style.display = "block";
    return false;
  }

  if (!title.trim()) {
    error.textContent = "Veuillez entrer un titre";
    error.style.display = "block";
    return false;
  }

  return true;
}
