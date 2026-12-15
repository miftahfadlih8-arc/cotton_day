"use server";

import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/public";

const schema = z.object({
  name: z.string().trim().min(2, "Nama wajib diisi").max(120),
  phone: z.string().trim().regex(/^[0-9+\-\s]{8,20}$/, "Nomor WhatsApp tidak valid"),
  email: z.union([z.literal(""), z.email("Email tidak valid")]),
  company: z.string().max(120),
  product_id: z.union([z.literal(""), z.uuid()]),
  color: z.string().max(60),
  quantity: z.coerce.number().int().min(1, "Jumlah minimal 1").max(100000),
  notes: z.string().max(2000),
  deadline: z.union([z.literal(""), z.iso.date()]),
});

export type OrderState = { ok?: boolean; orderNo?: string; error?: string; fieldErrors?: Record<string, string> };

export async function submitOrder(_prev: OrderState, formData: FormData): Promise<OrderState> {
  // Honeypot anti-spam: field tersembunyi harus kosong
  if (formData.get("website")) return { ok: true, orderNo: "-" };

  const raw = Object.fromEntries(
    ["name", "phone", "email", "company", "product_id", "color", "quantity", "notes", "deadline"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { error: "Periksa lagi isian yang ditandai.", fieldErrors };
  }
  const d = parsed.data;

  const sizes: Record<string, number> = {};
  for (const s of ["S", "M", "L", "XL", "XXL", "3XL"]) {
    const n = Number(formData.get(`size_${s}`) ?? 0);
    if (n > 0) sizes[s] = Math.floor(n);
  }

  const { data, error } = await createPublicClient().rpc("submit_web_order", {
    p_name: d.name, p_phone: d.phone, p_email: d.email || null, p_company: d.company || null,
    p_product_id: d.product_id || null, p_color: d.color || null, p_quantity: d.quantity,
    p_size_breakdown: sizes, p_notes: d.notes || null, p_deadline: d.deadline || null,
  });
  if (error) return { error: "Order gagal dikirim. Coba lagi atau hubungi kami lewat WhatsApp." };
  return { ok: true, orderNo: data as string };
}
