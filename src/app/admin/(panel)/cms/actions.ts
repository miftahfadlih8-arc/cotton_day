"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CONTENT_TAG } from "@/lib/content";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const json = <T,>(f: FormData, k: string, fallback: T): T => {
  try { return JSON.parse(String(f.get(k) ?? "")) as T; } catch { return fallback; }
};

export async function saveSettings(formData: FormData) {
  const supabase = await createClient();
  const keywords = str(formData, "seo_keywords").split(",").map((s) => s.trim()).filter(Boolean);
  const rows = [
    { key: "brand", value: { name: str(formData, "brand_name"), tagline: str(formData, "brand_tagline") } },
    { key: "contact", value: {
      whatsapp: str(formData, "whatsapp").replace(/\D/g, "").replace(/^0/, "62"),
      email: str(formData, "email"), address: str(formData, "address"), city: str(formData, "city"),
      region: str(formData, "region"), maps_url: str(formData, "maps_url"), hours: str(formData, "hours"),
    } },
    { key: "social", value: { instagram: str(formData, "instagram"), tiktok: str(formData, "tiktok") } },
    { key: "seo", value: { title: str(formData, "seo_title"), description: str(formData, "seo_description"), keywords } },
  ];
  const { error } = await supabase.from("site_settings").upsert(rows.map((r) => ({ ...r, updated_at: new Date().toISOString() })));
  if (error) throw new Error(error.message);
  updateTag(CONTENT_TAG);
}

export async function saveSection(formData: FormData) {
  const supabase = await createClient();
  const key = str(formData, "key");
  const { data: current } = await supabase.from("cms_sections").select("data").eq("key", key).single();
  const data = { ...(current?.data ?? {}) } as Record<string, unknown>;

  if (formData.has("items")) data.items = json(formData, "items", []);
  if (formData.has("steps")) data.steps = json(formData, "steps", []);
  if (formData.has("badges")) data.badges = json<{ text?: string }[]>(formData, "badges", []).map((b) => b.text).filter(Boolean);
  if (formData.has("cta_primary")) data.cta_primary = str(formData, "cta_primary");
  if (formData.has("cta_secondary")) data.cta_secondary = str(formData, "cta_secondary");

  const image = json<string[]>(formData, "image", []);
  const { error } = await supabase.from("cms_sections").update({
    title: str(formData, "title") || null,
    subtitle: str(formData, "subtitle") || null,
    image_url: formData.has("image") ? image[0] ?? null : undefined,
    published: formData.get("published") === "on",
    data,
  }).eq("key", key);
  if (error) throw new Error(error.message);
  updateTag(CONTENT_TAG);
}

export async function savePage(formData: FormData) {
  const supabase = await createClient();
  const id = str(formData, "id");
  const row = {
    slug: str(formData, "slug").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, ""),
    title: str(formData, "title"),
    meta_description: str(formData, "meta_description") || null,
    body: String(formData.get("body") ?? ""),
    published: formData.get("published") === "on",
  };
  const { error } = id
    ? await supabase.from("pages").update(row).eq("id", id)
    : await supabase.from("pages").insert(row);
  if (error) throw new Error(error.message);
  updateTag(CONTENT_TAG);
  redirect("/admin/cms/pages");
}

export async function deletePage(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("pages").delete().eq("id", str(formData, "id"));
  updateTag(CONTENT_TAG);
  redirect("/admin/cms/pages");
}
