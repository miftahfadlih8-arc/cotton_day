import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../login/actions";
import { adminNav } from "./nav";

export const metadata = { robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles").select("full_name, role").eq("id", claims.claims.sub).maybeSingle();

  if (!profile) {
    return (
      <main className="p-8">
        <p>Akun ini belum terdaftar sebagai admin COTTONDAY. Hubungi owner.</p>
        <form action={logout}><button className="mt-4 underline">Keluar</button></form>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen bg-neutral-50 text-neutral-900">
      <aside className="hidden w-60 shrink-0 border-r border-neutral-200 bg-white p-4 md:block">
        <div className="mb-6 text-xl font-extrabold tracking-tight">COTTONDAY</div>
        <nav className="space-y-1">
          {adminNav.map((item) => (
            <Link key={item.href} href={item.href}
              className="block rounded-lg px-3 py-2 text-sm hover:bg-neutral-100">{item.label}</Link>
          ))}
        </nav>
        <div className="mt-8 border-t pt-4 text-sm">
          <p className="font-medium">{profile.full_name || "Admin"}</p>
          <p className="text-neutral-500 capitalize">{profile.role}</p>
          <form action={logout}><button className="mt-2 text-neutral-500 underline">Keluar</button></form>
        </div>
      </aside>
      <div className="flex-1">
        <nav className="flex gap-3 overflow-x-auto border-b bg-white p-3 text-sm md:hidden">
          {adminNav.map((item) => <Link key={item.href} href={item.href} className="whitespace-nowrap">{item.label}</Link>)}
        </nav>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
