import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Help, PageHeader } from "@/components/admin/ui";

export default async function PagesList() {
  const supabase = await createClient();
  const { data: pages } = await supabase.from("pages").select("id, slug, title, published").order("slug");
  return (
    <div className="max-w-4xl">
      <PageHeader title="Halaman SEO" description="Halaman khusus untuk kata kunci pencarian, misalnya cottonday.id/kaos-polos-bekasi."
        actions={<Link href="/admin/cms/pages/new" className="rounded-lg bg-neutral-900 px-3 py-2 text-sm font-semibold text-white">+ Halaman baru</Link>} />
      <Help title="Cara membuat halaman SEO yang bagus">
        <p>Satu halaman untuk satu kata kunci utama (mis. &quot;sablon kaos Bekasi&quot;). Taruh kata kunci itu di judul, alamat (slug), dan paragraf pertama.</p>
        <p>Tulis minimal 300 kata yang benar-benar menjawab kebutuhan pembeli: bahan, harga, minimal order, lama produksi, cara pesan.</p>
        <p>Pakai baris yang diawali <code>## </code> untuk subjudul. Pisahkan paragraf dengan satu baris kosong.</p>
      </Help>
      <div className="divide-y rounded-xl border bg-white">
        {(pages ?? []).map((p) => (
          <Link key={p.id} href={`/admin/cms/pages/${p.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-neutral-50">
            <div><p className="font-medium">{p.title}</p><p className="text-sm text-neutral-500">/{p.slug}</p></div>
            <span className={`rounded-full px-2 py-0.5 text-xs ${p.published ? "bg-green-100 text-green-800" : "bg-neutral-100"}`}>
              {p.published ? "Tayang" : "Draft"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
