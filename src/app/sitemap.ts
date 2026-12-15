import type { MetadataRoute } from "next";
import { getPages, getProducts } from "@/lib/content";
import { siteUrl } from "@/lib/format";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [products, pages] = await Promise.all([getProducts(), getPages()]);
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/katalog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/order`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/portofolio`, changeFrequency: "weekly", priority: 0.7 },
    ...pages.map((p) => ({ url: `${base}/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: `${base}/katalog/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
