-- Hardening sesuai Supabase security advisor:
-- fungsi helper dipindah ke schema "private" (tidak terekspos lewat API),
-- dan search_path dikunci pada fungsi trigger.

create schema if not exists private;
grant usage on schema private to authenticated, anon;

alter function public.is_admin() set schema private;
alter function public.is_owner() set schema private;
alter function public.next_doc_number(text) set schema private;

revoke all on function private.is_admin() from public, anon;
revoke all on function private.is_owner() from public, anon;
grant execute on function private.is_admin() to authenticated;
grant execute on function private.is_owner() to authenticated;
-- next_doc_number dipakai sebagai default kolom nomor dokumen (dipanggil saat admin insert)
grant execute on function private.next_doc_number(text) to authenticated;

alter function private.next_doc_number(text) set search_path = public;
alter function public.touch_updated_at() set search_path = public;
alter function public.check_entry_balanced() set search_path = public;
