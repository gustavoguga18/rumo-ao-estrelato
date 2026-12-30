create table if not exists public.jogadores (
  sala text not null check (char_length(sala) = 5),
  id text not null check (char_length(id) <= 16),
  dados jsonb not null check (pg_column_size(dados) < 2000),
  primary key (sala, id)
);
alter table public.jogadores enable row level security;
-- Jogo entre amigos, sem login: quem tiver a chave anon pode ler e alterar as salas.
create policy "salas abertas" on public.jogadores for all to anon using (true) with check (true);
grant select, insert, update, delete on public.jogadores to anon;
