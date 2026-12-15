import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { rupiah, swatch } from "@/lib/format";
import { TeeMockup, mockupKind } from "@/components/tee-mockup";

export function ColorSwatches({ colors, max = 8 }: { colors: string[]; max?: number }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Pilihan warna">
      {colors.slice(0, max).map((c) => {
        const hex = swatch(c);
        return hex ? (
          <li key={c} title={c} className="h-5 w-5 rounded-full border border-ink/20" style={{ background: hex }} />
        ) : (
          <li key={c} className="rounded-full bg-sand px-2 text-xs leading-5">{c}</li>
        );
      })}
      {colors.length > max && <li className="text-xs leading-5 text-ink/60">+{colors.length - max}</li>}
    </ul>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/katalog/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden bg-sand">
        {product.images[0] ? (
          <Image src={product.images[0]} alt={product.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-700 ease-out group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center gap-1 p-6 transition duration-700 ease-out group-hover:scale-105">
            {(product.colors.filter((c) => swatch(c)).slice(0, 3).length ? product.colors.filter((c) => swatch(c)).slice(0, 3) : ["Putih"]).map((c, i) => (
              <TeeMockup key={c} color={c} kind={mockupKind(product.name)}
                className={`w-1/2 drop-shadow-sm ${i === 1 ? "-mx-8 z-10 scale-110" : "opacity-95"}`} />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-bold leading-snug group-hover:text-accent">{product.name}</h3>
        {product.material && <p className="text-sm text-ink/60">{product.material}{product.gsm ? ` · ${product.gsm} gsm` : ""}</p>}
        <ColorSwatches colors={product.colors} />
        <p className="mt-auto pt-2 text-sm font-semibold">
          {product.base_price > 0 ? `Mulai ${rupiah(product.base_price)}/pcs` : "Tanya harga"}
          <span className="font-normal text-ink/60"> · min. {product.min_order} pcs</span>
        </p>
      </div>
    </Link>
  );
}
