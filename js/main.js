// ============================
// CONFIG
// ============================

const API_BASE_URL = "http://localhost:5678/api";

// ============================
// SERVICE API
// ============================

async function getWorks() {
  const response = await fetch(`${API_BASE_URL}/works`);
  return response.json();
}

async function getCategories() {
  const response = await fetch(`${API_BASE_URL}/categories`);
  return response.json();
}

async function deleteWorkById(id) {
  const token = localStorage.getItem("token");
  return fetch(`${API_BASE_URL}/works/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

async function createWork(formData) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_BASE_URL}/works`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Erreur lors de l'ajout");
  return data;
}

// ============================
// COMPOSANT : GALERIE PRINCIPALE
// ============================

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

function displayWorks(works) {
  const gallery = document.querySelector(".gallery");
  gallery.innerHTML = "";
  works.forEach((work) => gallery.appendChild(createWorkFigure(work)));
}

function addWorkToGallery(work) {
  document.querySelector(".gallery").appendChild(createWorkFigure(work));
}

function removeWorkFromGallery(id) {
  document.querySelectorAll(".gallery figure").forEach((el) => {
    if (el.dataset.id == id) el.remove();
  });
}

// ============================
// COMPOSANT : FILTRES
// ============================

function displayFilters(categories, token) {
  const portfolioSection = document.getElementById("portfolio");
  portfolioSection.querySelector(".filters")?.remove();

  const filtersContainer = document.createElement("div");
  filtersContainer.className = "filters";
  if (token) filtersContainer.style.display = "none";

  const allButton = document.createElement("button");
  allButton.innerText = "Tous";
  allButton.classList.add("filter-btn", "active");
  filtersContainer.appendChild(allButton);

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.innerText = category.name;
    button.classList.add("filter-btn");
    button.dataset.categoryId = category.id;
    filtersContainer.appendChild(button);
  });

  portfolioSection.insertBefore(
    filtersContainer,
    portfolioSection.querySelector(".gallery")
  );
}

function addFilterEvents(works) {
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

// ============================
// COMPOSANT : MODE EDITION
// ============================

function activerModeEdition() {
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

// ============================
// COMPOSANT : GALERIE MODALE
// ============================

const TRASH_ICON_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
    <path d="M135.2 17.7C140.3 7.3 150.7 0 162 0h124c11.3 0 21.7 7.3 26.8 17.7L320 32h80c17.7 0 32 14.3 32 32s-14.3 32-32 32h-16l-26.5 372.3C348.7 495.7 336 512 320 512H128c-16 0-28.7-16.3-29.5-35.7L72 96H56c-17.7 0-32-14.3-32-32s14.3-32 32-32h80l19.2-14.3zM192 64v384c0 8.8 7.2 16 16 16s16-7.2 16-16V64h-32zm64 0v384c0 8.8 7.2 16 16 16s16-7.2 16-16V64h-32z"/>
  </svg>
`;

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

function displayWorksInModal(works) {
  const modalGalleryItems = document.querySelector(".modal-gallery-items");
  modalGalleryItems.innerHTML = "";
  works.forEach((work) =>
    modalGalleryItems.appendChild(createModalGalleryItem(work))
  );
}

function addWorkToModal(work) {
  document
    .querySelector(".modal-gallery-items")
    .appendChild(createModalGalleryItem(work));
}

function removeWorkFromModal(id) {
  document
    .querySelectorAll(".modal-gallery-items .gallery-item")
    .forEach((el) => {
      if (el.dataset.id == id) el.remove();
    });
}

// ============================
// SUPPRESSION D'UN PROJET
// ============================

async function handleDeleteWork(id) {
  const response = await deleteWorkById(id);
  if (response.ok) {
    removeWorkFromModal(id);
    removeWorkFromGallery(id);
  }
}

// ============================
// UTILITAIRE : VALIDATION
// ============================

function validateForm(title, category, image) {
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

// ============================
// FORMULAIRE D'AJOUT
// ============================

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
// COMPOSANT : MODALE
// ============================

function initModal() {
  const modal = document.getElementById("modal");
  const editButton = document.getElementById("edit-button");
  const closeModal = document.getElementById("close-modal");
  const addPhotoBtn = document.getElementById("add-photo-btn");
  const backBtn = document.getElementById("back-btn");
  const modalGallery = document.querySelector(".modal-gallery");
  const modalForm = document.querySelector(".modal-form");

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

  closeModal?.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  addPhotoBtn?.addEventListener("click", () => {
    modalGallery.style.display = "none";
    modalForm.style.display = "block";
  });

  backBtn?.addEventListener("click", () => {
    modalForm.style.display = "none";
    modalGallery.style.display = "block";
  });

  initImagePreview();
  initAddWorkForm(modal);
}

// ============================
// INITIALISATION
// ============================

async function init() {
  const token = localStorage.getItem("token");

  const [works, categories] = await Promise.all([getWorks(), getCategories()]);

  displayWorks(works);
  displayFilters(categories, token);
  addFilterEvents(works);

  if (token) activerModeEdition();
}

// defer garantit que le DOM est prêt — on lance tout directement
init();
initModal();
