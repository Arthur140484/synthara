-- Characters table
create table if not exists public.characters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  prompt text not null,
  niche text not null default 'general',
  personality text not null default '',
  style text not null default 'Photorealistic',
  images jsonb not null default '[]',
  selected_image_url text,
  voice_id text,
  voice_name text,
  voice_preview_url text,
  status text not null default 'active' check (status in ('active', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Content pieces table
create table if not exists public.character_contents (
  id uuid primary key default gen_random_uuid(),
  character_id uuid not null references public.characters(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('reel', 'story', 'post', 'carousel', 'presentation')),
  script text not null,
  audio_url text,
  image_url text,
  video_url text,
  status text not null default 'pending' check (status in ('pending', 'processing', 'done', 'error')),
  metadata jsonb default '{}',
  created_at timestamptz not null default now()
);

-- RLS
alter table public.characters enable row level security;
alter table public.character_contents enable row level security;

create policy "Users manage own characters"
  on public.characters for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own content"
  on public.character_contents for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Auto updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger characters_updated_at
  before update on public.characters
  for each row execute function public.set_updated_at();
