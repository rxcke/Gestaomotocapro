-- Lista de espera: interessados captados antes do lançamento.
create table if not exists public.waitlist_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  whatsapp text not null unique check (whatsapp ~ '^\+55[1-9]{2}9[0-9]{8}$'),
  email text check (email is null or (char_length(email) <= 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  work_type text check (work_type is null or char_length(work_type) <= 60),
  current_spend text check (current_spend is null or char_length(current_spend) <= 60),
  source text check (source is null or char_length(source) <= 100)
);

alter table public.waitlist_leads enable row level security;

-- Somente administradores leem; ninguém grava direto (só pela função abaixo).
create policy "admins read waitlist" on public.waitlist_leads
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));

create or replace function public.join_waitlist(
  _name text, _whatsapp text, _email text default null,
  _work_type text default null, _current_spend text default null, _source text default null
) returns text
language plpgsql security definer set search_path = public as $$
begin
  insert into public.waitlist_leads (name, whatsapp, email, work_type, current_spend, source)
  values (btrim(_name), _whatsapp, nullif(btrim(coalesce(_email, '')), ''),
          nullif(btrim(coalesce(_work_type, '')), ''), nullif(btrim(coalesce(_current_spend, '')), ''),
          nullif(btrim(coalesce(_source, '')), ''))
  on conflict (whatsapp) do update set
    name = excluded.name,
    email = coalesce(excluded.email, public.waitlist_leads.email),
    work_type = coalesce(excluded.work_type, public.waitlist_leads.work_type),
    current_spend = coalesce(excluded.current_spend, public.waitlist_leads.current_spend);
  return 'ok';
end $$;

revoke all on function public.join_waitlist(text, text, text, text, text, text) from public;
grant execute on function public.join_waitlist(text, text, text, text, text, text) to anon, authenticated;
