// ============================
// COMPOSANT : FILTRES PAR CATÉGORIE
// ============================

import { displayWorks } from "./gallery.js";

/**
 * Crée un bouton de filtre
 * @param {string} label - Texte du bouton
 * @param {string[]} extraClasses - Classes CSS supplémentaires
 * @param {string|null} categoryId - ID de catégorie (null pour "Tous")
 * @returns {HTMLButtonElement}
 */
function createFilterButton(label, extraClasses = [], categoryId = null) {
  const button = document.createElement("button");
  button.innerText = label;
  button.classList.add("filter-btn", ...extraClasses);
  if (categoryId !== null) button.dataset.categoryId = categoryId;
  return button;
}

/**
 * Affiche les boutons de filtre dans la section portfolio
 * @param {Array} categories - Liste des catégories
 * @param {string|null} token - Token de l'utilisateur connecté (cache les filtres si présent)
 */
export function displayFilters(categories, token) {
  const portfolioSection = document.getElementById("portfolio");

  // Supprime les anciens filtres s'ils existent déjà
  portfolioSection.querySelector(".filters")?.remove();

  const filtersContainer = document.createElement("div");
  filtersContainer.className = "filters";

  if (token) filtersContainer.style.display = "none";

  filtersContainer.appendChild(createFilterButton("Tous", ["active"]));

  categories.forEach((category) => {
    filtersContainer.appendChild(
      createFilterButton(category.name, [], category.id)
    );
  });

  portfolioSection.insertBefore(
    filtersContainer,
    portfolioSection.querySelector(".gallery")
  );
}

/**
 * Attache les événements de filtrage sur les boutons de filtre
 * @param {Array} works - Liste complète des travaux
 */
export function addFilterEvents(works) {
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      if (button.innerText === "Tous") {
        displayWorks(works);
      } else {
        const categoryId = parseInt(button.dataset.categoryId);
        displayWorks(works.filter((work) => work.categoryId === categoryId));
      }
    });
  });
}
