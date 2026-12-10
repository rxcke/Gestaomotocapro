-- Contagem pública (só o número) para mostrar prova social na página de captura.
create or replace function public.waitlist_count() returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::integer from public.waitlist_leads;
$$;
revoke all on function public.waitlist_count() from public;
grant execute on function public.waitlist_count() to anon, authenticated;
