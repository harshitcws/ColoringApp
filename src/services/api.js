// import axios from 'axios';


// export const BASE_URL = 'http://localhost:3000';

// const API = axios.create({
//   baseURL: `${BASE_URL}/api`,
//   timeout: 30000,
// });

// // ── Categories ─────────────────────────────────────────────
// export const getCategories = () => API.get('/categories');

// // ── Products ───────────────────────────────────────────────
// export const getProductsByCategory = (categoryId) =>
//   API.get(`/products?category=${categoryId}`);

// export const getProductById = (id) =>
//   API.get(`/products/${id}`);

// // ── Colored Versions ───────────────────────────────────────

// /**
//  * Save (or update) a user's colored version of a product.
//  * @param {string} productId
//  * @param {string} svgData        - full colored SVG markup
//  * @param {string} userId         - (optional) user identifier
//  * @param {number} colorCount     - how many regions were filled
//  */
// export const saveColoredVersion = (productId, svgData, userId = 'anonymous', colorCount = 0) =>
//   API.post('/products/colored/save', { productId, svgData, userId, colorCount });

// /**
//  * Load a previously saved coloring for this product.
//  */
// export const getColoredVersion = (productId, userId = 'anonymous') =>
//   API.get(`/products/${productId}/colored?userId=${userId}`);
import axios from 'axios';

// ⚠️  Production mein apna server IP/domain dalo
// Development: 'http://192.168.x.x:3000' (local network IP)
// Production:  'https://yourdomain.com'
export const BASE_URL = 'http://192.168.1.32:3000';

const API = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 30000,
});

// ── Categories ─────────────────────────────────────────────
export const getCategories = () => API.get('/categories');

// ── Products ───────────────────────────────────────────────
export const getProductsByCategory = (categoryId) =>
  API.get(`/products?category=${categoryId}`);

export const getProductById = (id) =>
  API.get(`/products/${id}`);

// ── Colored Versions ───────────────────────────────────────
export const saveColoredVersion = (productId, svgData, userId = 'anonymous', colorCount = 0) =>
  API.post('/products/colored/save', { productId, svgData, userId, colorCount });

export const getColoredVersion = (productId, userId = 'anonymous') =>
  API.get(`/products/${productId}/colored?userId=${userId}`);

// ── Music ──────────────────────────────────────────────────
export const getMusicList = () => API.get('/music');