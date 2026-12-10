-- Lista de espera v2: cidade, apps em que roda e maior dor (substitui e-mail e perguntas anteriores).
alter table public.waitlist_leads
  drop column if exists email,
  drop column if exists work_type,
  drop column if exists current_spend,
  add column if not exists city text check (city is null or char_length(city) between 2 and 100),
  add column if not exists apps text check (apps is null or char_length(apps) <= 200),
  add column if not exists pain text check (pain is null or char_length(pain) <= 120);

drop function if exists public.join_waitlist(text, text, text, text, text, text);

create or replace function public.join_waitlist(
  _name text, _whatsapp text, _city text, _apps text, _pain text, _source text default null
) returns text
language plpgsql security definer set search_path = public as $$
begin
  insert into public.waitlist_leads (name, whatsapp, city, apps, pain, source)
  values (btrim(_name), _whatsapp, btrim(_city), btrim(_apps), btrim(_pain), nullif(btrim(coalesce(_source, '')), ''))
  on conflict (whatsapp) do update set
    name = excluded.name, city = excluded.city, apps = excluded.apps, pain = excluded.pain;
  return 'ok';
end $$;

revoke all on function public.join_waitlist(text, text, text, text, text, text) from public;
grant execute on function public.join_waitlist(text, text, text, text, text, text) to anon, authenticated;
