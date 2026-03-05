// ============================
// COUCHE SERVICE API
// ============================

const API_BASE_URL = "http://localhost:5678/api";

/**
 * Récupère tous les travaux depuis l'API
 * @returns {Promise<Array>} Liste des travaux
 */
export async function getWorks() {
  const response = await fetch(`${API_BASE_URL}/works`);
  return response.json();
}

/**
 * Récupère toutes les catégories depuis l'API
 * @returns {Promise<Array>} Liste des catégories
 */
export async function getCategories() {
  const response = await fetch(`${API_BASE_URL}/categories`);
  return response.json();
}

/**
 * Supprime un travail via l'API
 * @param {number} id - ID du travail à supprimer
 * @returns {Promise<Response>}
 */
export async function deleteWorkById(id) {
  const token = localStorage.getItem("token");
  return fetch(`${API_BASE_URL}/works/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Ajoute un nouveau travail via l'API
 * @param {FormData} formData - Données du formulaire
 * @returns {Promise<Object>} Le travail créé
 */
export async function createWork(formData) {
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

/**
 * Connecte un utilisateur
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} Données de connexion (token, etc.)
 */
export async function loginUser(email, password) {
  const response = await fetch(`${API_BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error("Email ou mot de passe incorrect");

  return data;
}
