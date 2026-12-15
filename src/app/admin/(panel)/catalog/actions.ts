"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CONTENT_TAG } from "@/lib/content";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => { const n = Number(str(f, k)); return Number.isFinite(n) && str(f, k) !== "" ? n : null; };
const list = (f: FormData, k: string) => str(f, k).split(",").map((s) => s.trim()).filter(Boolean);
const images = (f: FormData) => { try { return JSON.parse(str(f, "images")) as string[]; } catch { return []; } };
const slugify = async (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function saveProduct(formData: FormData) {
  const supabase = await createClient();
  const id = str(formData, "id");
  const name = str(formData, "name");
  const row = {
    name,
    slug: (await slugify(str(formData, "slug") || name)),
    category_id: str(formData, "category_id") || null,
    description: str(formData, "description"),
    material: str(formData, "material") || null,
    gsm: num(formData, "gsm"),
    colors: list(formData, "colors"),
    sizes: list(formData, "sizes"),
    base_price: num(formData, "base_price") ?? 0,
    min_order: num(formData, "min_order") ?? 1,
    sort_order: num(formData, "sort_order") ?? 0,
    images: images(formData),
    published: formData.get("published") === "on",
  };
  const { error } = id ? await supabase.from("products").update(row).eq("id", id) : await supabase.from("products").insert(row);
  if (error) throw new Error(error.message);
  updateTag(CONTENT_TAG);
  redirect("/admin/catalog");
}

export async function deleteProduct(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", str(formData, "id"));
  if (error) throw new Error(error.message);
  updateTag(CONTENT_TAG);
  redirect("/admin/catalog");
}

export async function saveCategory(formData: FormData) {
  const supabase = await createClient();
  const name = str(formData, "name");
  if (!name) return;
  await supabase.from("product_categories").insert({ name, slug: await slugify(name), sort_order: num(formData, "sort_order") ?? 99 });
  updateTag(CONTENT_TAG);
}

export async function savePortfolio(formData: FormData) {
  const supabase = await createClient();
  const id = str(formData, "id");
  const title = str(formData, "title");
  const row = {
    title,
    slug: (await slugify(title)) + (id ? "" : `-${Date.now().toString(36)}`),
    client_name: str(formData, "client_name") || null,
    description: str(formData, "description"),
    product_id: str(formData, "product_id") || null,
    technique: str(formData, "technique") || null,
    quantity: num(formData, "quantity"),
    produced_at: str(formData, "produced_at") || null,
    images: images(formData),
    published: formData.get("published") === "on",
  };
  if (id) delete (row as Partial<typeof row>).slug;
  const { error } = id ? await supabase.from("portfolio_items").update(row).eq("id", id) : await supabase.from("portfolio_items").insert(row);
  if (error) throw new Error(error.message);
  updateTag(CONTENT_TAG);
  redirect("/admin/catalog/portfolio");
}

export async function deletePortfolio(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("portfolio_items").delete().eq("id", str(formData, "id"));
  updateTag(CONTENT_TAG);
  redirect("/admin/catalog/portfolio");
}
