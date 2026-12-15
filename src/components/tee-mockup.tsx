import { swatch } from "@/lib/format";

// Ilustrasi kaos/polo polos per warna, dipakai selama belum ada foto produk asli
export function TeeMockup({ color, kind = "tee", spec, className = "" }: {
  color: string; kind?: "tee" | "polo"; spec?: string; className?: string;
}) {
  const fill = swatch(color) ?? "#d9d4c7";
  const light = isLight(fill);
  const line = light ? "rgba(0,0,0,.18)" : "rgba(255,255,255,.16)";
  const id = `g${fill.replace("#", "")}${kind}`;
  return (
    <svg viewBox="0 0 300 330" role="img" aria-label={`Kaos ${kind === "polo" ? "polo " : ""}warna ${color}`} className={className}>
      <defs>
        <linearGradient id={`${id}-shade`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={light ? 0 : 0.08} />
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity={light ? 0.1 : 0.25} />
        </linearGradient>
        <linearGradient id={`${id}-fold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity={light ? 0.06 : 0.18} />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="318" rx="105" ry="8" fill="#000" opacity=".08" />
      <path d="M102 22C116 40 184 40 198 22L262 46 297 112 250 133 236 108 238 302C200 310 100 310 62 302L64 108 50 133 3 112 38 46Z"
        fill={fill} stroke={light ? "rgba(0,0,0,.25)" : "rgba(0,0,0,.35)"} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M102 22C116 40 184 40 198 22L262 46 297 112 250 133 236 108 238 302C200 310 100 310 62 302L64 108 50 133 3 112 38 46Z"
        fill={`url(#${id}-shade)`} />
      <path d="M64 200C110 214 190 214 238 200L238 302C200 310 100 310 62 302Z" fill={`url(#${id}-fold)`} />
      <path d="M64 108C66 90 64 70 60 56M236 108C234 90 236 70 240 56" fill="none" stroke={line} strokeWidth="2" />
      <path d="M50 133 64 108M250 133 236 108" fill="none" stroke={line} strokeWidth="2" />
      {kind === "tee" ? (
        <>
          <path d="M102 22C116 40 184 40 198 22C190 50 110 50 102 22Z" fill="#000" opacity={light ? 0.12 : 0.3} />
          <path d="M106 26C120 46 180 46 194 26" fill="none" stroke={line} strokeWidth="3" />
        </>
      ) : (
        <>
          <path d="M102 22 150 60 198 22 210 34 168 78 150 62 132 78 90 34Z" fill={fill} stroke="rgba(0,0,0,.25)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M102 22 150 60 198 22 210 34 168 78 150 62 132 78 90 34Z" fill="#000" opacity={light ? 0.05 : 0.12} />
          <rect x="143" y="60" width="14" height="62" rx="2" fill="#000" opacity={light ? 0.06 : 0.15} />
          {[76, 96].map((y) => <circle key={y} cx="150" cy={y} r="3.2" fill={light ? "#bbb" : "#eee"} />)}
        </>
      )}
      {spec && (
        <text x="150" y="190" textAnchor="middle" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="10" fontWeight="700" letterSpacing="1.5"
          fill={light ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.4)"}>{spec.toUpperCase()}</text>
      )}
    </svg>
  );
}

function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

export const mockupKind = (name: string): "tee" | "polo" => (/\bpolo\b|lacoste/i.test(name) ? "polo" : "tee");
