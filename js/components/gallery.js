// ============================
// COMPOSANT : GALERIE PRINCIPALE
// ============================

/**
 * Crée un élément <figure> pour un travail donné
 * @param {Object} work
 * @returns {HTMLElement}
 */
function createWorkFigure(work) {
  const figure = document.createElement("figure");
  figure.dataset.id = work.id;

  const img = document.createElement("img");
  img.src = work.imageUrl;
  img.alt = work.title;

  const figcaption = document.createElement("figcaption");
  figcaption.innerText = work.title;

  figure.appendChild(img);
  figure.appendChild(figcaption);

  return figure;
}

/**
 * Affiche tous les travaux dans la galerie principale (remplace le contenu existant)
 * @param {Array} works
 */
export function displayWorks(works) {
  const gallery = document.querySelector(".gallery");
  gallery.innerHTML = "";
  works.forEach((work) => gallery.appendChild(createWorkFigure(work)));
}

/**
 * Ajoute un seul travail dans la galerie principale sans la vider
 * @param {Object} work
 */
export function addWorkToGallery(work) {
  const gallery = document.querySelector(".gallery");
  gallery.appendChild(createWorkFigure(work));
}

/**
 * Supprime un travail de la galerie principale par son ID
 * @param {number} id
 */
export function removeWorkFromGallery(id) {
  document.querySelectorAll(".gallery figure").forEach((el) => {
    if (el.dataset.id == id) el.remove();
  });
}
