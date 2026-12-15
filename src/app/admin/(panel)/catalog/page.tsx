import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Card, PageHeader, SubmitButton, inputCls } from "@/components/admin/ui";
import { rupiah } from "@/lib/format";
import { saveCategory } from "./actions";

export default async function CatalogAdmin() {
  const supabase = await createClient();
  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase.from("products").select("id, name, slug, material, base_price, min_order, images, published, category_id").order("sort_order"),
    supabase.from("product_categories").select("*").order("sort_order"),
  ]);
  const catName = (id: string | null) => categories?.find((c) => c.id === id)?.name ?? "-";

  return (
    <div className="max-w-5xl space-y-6">
      <PageHeader title="Katalog" description="Produk dan bahan yang tampil di website."
        actions={<div className="flex gap-2">
          <Link href="/admin/catalog/portfolio" className="rounded-lg border px-3 py-2 text-sm">Portofolio →</Link>
          <Link href="/admin/catalog/new" className="rounded-lg bg-neutral-900 px-3 py-2 text-sm font-semibold text-white">+ Produk baru</Link>
        </div>} />
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-neutral-50 text-left text-neutral-500">
            <tr><th className="p-3">Produk</th><th className="p-3">Kategori</th><th className="p-3">Harga mulai</th><th className="p-3">Min.</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody className="divide-y">
            {(products ?? []).map((p) => (
              <tr key={p.id} className="hover:bg-neutral-50">
                <td className="p-3">
                  <Link href={`/admin/catalog/${p.id}`} className="flex items-center gap-3 font-medium">
                    <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded bg-neutral-100">
                      {p.images?.[0] && <Image src={p.images[0]} alt="" fill sizes="40px" className="object-cover" />}
                    </span>{p.name}
                  </Link>
                </td>
                <td className="p-3">{catName(p.category_id)}</td>
                <td className="p-3">{p.base_price > 0 ? rupiah(p.base_price) : "Tanya harga"}</td>
                <td className="p-3">{p.min_order}</td>
                <td className="p-3">{p.published ? "Tayang" : "Disembunyikan"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Card title="Kategori">
        <ul className="mb-4 flex flex-wrap gap-2 text-sm">{(categories ?? []).map((c) => <li key={c.id} className="rounded-full bg-neutral-100 px-3 py-1">{c.name}</li>)}</ul>
        <form action={saveCategory} className="flex gap-2">
          <input name="name" placeholder="Nama kategori baru" className={inputCls + " mt-0 max-w-xs"} />
          <SubmitButton>Tambah</SubmitButton>
        </form>
      </Card>
    </div>
  );
}
