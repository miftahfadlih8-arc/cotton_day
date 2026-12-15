export type Settings = {
  brand: { name: string; tagline: string };
  contact: { whatsapp: string; email: string; address: string; city: string; region: string; maps_url: string; hours: string };
  social: { instagram: string; tiktok: string };
  seo: { title: string; description: string; keywords: string[] };
  tax: { ppn_enabled: boolean; ppn_rate: number; note?: string };
};

export type Section = {
  id: string;
  key: string;
  title: string | null;
  subtitle: string | null;
  body: string | null;
  image_url: string | null;
  data: Record<string, unknown>;
  sort_order: number;
  published: boolean;
};

export type Category = { id: string; name: string; slug: string; sort_order: number };

export type Product = {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string;
  material: string | null;
  gsm: number | null;
  colors: string[];
  sizes: string[];
  base_price: number;
  min_order: number;
  images: string[];
  published: boolean;
  sort_order: number;
};

export type PortfolioItem = {
  id: string;
  title: string;
  slug: string;
  client_name: string | null;
  description: string;
  product_id: string | null;
  technique: string | null;
  quantity: number | null;
  produced_at: string | null;
  images: string[];
  published: boolean;
};

export type Page = {
  id: string;
  slug: string;
  title: string;
  meta_description: string | null;
  body: string;
  published: boolean;
};
