import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Login Admin", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-100 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold tracking-tight">COTTONDAY</h1>
        <p className="mb-6 text-sm text-neutral-500">Masuk ke panel admin</p>
        <LoginForm next={next ?? "/admin"} />
      </div>
    </main>
  );
}
