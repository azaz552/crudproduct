import axios from "axios";

// URL de base de l'API
const API_URL = "https://fakestoreapi.com/products";

// Récupérer tous les produits
export const fetchProductsAPI = () => axios.get(API_URL);

// Ajouter un produit
export const addProductAPI = (product) => axios.post(API_URL, product);

// Modifier un produit
export const editProductAPI = (product) => axios.put(`${API_URL}/${product.id}`, product);

// Supprimer un produit
export const deleteProductAPI = (id) => axios.delete(`${API_URL}/${id}`);
