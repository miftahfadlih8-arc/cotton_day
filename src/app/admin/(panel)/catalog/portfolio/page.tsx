import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/admin/ui";

export default async function PortfolioAdmin() {
  const supabase = await createClient();
  const { data: items } = await supabase.from("portfolio_items").select("*").order("produced_at", { ascending: false, nullsFirst: false });
  return (
    <div className="max-w-5xl">
      <PageHeader title="Portofolio" description="Kaos yang sudah pernah diproduksi. Tampil di halaman Portofolio dan beranda."
        actions={<Link href="/admin/catalog/portfolio/new" className="rounded-lg bg-neutral-900 px-3 py-2 text-sm font-semibold text-white">+ Tambah portofolio</Link>} />
      {!items?.length && <p className="rounded-xl border bg-white p-8 text-center text-neutral-500">Belum ada portofolio. Tambahkan foto hasil produksi pertama.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(items ?? []).map((p) => (
          <Link key={p.id} href={`/admin/catalog/portfolio/${p.id}`} className="overflow-hidden rounded-xl border bg-white hover:shadow">
            <div className="relative aspect-square bg-neutral-100">{p.images?.[0] && <Image src={p.images[0]} alt="" fill sizes="25vw" className="object-cover" />}</div>
            <div className="p-3 text-sm"><p className="font-medium">{p.title}</p><p className="text-neutral-500">{p.client_name ?? ""}{p.published ? "" : " · disembunyikan"}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
