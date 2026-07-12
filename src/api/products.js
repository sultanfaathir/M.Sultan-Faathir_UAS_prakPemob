// Semua request jaringan ke API publik DummyJSON dikumpulkan di sini
// supaya komponen/screen tidak perlu tahu detail endpoint.

const BASE_URL = "https://dummyjson.com";

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Gagal mengambil data (status ${res.status})`);
  }
  return res.json();
}

// Ambil daftar produk. limit=0 -> ambil semua produk yang tersedia.
export async function fetchProducts({ limit = 0, skip = 0 } = {}) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
  const data = await handleResponse(res);
  return data.products;
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  return handleResponse(res);
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  const data = await handleResponse(res);
  // DummyJSON bisa mengembalikan array string ATAU array objek {slug,name,url}
  // tergantung versi API, jadi kita normalisasi supaya aman.
  return data.map((c) => (typeof c === "string" ? c : c.slug || c.name));
}

export async function searchProducts(query) {
  const res = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
  );
  const data = await handleResponse(res);
  return data.products;
}
