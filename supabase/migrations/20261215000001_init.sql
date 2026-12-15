-- COTTONDAY: skema awal
-- Modul: admin & peran, CMS, katalog, pelanggan/supplier, order, quotation, PO, invoice, pembayaran, akuntansi.

create extension if not exists pgcrypto;

-- =========================================================
-- Admin & peran
-- =========================================================
create type public.admin_role as enum ('owner', 'staff');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role public.admin_role not null default 'staff',
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid());
$$;

create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'owner');
$$;

-- updated_at helper
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- Penomoran dokumen: ORD/2026/12/0001, QUO/..., PO/..., INV/...
create table public.doc_counters (
  prefix text not null,
  period text not null,
  last_no integer not null default 0,
  primary key (prefix, period)
);

create or replace function public.next_doc_number(p_prefix text)
returns text language plpgsql security definer set search_path = public as $$
declare v_period text := to_char(now() at time zone 'Asia/Jakarta', 'YYYY/MM'); v_no integer;
begin
  insert into public.doc_counters(prefix, period, last_no) values (p_prefix, v_period, 1)
  on conflict (prefix, period) do update set last_no = doc_counters.last_no + 1
  returning last_no into v_no;
  return p_prefix || '/' || v_period || '/' || lpad(v_no::text, 4, '0');
end $$;
revoke all on function public.next_doc_number(text) from public, anon;
grant execute on function public.next_doc_number(text) to authenticated;

-- =========================================================
-- CMS
-- =========================================================
create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table public.cms_sections (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,          -- hero, why_us, how_to_order, faq, testimonials, ...
  title text,
  subtitle text,
  body text,
  image_url text,
  data jsonb not null default '{}'::jsonb,  -- isi terstruktur (list FAQ, langkah order, dll.)
  sort_order integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
create trigger cms_sections_touch before update on public.cms_sections for each row execute function public.touch_updated_at();

create table public.pages (            -- halaman SEO, mis. /kaos-polos-bekasi
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  meta_description text,
  body text not null default '',
  published boolean not null default false,
  updated_at timestamptz not null default now()
);
create trigger pages_touch before update on public.pages for each row execute function public.touch_updated_at();

-- =========================================================
-- Katalog & portofolio
-- =========================================================
create table public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order integer not null default 0
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.product_categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text not null default '',
  material text,                       -- mis. Cotton Combed 30s
  gsm integer,
  colors text[] not null default '{}',
  sizes text[] not null default '{S,M,L,XL,XXL}',
  base_price numeric(14,2) not null default 0,  -- harga mulai dari / pcs
  min_order integer not null default 1,
  images text[] not null default '{}',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger products_touch before update on public.products for each row execute function public.touch_updated_at();

create table public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  client_name text,
  description text not null default '',
  product_id uuid references public.products(id) on delete set null,
  technique text,                      -- sablon plastisol, DTF, bordir, ...
  quantity integer,
  produced_at date,
  images text[] not null default '{}',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- =========================================================
-- Pelanggan & supplier
-- =========================================================
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  phone text,
  email text,
  address text,
  npwp text,
  notes text,
  created_at timestamptz not null default now()
);

create table public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_person text,
  phone text,
  email text,
  address text,
  npwp text,
  created_at timestamptz not null default now()
);

-- =========================================================
-- Order
-- =========================================================
create type public.order_source as enum ('web', 'manual', 'whatsapp', 'marketplace');
create type public.order_status as enum ('new', 'quoted', 'confirmed', 'in_production', 'ready', 'delivered', 'cancelled');

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_no text not null unique default public.next_doc_number('ORD'),
  customer_id uuid references public.customers(id) on delete set null,
  source public.order_source not null default 'manual',
  status public.order_status not null default 'new',
  customer_po_number text,             -- nomor PO dari pelanggan (jika ada)
  contact_name text,
  contact_phone text,
  contact_email text,
  design_notes text,
  design_files text[] not null default '{}',
  deadline date,
  subtotal numeric(14,2) not null default 0,
  discount numeric(14,2) not null default 0,
  tax_amount numeric(14,2) not null default 0,
  total numeric(14,2) not null default 0,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger orders_touch before update on public.orders for each row execute function public.touch_updated_at();

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  description text not null,
  color text,
  size_breakdown jsonb not null default '{}'::jsonb,  -- {"S":10,"M":20}
  quantity integer not null check (quantity > 0),
  unit_price numeric(14,2) not null default 0,
  amount numeric(14,2) generated always as (quantity * unit_price) stored
);

-- =========================================================
-- Quotation
-- =========================================================
create type public.quotation_status as enum ('draft', 'sent', 'accepted', 'rejected', 'expired');

create table public.quotations (
  id uuid primary key default gen_random_uuid(),
  quotation_no text not null unique default public.next_doc_number('QUO'),
  order_id uuid references public.orders(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  status public.quotation_status not null default 'draft',
  issue_date date not null default current_date,
  valid_until date,
  notes text,
  terms text,
  subtotal numeric(14,2) not null default 0,
  discount numeric(14,2) not null default 0,
  tax_rate numeric(5,2) not null default 0,
  tax_amount numeric(14,2) not null default 0,
  total numeric(14,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger quotations_touch before update on public.quotations for each row execute function public.touch_updated_at();

create table public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  description text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(14,2) not null default 0,
  amount numeric(14,2) generated always as (quantity * unit_price) stored
);

-- =========================================================
-- Purchase Order (ke supplier: bahan, sablon/maklun, aksesoris)
-- =========================================================
create type public.po_status as enum ('draft', 'sent', 'received', 'billed', 'paid', 'cancelled');

create table public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_no text not null unique default public.next_doc_number('PO'),
  supplier_id uuid references public.suppliers(id) on delete set null,
  order_id uuid references public.orders(id) on delete set null,
  status public.po_status not null default 'draft',
  issue_date date not null default current_date,
  expected_date date,
  notes text,
  subtotal numeric(14,2) not null default 0,
  tax_rate numeric(5,2) not null default 0,
  tax_amount numeric(14,2) not null default 0,
  total numeric(14,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger purchase_orders_touch before update on public.purchase_orders for each row execute function public.touch_updated_at();

create table public.purchase_order_items (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid not null references public.purchase_orders(id) on delete cascade,
  description text not null,
  quantity numeric(14,2) not null check (quantity > 0),
  unit text not null default 'pcs',
  unit_price numeric(14,2) not null default 0,
  amount numeric(14,2) generated always as (quantity * unit_price) stored
);

-- =========================================================
-- Invoice & pembayaran
-- =========================================================
create type public.invoice_status as enum ('draft', 'issued', 'partial', 'paid', 'void');

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_no text not null unique default public.next_doc_number('INV'),
  order_id uuid references public.orders(id) on delete set null,
  quotation_id uuid references public.quotations(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  status public.invoice_status not null default 'draft',
  issue_date date not null default current_date,
  due_date date,
  notes text,
  subtotal numeric(14,2) not null default 0,
  discount numeric(14,2) not null default 0,
  tax_rate numeric(5,2) not null default 0,
  tax_amount numeric(14,2) not null default 0,
  total numeric(14,2) not null default 0,
  amount_paid numeric(14,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger invoices_touch before update on public.invoices for each row execute function public.touch_updated_at();

create table public.invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  description text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(14,2) not null default 0,
  amount numeric(14,2) generated always as (quantity * unit_price) stored
);

-- =========================================================
-- Akuntansi (double-entry, mengacu SAK EMKM / SAK EP)
-- =========================================================
create type public.account_type as enum ('asset', 'liability', 'equity', 'revenue', 'cogs', 'expense', 'other_income', 'other_expense');

create table public.accounts (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  type public.account_type not null,
  is_cash boolean not null default false,  -- kas & bank, untuk laporan arus kas
  description text,                         -- penjelasan untuk panduan belajar
  active boolean not null default true
);

create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  entry_date date not null default current_date,
  ref_type text,             -- invoice, payment, purchase_order, manual
  ref_id uuid,
  memo text not null default '',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.journal_lines (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid not null references public.journal_entries(id) on delete cascade,
  account_id uuid not null references public.accounts(id),
  debit numeric(14,2) not null default 0 check (debit >= 0),
  credit numeric(14,2) not null default 0 check (credit >= 0),
  memo text,
  check (debit = 0 or credit = 0)
);
create index journal_lines_entry_idx on public.journal_lines(entry_id);
create index journal_lines_account_idx on public.journal_lines(account_id);

-- Jurnal wajib seimbang (dicek di akhir transaksi)
create or replace function public.check_entry_balanced()
returns trigger language plpgsql as $$
declare v_entry uuid := coalesce(new.entry_id, old.entry_id); v_diff numeric;
begin
  select coalesce(sum(debit),0) - coalesce(sum(credit),0) into v_diff
  from public.journal_lines where entry_id = v_entry;
  if v_diff <> 0 then
    raise exception 'Jurnal % tidak seimbang (selisih %)', v_entry, v_diff;
  end if;
  return null;
end $$;
create constraint trigger journal_lines_balanced
  after insert or update or delete on public.journal_lines
  deferrable initially deferred
  for each row execute function public.check_entry_balanced();

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  direction text not null check (direction in ('in', 'out')),  -- in: dari pelanggan, out: ke supplier
  invoice_id uuid references public.invoices(id) on delete set null,
  purchase_order_id uuid references public.purchase_orders(id) on delete set null,
  payment_date date not null default current_date,
  amount numeric(14,2) not null check (amount > 0),
  cash_account_id uuid not null references public.accounts(id),
  method text,
  reference text,
  created_at timestamptz not null default now()
);

-- Bagan akun standar usaha konveksi
insert into public.accounts (code, name, type, is_cash, description) values
 ('1-1000','Kas','asset',true,'Uang tunai di tangan.'),
 ('1-1100','Bank','asset',true,'Saldo rekening bank usaha.'),
 ('1-1200','Piutang Usaha','asset',false,'Tagihan ke pelanggan yang belum dibayar.'),
 ('1-1300','Persediaan Bahan','asset',false,'Kain, tinta, aksesoris yang belum dipakai.'),
 ('1-1400','PPN Masukan','asset',false,'PPN yang dibayar saat membeli, bisa dikreditkan.'),
 ('1-1500','Uang Muka Pembelian','asset',false,'DP yang sudah dibayar ke supplier.'),
 ('1-2000','Peralatan','asset',false,'Mesin jahit, mesin sablon, komputer.'),
 ('1-2100','Akumulasi Penyusutan Peralatan','asset',false,'Pengurang nilai peralatan karena umur pakai.'),
 ('2-1000','Utang Usaha','liability',false,'Tagihan dari supplier yang belum dibayar.'),
 ('2-1100','PPN Keluaran','liability',false,'PPN yang ditagihkan ke pelanggan, wajib disetor.'),
 ('2-1200','Uang Muka Pelanggan','liability',false,'DP pelanggan untuk pesanan yang belum dikirim.'),
 ('3-1000','Modal Pemilik','equity',false,'Setoran modal pemilik.'),
 ('3-2000','Laba Ditahan','equity',false,'Akumulasi laba tahun-tahun sebelumnya.'),
 ('3-3000','Prive','equity',false,'Pengambilan uang usaha untuk keperluan pribadi pemilik.'),
 ('4-1000','Pendapatan Penjualan Kaos','revenue',false,'Penjualan kaos dan jasa produksi.'),
 ('4-1100','Potongan Penjualan','revenue',false,'Diskon yang diberikan ke pelanggan (mengurangi pendapatan).'),
 ('5-1000','Harga Pokok Penjualan','cogs',false,'Biaya bahan dan produksi untuk kaos yang terjual.'),
 ('5-1100','Biaya Maklun / Sablon','cogs',false,'Ongkos jahit/sablon pihak ketiga.'),
 ('6-1000','Beban Gaji','expense',false,'Gaji dan upah karyawan.'),
 ('6-1100','Beban Sewa','expense',false,'Sewa tempat produksi atau toko.'),
 ('6-1200','Beban Listrik, Air & Internet','expense',false,'Utilitas bulanan.'),
 ('6-1300','Beban Pemasaran','expense',false,'Iklan, endorse, biaya promosi.'),
 ('6-1400','Beban Pengiriman','expense',false,'Ongkir yang ditanggung usaha.'),
 ('6-1500','Beban Penyusutan','expense',false,'Penyusutan peralatan per periode.'),
 ('6-1900','Beban Lain-lain','expense',false,'Beban operasional lain.'),
 ('7-1000','Pendapatan Lain-lain','other_income',false,'Bunga bank, penjualan sisa kain, dll.'),
 ('8-1000','Beban Administrasi Bank','other_expense',false,'Biaya admin dan transfer bank.');

-- =========================================================
-- Order dari web (dipanggil pengunjung tanpa login)
-- =========================================================
create or replace function public.submit_web_order(
  p_name text, p_phone text, p_email text, p_company text,
  p_product_id uuid, p_color text, p_quantity integer, p_size_breakdown jsonb,
  p_notes text, p_deadline date
) returns text language plpgsql security definer set search_path = public as $$
declare v_customer uuid; v_order uuid; v_no text; v_product public.products;
begin
  if coalesce(trim(p_name),'') = '' or coalesce(trim(p_phone),'') = '' then
    raise exception 'Nama dan nomor WhatsApp wajib diisi';
  end if;
  if p_quantity is null or p_quantity < 1 or p_quantity > 100000 then
    raise exception 'Jumlah tidak valid';
  end if;
  select * into v_product from public.products where id = p_product_id and published;

  insert into public.customers(name, company, phone, email)
  values (left(p_name,120), left(p_company,120), left(p_phone,30), left(p_email,120))
  returning id into v_customer;

  insert into public.orders(customer_id, source, contact_name, contact_phone, contact_email, design_notes, deadline)
  values (v_customer, 'web', left(p_name,120), left(p_phone,30), left(p_email,120), left(p_notes,2000), p_deadline)
  returning id, order_no into v_order, v_no;

  insert into public.order_items(order_id, product_id, description, color, size_breakdown, quantity, unit_price)
  values (v_order, v_product.id, coalesce(v_product.name, 'Kaos custom'), left(p_color,60),
          coalesce(p_size_breakdown,'{}'::jsonb), p_quantity, coalesce(v_product.base_price,0));

  update public.orders set subtotal = (select sum(amount) from public.order_items where order_id = v_order),
                           total = (select sum(amount) from public.order_items where order_id = v_order)
  where id = v_order;
  return v_no;
end $$;
grant execute on function public.submit_web_order(text,text,text,text,uuid,text,integer,jsonb,text,date) to anon, authenticated;

-- =========================================================
-- Row Level Security
-- =========================================================
do $$
declare t text;
begin
  foreach t in array array['profiles','doc_counters','site_settings','cms_sections','pages','product_categories','products',
    'portfolio_items','customers','suppliers','orders','order_items','quotations','quotation_items','purchase_orders',
    'purchase_order_items','invoices','invoice_items','accounts','journal_entries','journal_lines','payments']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "admin full access" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Konten publik yang boleh dibaca pengunjung
create policy "public read settings" on public.site_settings for select to anon, authenticated using (true);
create policy "public read sections" on public.cms_sections for select to anon, authenticated using (published);
create policy "public read pages" on public.pages for select to anon, authenticated using (published);
create policy "public read categories" on public.product_categories for select to anon, authenticated using (true);
create policy "public read products" on public.products for select to anon, authenticated using (published);
create policy "public read portfolio" on public.portfolio_items for select to anon, authenticated using (published);

-- Hanya owner yang bisa mengubah peran admin
drop policy "admin full access" on public.profiles;
create policy "admin read profiles" on public.profiles for select to authenticated using (public.is_admin());
create policy "owner manage profiles" on public.profiles for all to authenticated using (public.is_owner()) with check (public.is_owner());

-- =========================================================
-- Storage untuk foto katalog, portofolio, CMS
-- =========================================================
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict do nothing;
create policy "public read media" on storage.objects for select to anon, authenticated using (bucket_id = 'media');
create policy "admin write media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "admin update media" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "admin delete media" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
