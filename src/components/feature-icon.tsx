// Ikon garis untuk kartu keunggulan; dipilih dari kata di judul (bisa diubah dari CMS)
const paths: Record<string, React.ReactNode> = {
  factory: <><path d="M3 21V10l6 4V10l6 4V6l6-3v18Z" /><path d="M3 21h18M7 17h2M12 17h2M17 17h2" /></>,
  shirt: <><path d="M8 3c1 1.6 2.4 2.4 4 2.4S15 4.6 16 3l5 2.6-2 4.4-2.2-1V21H7.2V9l-2.2 1-2-4.4Z" /><path d="M9.5 13.5h5" /></>,
  brush: <><path d="M14.5 4.5 19.5 9.5 11 18l-5-5Z" /><path d="M6 13c-2 0-3 1.4-3 3.4V20h3.6C8.6 20 10 19 10 17" /><path d="m17 2 5 5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  truck: <><path d="M2 6h11v10H2ZM13 10h4.5l3.5 3.5V16h-8" /><circle cx="6" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4Z" /><path d="M8 10h8M8 13h5" /></>,
  shield: <><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
};

const rules: [RegExp, string][] = [
  [/harga|murah|pabrik|hemat/i, "factory"],
  [/bahan|kain|cotton|combed/i, "shirt"],
  [/sablon|bordir|print|dtf/i, "brush"],
  [/waktu|cepat|deadline|tepat/i, "clock"],
  [/kirim|ongkir|ekspedisi/i, "truck"],
  [/konsultasi|chat|layanan/i, "chat"],
  [/garansi|kualitas|qc/i, "shield"],
];
const fallback = ["factory", "shirt", "brush", "clock"];

export function FeatureIcon({ title, index }: { title: string; index: number }) {
  const key = rules.find(([re]) => re.test(title))?.[1] ?? fallback[index % fallback.length];
  return (
    <span className="flex h-g4 w-g4 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/25">
      <svg viewBox="0 0 24 24" aria-hidden className="h-[61.8%] w-[61.8%]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths[key]}
      </svg>
    </span>
  );
}
