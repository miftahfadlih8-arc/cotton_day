-- Project Supabase baru tidak otomatis memberi akses Data API ke tabel baru.
-- Akses tetap dibatasi oleh RLS; grant ini hanya membuka pintu API-nya.

-- Pengunjung (anon): hanya baca konten publik
grant select on public.site_settings, public.cms_sections, public.pages, public.product_categories,
  public.products, public.portfolio_items to anon;

-- Admin (authenticated): semua tabel operasional, dibatasi RLS private.is_admin()
grant select, insert, update, delete on
  public.profiles, public.site_settings, public.cms_sections, public.pages, public.product_categories,
  public.products, public.portfolio_items, public.customers, public.suppliers, public.orders, public.order_items,
  public.quotations, public.quotation_items, public.purchase_orders, public.purchase_order_items,
  public.invoices, public.invoice_items, public.accounts, public.journal_entries, public.journal_lines, public.payments
to authenticated;
