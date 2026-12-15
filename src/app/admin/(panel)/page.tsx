import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const [orders, newOrders, unpaid] = await Promise.all([
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("invoices").select("id", { count: "exact", head: true }).in("status", ["issued", "partial"]),
  ]);

  const stats = [
    { label: "Total orderan", value: orders.count ?? 0 },
    { label: "Orderan baru", value: newOrders.count ?? 0 },
    { label: "Invoice belum lunas", value: unpaid.count ?? 0 },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-5">
            <p className="text-sm text-neutral-500">{s.label}</p>
            <p className="mt-1 text-3xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
