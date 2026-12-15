import type { Metadata } from "next";
import { getCategories, getProducts } from "@/lib/content";
import { ProductCard } from "@/components/product-card";

export const metadata: Metadata = {
  title: "Katalog Kaos Polos & Custom",
  description: "Katalog bahan kaos COTTONDAY: cotton combed 20s, 24s, 30s, kaos sablon custom, dan polo. Lengkap dengan pilihan warna dan minimal order.",
  alternates: { canonical: "/katalog" },
};

export default async function KatalogPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return (
    <div className="mx-auto max-w-6xl px-g3 py-g5">
      <h1 className="text-g2 font-extrabold tracking-tight md:text-g3">Katalog</h1>
      <p className="mt-2 text-ink/70">Semua bahan diproduksi di Bekasi. Klik produk untuk lihat detail dan order.</p>
      {categories.map((c) => {
        const items = products.filter((p) => p.category_id === c.id);
        if (!items.length) return null;
        return (
          <section key={c.id} className="mt-12">
            <h2 className="text-g1 font-bold">{c.name}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
