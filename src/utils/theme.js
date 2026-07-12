// Palet warna & konstanta tampilan global aplikasi KampusMarket
export const COLORS = {
  primary: "#4F46E5",
  primaryDark: "#3730A3",
  secondary: "#F59E0B",
  background: "#F8F9FC",
  surface: "#FFFFFF",
  text: "#1F2937",
  textMuted: "#6B7280",
  border: "#E5E7EB",
  danger: "#EF4444",
  success: "#10B981",
  white: "#FFFFFF",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
};

export const FONT = {
  sm: 12,
  base: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
};

// Kurs tetap (perkiraan) untuk konversi harga dari USD (data mentah DummyJSON) ke IDR.
const USD_TO_IDR_RATE = 16300;

export function formatIDR(usdPrice) {
  const idr = Math.round(usdPrice * USD_TO_IDR_RATE);
  return "Rp" + idr.toLocaleString("id-ID");
}

export function formatCategoryLabel(slug) {
  if (!slug) return "";
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}