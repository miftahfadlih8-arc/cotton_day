export const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const waLink = (phone: string, text?: string) =>
  `https://wa.me/${phone.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

// Warna katalog → kode warna untuk swatch
const swatches: Record<string, string> = {
  putih: "#ffffff", hitam: "#111111", navy: "#1f2a44", "abu misty": "#c9cbcf", "abu tua": "#4b4f56",
  maroon: "#6d1f2b", "hijau botol": "#1f4d3a", "kuning mustard": "#d9a520", cream: "#efe6d2",
  sage: "#a3b18a", "coklat mocca": "#7b5a45", merah: "#c62828", "biru benhur": "#1e63c6",
};
export const swatch = (name: string) => swatches[name.toLowerCase()] ?? null;
