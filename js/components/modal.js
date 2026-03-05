// ============================
// COMPOSANT : MODALE
// ============================

import { getWorks, getCategories, deleteWorkById, createWork } from "../services/api.js";
import { addWorkToGallery, removeWorkFromGallery } from "./gallery.js";
import { validateForm } from "../utils/validation.js";

const TRASH_ICON_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
    <path d="M135.2 17.7C140.3 7.3 150.7 0 162 0h124c11.3 0 21.7 7.3 26.8 17.7L320 32h80c17.7 0 32 14.3 32 32s-14.3 32-32 32h-16l-26.5 372.3C348.7 495.7 336 512 320 512H128c-16 0-28.7-16.3-29.5-35.7L72 96H56c-17.7 0-32-14.3-32-32s14.3-32 32-32h80l19.2-14.3zM192 64v384c0 8.8 7.2 16 16 16s16-7.2 16-16V64h-32zm64 0v384c0 8.8 7.2 16 16 16s16-7.2 16-16V64h-32z"/>
  </svg>
`;

// ============================
// GALERIE DE LA MODALE
// ============================

/**
 * Crée un item de galerie pour la modale
 * @param {Object} work
 * @returns {HTMLElement}
 */
function createModalGalleryItem(work) {
  const div = document.createElement("div");
  div.classList.add("gallery-item");
  div.dataset.id = work.id;

  div.innerHTML = `
    <img src="${work.imageUrl}" alt="${work.title}">
    <button class="delete-btn">${TRASH_ICON_SVG}</button>
  `;

  div.querySelector(".delete-btn").addEventListener("click", () =>
    handleDeleteWork(work.id)
  );

  return div;
}

/**
 * Affiche tous les travaux dans la galerie de la modale
 * @param {Array} works
 */
export function displayWorksInModal(works) {
  const modalGalleryItems = document.querySelector(".modal-gallery-items");
  modalGalleryItems.innerHTML = "";
  works.forEach((work) => modalGalleryItems.appendChild(createModalGalleryItem(work)));
}

/**
 * Ajoute un seul travail dans la galerie de la modale
 * @param {Object} work
 */
export function addWorkToModal(work) {
  const modalGalleryItems = document.querySelector(".modal-gallery-items");
  modalGalleryItems.appendChild(createModalGalleryItem(work));
}

/**
 * Supprime un item de la galerie modale par son ID
 * @param {number} id
 */
function removeWorkFromModal(id) {
  document
    .querySelectorAll(".modal-gallery-items .gallery-item")
    .forEach((el) => {
      if (el.dataset.id == id) el.remove();
    });
}

// ============================
// SUPPRESSION D'UN TRAVAIL
// ============================

/**
 * Supprime un travail via l'API et le retire du DOM
 * @param {number} id
 */
async function handleDeleteWork(id) {
  const response = await deleteWorkById(id);

  if (response.ok) {
    removeWorkFromModal(id);
    removeWorkFromGallery(id);
  }
}

// ============================
// FORMULAIRE D'AJOUT
// ============================

/**
 * Remplit le <select> du formulaire avec les catégories de l'API
 */
async function loadCategoriesInForm() {
  const categories = await getCategories();
  const select = document.getElementById("work-category");
  select.innerHTML = "";

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = cat.name;
    select.appendChild(option);
  });
}

/**
 * Initialise la preview d'image dans le formulaire
 */
function initImagePreview() {
  const imageInput = document.getElementById("work-image");
  const preview = document.getElementById("preview-image");

  if (!imageInput) return;

  imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (file) {
      preview.src = URL.createObjectURL(file);
      preview.style.display = "block";
    }
  });
}

/**
 * Gère la soumission du formulaire d'ajout d'un projet
 */
function initAddWorkForm(modal) {
  const form = document.getElementById("add-work-form");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("work-title").value;
    const category = document.getElementById("work-category").value;
    const image = document.getElementById("work-image").files[0];

    if (!validateForm(title, category, image)) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("image", image);

    try {
      const newWork = await createWork(formData);

      addWorkToGallery(newWork);
      addWorkToModal(newWork);

      form.reset();
      document.getElementById("preview-image").style.display = "none";
      modal.style.display = "none";

      alert("Projet ajouté avec succès !");
    } catch (error) {
      const errorMsg = document.getElementById("error-message");
      errorMsg.textContent = error.message;
      errorMsg.style.display = "block";
    }
  });
}

// ============================
// NAVIGATION DANS LA MODALE
// ============================

/**
 * Initialise toute la logique de la modale (ouverture, fermeture, navigation)
 */
export function initModal() {
  const modal = document.getElementById("modal");
  const editButton = document.getElementById("edit-button");
  const closeModal = document.getElementById("close-modal");
  const addPhotoBtn = document.getElementById("add-photo-btn");
  const backBtn = document.getElementById("back-btn");
  const modalGallery = document.querySelector(".modal-gallery");
  const modalForm = document.querySelector(".modal-form");

  // Ouvrir la modale
  if (editButton) {
    editButton.addEventListener("click", async () => {
      modal.style.display = "flex";
      modalGallery.style.display = "block";
      modalForm.style.display = "none";

      const works = await getWorks();
      displayWorksInModal(works);
      await loadCategoriesInForm();
    });
  }

  // Fermer avec la croix
  closeModal?.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Fermer en cliquant en dehors
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Aller au formulaire
  addPhotoBtn?.addEventListener("click", () => {
    modalGallery.style.display = "none";
    modalForm.style.display = "block";
  });

  // Retour à la galerie
  backBtn?.addEventListener("click", () => {
    modalForm.style.display = "none";
    modalGallery.style.display = "block";
  });

  initImagePreview();
  initAddWorkForm(modal);
}
