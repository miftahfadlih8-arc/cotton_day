import type { Metadata } from "next";
import Image from "next/image";
import { getPortfolio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portofolio Produksi Kaos",
  description: "Kaos yang sudah diproduksi COTTONDAY untuk brand, komunitas, sekolah, dan perusahaan di Bekasi dan sekitarnya.",
  alternates: { canonical: "/portofolio" },
};

export default async function PortofolioPage() {
  const items = await getPortfolio();
  return (
    <div className="mx-auto max-w-6xl px-g3 py-g5">
      <h1 className="text-g2 font-extrabold tracking-tight md:text-g3">Portofolio</h1>
      <p className="mt-2 text-ink/70">Sebagian kaos yang sudah kami produksi.</p>
      {items.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-8 text-center text-ink/60">Portofolio segera hadir.</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl bg-white">
              <div className="relative aspect-[4/3] bg-sand">
                {p.images[0] && <Image src={p.images[0]} alt={p.title} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />}
              </div>
              <div className="p-5">
                <h2 className="font-bold">{p.title}</h2>
                <p className="mt-1 text-sm text-ink/60">
                  {[p.client_name, p.technique, p.quantity ? `${p.quantity} pcs` : null].filter(Boolean).join(" · ")}
                </p>
                {p.description && <p className="mt-2 text-sm text-ink/80">{p.description}</p>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
