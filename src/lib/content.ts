import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Category, Page, PortfolioItem, Product, Section, Settings } from "@/lib/types";

export const CONTENT_TAG = "content";

// Kalau Supabase gagal dibaca, jangan simpan hasil kosong lama-lama di cache
function onError(error: { message: string } | null, what: string) {
  if (!error) return;
  console.error(`[content] gagal membaca ${what}: ${error.message}`);
  cacheLife("seconds");
}

const defaultSettings: Settings = {
  brand: { name: "COTTONDAY", tagline: "Kaos polos & kaos custom Bekasi" },
  contact: { whatsapp: "", email: "", address: "Bekasi, Jawa Barat", city: "Bekasi", region: "Jawa Barat", maps_url: "", hours: "" },
  social: { instagram: "", tiktok: "" },
  seo: { title: "COTTONDAY | Kaos Polos & Order Kaos Custom Bekasi", description: "", keywords: [] },
  tax: { ppn_enabled: false, ppn_rate: 11 },
};

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient().from("site_settings").select("key, value");
  onError(error, "konten");
  const merged = { ...defaultSettings } as Record<string, unknown>;
  for (const row of data ?? []) {
    merged[row.key] = { ...(merged[row.key] as object), ...(row.value as object) };
  }
  return merged as Settings;
}

export async function getSections(): Promise<Record<string, Section>> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient().from("cms_sections").select("*").order("sort_order");
  onError(error, "konten");
  return Object.fromEntries((data ?? []).map((s: Section) => [s.key, s]));
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient().from("product_categories").select("*").order("sort_order");
  onError(error, "konten");
  return data ?? [];
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient().from("products").select("*").order("sort_order");
  onError(error, "konten");
  return data ?? [];
}

export async function getProduct(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient().from("products").select("*").eq("slug", slug).maybeSingle();
  onError(error, "konten");
  return data;
}

export async function getPortfolio(): Promise<PortfolioItem[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient()
    .from("portfolio_items").select("*").order("produced_at", { ascending: false, nullsFirst: false });
  onError(error, "konten");
  return data ?? [];
}

export async function getPages(): Promise<Page[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient().from("pages").select("*").order("slug");
  onError(error, "konten");
  return data ?? [];
}

export async function getPage(slug: string): Promise<Page | null> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("minutes");
  const { data, error } = await createPublicClient().from("pages").select("*").eq("slug", slug).maybeSingle();
  onError(error, "konten");
  return data;
}
