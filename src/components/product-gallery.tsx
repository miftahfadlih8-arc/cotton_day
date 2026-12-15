"use client";

import { useState } from "react";
import Image from "next/image";
import { TeeMockup, mockupKind } from "@/components/tee-mockup";
import { swatch } from "@/lib/format";

// Galeri produk: foto asli jika ada, kalau belum ada tampilkan mockup per warna
export function ProductGallery({ name, images, colors, spec }: { name: string; images: string[]; colors: string[]; spec?: string }) {
  const mockColors = colors.filter((c) => swatch(c));
  const [active, setActive] = useState(mockColors[0] ?? "Putih");
  const kind = mockupKind(name);

  if (images.length) {
    return (
      <div className="grid gap-3">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-sand">
          <Image src={images[0]} alt={name} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {images.slice(1, 5).map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-xl bg-sand">
                <Image src={src} alt={name} fill sizes="12vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      <div className="relative flex aspect-square flex-col items-center justify-center rounded-3xl bg-sand p-10">
        <TeeMockup color={active} kind={kind} spec={spec} className="w-full max-w-sm drop-shadow" />
        <p className="mt-3 rounded-full bg-white px-4 py-1 text-sm font-semibold">{active}</p>
        <p className="absolute bottom-3 right-4 text-[11px] text-ink/40">Ilustrasi warna, foto asli menyusul</p>
      </div>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
        {mockColors.map((c) => (
          <button key={c} type="button" onClick={() => setActive(c)} aria-pressed={active === c}
            className={`rounded-xl bg-sand p-2 text-center text-[11px] leading-tight transition ${active === c ? "ring-2 ring-accent" : "hover:ring-1 hover:ring-ink/20"}`}>
            <TeeMockup color={c} kind={kind} className="w-full" />
            <span className="mt-1 block">{c}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
