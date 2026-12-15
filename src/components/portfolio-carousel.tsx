"use client";

import { useRef } from "react";
import Image from "next/image";
import type { PortfolioItem } from "@/lib/types";

// Galeri geser besar dengan snap dan tombol panah
export function PortfolioCarousel({ items }: { items: PortfolioItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.618, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-g3 overflow-x-auto scroll-smooth px-g3 pb-g3 md:px-[max(1.618rem,calc((100vw-72rem)/2+1.618rem))]">
        {items.map((p) => (
          <figure key={p.id} className="group relative w-[78vw] shrink-0 snap-center overflow-hidden rounded-3xl bg-ink sm:w-[46vw] lg:w-[30rem]">
            <div className="relative aspect-golden-portrait overflow-hidden sm:aspect-[1/1.272]">
              {p.images[0] && (
                <Image src={p.images[0]} alt={p.title} fill sizes="(min-width:1024px) 30rem, 78vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-105" />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-g3 pt-g6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{p.technique ?? "Produksi COTTONDAY"}</p>
                <figcaption className="mt-g1 text-g1 font-bold text-white">{p.title}</figcaption>
                {p.description && (
                  <p className="mt-g1 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {p.description}
                  </p>
                )}
              </div>
            </div>
          </figure>
        ))}
      </div>
      <div className="mx-auto mt-g2 flex max-w-6xl justify-end gap-g1 px-g3">
        {[-1, 1].map((d) => (
          <button key={d} type="button" onClick={() => scroll(d)} aria-label={d < 0 ? "Sebelumnya" : "Berikutnya"}
            className="flex h-g4 w-g4 items-center justify-center rounded-full bg-ink/10 text-lg transition hover:bg-ink hover:text-cream">
            {d < 0 ? "‹" : "›"}
          </button>
        ))}
      </div>
    </div>
  );
}
