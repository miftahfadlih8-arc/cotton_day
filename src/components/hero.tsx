import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem, Section } from "@/lib/types";

const marqueeWords = ["Kaos polos", "Kaos sablon", "Kaos polo", "Seragam kantor", "Kaos komunitas", "Merchandise event", "Tote bag", "DTF full color"];

export function Hero({ hero, portfolio }: { hero?: Section; portfolio: PortfolioItem[] }) {
  const data = (hero?.data ?? {}) as { cta_primary?: string; cta_secondary?: string; badges?: string[] };
  const photos = [hero?.image_url, ...portfolio.flatMap((p) => p.images.slice(0, 1))]
    .filter((x, i, a): x is string => !!x && a.indexOf(x) === i)
    .slice(0, 3);

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-16">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" /> Konveksi kaos di Bekasi
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {hero?.title ?? "Kaos custom brand kamu, langsung dari konveksi"}
          </h1>
          {hero?.subtitle && <p className="mt-5 max-w-xl text-lg text-ink/70">{hero.subtitle}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/order" className="rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-lg shadow-accent/30 transition hover:-translate-y-0.5">
              {data.cta_primary ?? "Minta penawaran gratis"} →
            </Link>
            <Link href="/katalog" className="rounded-full border-2 border-ink px-7 py-3.5 font-semibold transition hover:bg-ink hover:text-cream">
              {data.cta_secondary ?? "Lihat bahan & warna"}
            </Link>
          </div>
          {data.badges && data.badges.length > 0 && (
            <ul className="mt-8 grid max-w-xl gap-2 text-sm font-medium sm:grid-cols-3">
              {data.badges.map((b) => (
                <li key={b} className="flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] text-cream">✓</span>{b}</li>
              ))}
            </ul>
          )}
          {portfolio.length > 0 && (
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-3">
                {portfolio.slice(0, 4).map((p) => p.images[0] && (
                  <span key={p.id} className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-cream">
                    <Image src={p.images[0]} alt="" fill sizes="40px" className="object-cover" />
                  </span>
                ))}
              </div>
              <p className="text-sm"><b>{portfolio.length}+ project</b> sudah kami produksi. <Link href="/portofolio" className="underline">Lihat hasilnya</Link></p>
            </div>
          )}
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md md:max-w-none">
          {photos[0] && (
            <div className="absolute inset-[8%_14%_12%_6%] overflow-hidden rounded-[2rem] shadow-2xl">
              <Image src={photos[0]} alt={hero?.title ?? "Hasil produksi COTTONDAY"} fill priority sizes="(min-width:768px) 45vw, 90vw" className="object-cover" />
            </div>
          )}
          {photos[1] && (
            <div className="absolute bottom-0 right-0 h-[42%] w-[38%] rotate-6 overflow-hidden rounded-2xl border-4 border-cream shadow-xl">
              <Image src={photos[1]} alt="" fill sizes="20vw" className="object-cover" />
            </div>
          )}
          {photos[2] && (
            <div className="absolute right-[2%] top-0 h-[30%] w-[30%] -rotate-6 overflow-hidden rounded-2xl border-4 border-cream shadow-xl">
              <Image src={photos[2]} alt="" fill sizes="15vw" className="object-cover" />
            </div>
          )}
          <div className="absolute bottom-[6%] left-0 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <p className="text-xs text-ink/60">Mulai dari</p>
            <p className="text-lg font-extrabold">12 pcs</p>
          </div>
          <div className="absolute left-[2%] top-[2%] rounded-2xl bg-ink px-4 py-3 text-cream shadow-xl">
            <p className="text-xs text-cream/60">Harga</p>
            <p className="font-extrabold">Langsung pabrik</p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-y border-ink/10 bg-ink py-3 text-cream" aria-hidden>
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap text-sm font-bold uppercase tracking-widest">
          {[...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="flex items-center gap-8">{w}<span className="text-accent">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
