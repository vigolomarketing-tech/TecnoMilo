-- TecnoMilo: tabla de productos para el panel de administración.
-- Correr en Supabase > SQL Editor. Después crear el usuario del dueño en Authentication > Users
-- y pegar la URL y la anon key en CONFIG.supabase (data.js).

create table if not exists productos (
  id text primary key,
  nombre text not null,
  descripcion text default '',
  tags text[] default '{}',
  extras text[] default '{}',
  fotos text[] default '{}',
  ficha text,
  ancho int, alto int, prof int,
  precio int not null,
  visible boolean default true,
  destacado boolean default false,
  orden int default 0
);

alter table productos enable row level security;
create policy "lectura publica" on productos for select using (visible or auth.role() = 'authenticated');
create policy "dueño escribe" on productos for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('fotos', 'fotos', true) on conflict do nothing;
create policy "fotos publicas" on storage.objects for select using (bucket_id = 'fotos');
create policy "dueño sube fotos" on storage.objects for insert to authenticated with check (bucket_id = 'fotos');
