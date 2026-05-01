import { API_BASE } from "../utils/constants";

/**
 * Fetch all product categories.
 * @returns {Promise<Array>} list of category objects
 */
export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/products/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

/**
 * Fetch products — optionally filtered by search term or category.
 * We pull up to 100 results so client-side filtering (price, brand) works on the full set.
 * @param {{ search?: string, category?: string }} opts
 * @returns {Promise<{ products: Array, total: number }>}
 */
export async function fetchProducts({ search = "", category = "" } = {}) {
  let url;

  if (search) {
    url = `${API_BASE}/products/search?q=${encodeURIComponent(search)}&limit=100`;
  } else if (category) {
    url = `${API_BASE}/products/category/${encodeURIComponent(category)}?limit=100`;
  } else {
    url = `${API_BASE}/products?limit=100`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

/**
 * Fetch a single product by its ID.
 * @param {number|string} id
 * @returns {Promise<Object>} product object
 */
export async function fetchProductById(id) {
  const res = await fetch(`${API_BASE}/products/${id}`);
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}
