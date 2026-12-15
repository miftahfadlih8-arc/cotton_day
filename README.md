# COTTONDAY

Website order kaos (Bekasi) + panel admin: orderan, quotation, PO, invoice, laporan keuangan, katalog, dan CMS.

Stack: Next.js (App Router) · Supabase (Postgres, Auth, Storage) · Vercel.

## Setup

1. Salin `.env.example` ke `.env.local`, isi URL dan publishable key dari Supabase.
2. Jalankan migrasi di `supabase/migrations/` (Supabase CLI `supabase db push`, atau SQL Editor).
3. Buat 2 akun admin di Supabase → Authentication → Users → Add user, lalu daftarkan sebagai admin:

   ```sql
   insert into public.profiles (id, full_name, role)
   select id, 'Nama Owner', 'owner' from auth.users where email = 'owner@contoh.com';
   insert into public.profiles (id, full_name, role)
   select id, 'Nama Staf', 'staff' from auth.users where email = 'staf@contoh.com';
   ```

4. `npm install && npm run dev`, buka http://localhost:3000/admin.

## Struktur data utama

- **Orderan** (`orders`): masuk dari form website (`source = web`) atau input manual admin.
- **Quotation → Invoice**, **PO** ke supplier (bahan, sablon/maklun).
- **Akuntansi**: bagan akun standar, jurnal double-entry yang wajib seimbang, dasar laporan laba rugi, neraca, arus kas (SAK EMKM/SAK EP).
- **CMS**: `cms_sections`, `pages` (halaman SEO), `products` (katalog), `portfolio_items` (kaos yang pernah diproduksi), bucket storage `media`.
