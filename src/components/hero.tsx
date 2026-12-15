import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem, Section } from "@/lib/types";

const services = ["Kaos polos", "Kaos sablon", "Kaos polo", "Seragam kantor", "Kaos komunitas", "Merchandise event", "Tote bag", "DTF full color"];

// Hero berbasis golden ratio: kolom 61,8% / 38,2%, foto persegi panjang emas, skala huruf φ
export function Hero({ hero, portfolio }: { hero?: Section; portfolio: PortfolioItem[] }) {
  const data = (hero?.data ?? {}) as { cta_primary?: string; cta_secondary?: string; badges?: string[] };
  const photos = [hero?.image_url, ...portfolio.flatMap((p) => p.images.slice(0, 1))]
    .filter((x, i, a): x is string => !!x && a.indexOf(x) === i);

  const stats = [
    { value: "12 pcs", label: "Minimal order" },
    { value: "7–14 hari", label: "Waktu produksi" },
    { value: `${Math.max(portfolio.length, 1)}+`, label: "Project selesai" },
  ];

  return (
    <section className="border-b border-ink/10">
      <div className="mx-auto grid max-w-6xl items-center gap-g5 px-g3 py-g5 md:grid-cols-[1.618fr_1fr] md:py-g6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Konveksi kaos · Bekasi</p>
          <h1 className="mt-g3 text-g2 font-extrabold tracking-tight md:text-g3">
            {hero?.title ?? "Kaos custom untuk brand, komunitas & kantor kamu"}
          </h1>
          {hero?.subtitle && <p className="mt-g3 max-w-[38rem] text-lead text-ink/70">{hero.subtitle}</p>}

          <div className="mt-g4 flex flex-wrap gap-g2">
            <Link href="/order" className="rounded-full bg-ink px-g4 py-g2 font-semibold text-cream transition hover:bg-accent active:scale-95">
              {data.cta_primary ?? "Minta penawaran gratis"}
            </Link>
            <Link href="/katalog" className="rounded-full border border-ink/30 px-g4 py-g2 font-semibold transition hover:border-ink active:scale-95">
              {data.cta_secondary ?? "Lihat bahan & warna"}
            </Link>
          </div>

          <dl className="mt-g5 grid max-w-[38rem] grid-cols-3 divide-x divide-ink/15 border-t border-ink/15 pt-g3">
            {stats.map((s) => (
              <div key={s.label} className="px-g2 first:pl-0">
                <dt className="text-sm text-ink/60">{s.label}</dt>
                <dd className="mt-1 text-g1 font-extrabold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          {photos[0] && (
            <div className="relative aspect-golden-portrait overflow-hidden rounded-2xl bg-sand">
              <Image src={photos[0]} alt={hero?.title ?? "Hasil produksi COTTONDAY"} fill priority
                sizes="(min-width:768px) 38vw, 90vw" className="parallax-img object-cover" />
            </div>
          )}
          {photos[1] && (
            <figure className="absolute -bottom-g3 -left-g4 hidden w-[61.8%] overflow-hidden rounded-xl border-4 border-cream bg-white shadow-xl md:block">
              <div className="relative aspect-golden">
                <Image src={photos[1]} alt="" fill sizes="24vw" className="object-cover" />
              </div>
              <figcaption className="px-g2 py-g1 text-xs font-semibold">Diproduksi di workshop kami</figcaption>
            </figure>
          )}
        </div>
      </div>

      <div className="overflow-hidden bg-ink py-g2 text-cream" aria-hidden>
        <div className="flex w-max animate-marquee gap-g4 whitespace-nowrap text-sm font-bold uppercase tracking-[0.2em]">
          {[...services, ...services, ...services, ...services].map((w, i) => (
            <span key={i} className="flex items-center gap-g4">{w}<span className="text-accent">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
