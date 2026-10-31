-- Step 5 for Fathima Balika Muslim Maha Vidyalaya.
-- Tables, roles, and storage rules. This file has not been applied.
-- Do not put a service-role key in this file or in the website.
-- Run it later in the Supabase SQL editor, after signup is switched off
-- in the Auth dashboard. Then promote the developer profile as described
-- in docs/database.md.

create extension if not exists pgcrypto;
create extension if not exists pg_trgm with schema extensions;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'content_manager'
    check (role in ('super_admin', 'content_manager')),
  display_name text not null,
  created_at timestamptz not null default now()
);

create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  type text not null
    check (type in ('page', 'news', 'notice', 'event', 'gallery', 'download')),
  notice_number text,
  category text,
  expires_at timestamptz,
  starts_at timestamptz,
  ends_at timestamptz,
  album_date date,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at >= starts_at),
  check (type = 'notice' or expires_at is null),
  check (type = 'event' or starts_at is null),
  check (type = 'gallery' or album_date is null)
);

create table public.content_translations (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.content_items (id) on delete cascade,
  item_type text not null
    check (item_type in ('page', 'news', 'notice', 'event', 'gallery', 'download')),
  locale text not null check (locale in ('en', 'si', 'ta')),
  title text not null,
  slug text not null,
  summary text,
  body text,
  venue text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'unpublished', 'withdrawn')),
  published_at timestamptz,
  approval_note text,
  updated_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (item_id, locale),
  unique (item_type, locale, slug),
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table public.assets (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.content_items (id) on delete cascade,
  translation_id uuid references public.content_translations (id) on delete cascade,
  storage_path text not null unique,
  mime_type text not null
    check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'application/pdf')),
  byte_size integer not null check (byte_size > 0),
  original_name text not null,
  width integer,
  height integer,
  sort_order integer not null default 0,
  credit text,
  alt_text text,
  public_read boolean not null default false,
  created_at timestamptz not null default now(),
  check (
    (mime_type = 'application/pdf' and byte_size <= 15728640)
    or (mime_type <> 'application/pdf' and byte_size <= 5242880)
  ),
  check (storage_path ~ '^items/[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp|pdf)$')
);

create table public.asset_texts (
  asset_id uuid not null references public.assets (id) on delete cascade,
  locale text not null check (locale in ('en', 'si', 'ta')),
  caption text,
  alt_text text,
  primary key (asset_id, locale)
);

create table public.facts (
  id uuid primary key default gen_random_uuid(),
  value_text text not null,
  sort_order integer not null default 0,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'unpublished', 'withdrawn')),
  published_at timestamptz,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.fact_translations (
  fact_id uuid not null references public.facts (id) on delete cascade,
  locale text not null check (locale in ('en', 'si', 'ta')),
  label text not null,
  primary key (fact_id, locale)
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null,
  locale text not null check (locale in ('en', 'si', 'ta')),
  handled_at timestamptz
);

create table public.audit_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null
    check (action in (
      'create', 'publish', 'unpublish', 'correct', 'withdraw', 'role_change'
    )),
  entity_type text not null,
  entity_id uuid,
  locale text,
  summary text not null
);

create index content_items_type_idx on public.content_items (type, expires_at, starts_at);
create index content_translations_status_idx on public.content_translations (status, locale);
create index content_translations_title_trgm on public.content_translations using gin (title extensions.gin_trgm_ops);
create index assets_item_idx on public.assets (item_id);

-- ---------------------------------------------------------------------------
-- Role helpers. Default profile role is never super_admin.
-- ---------------------------------------------------------------------------

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'super_admin'
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('super_admin', 'content_manager')
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role, display_name)
  values (
    new.id,
    'content_manager',
    coalesce(split_part(new.email, '@', 1), 'staff')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Audit. Clients cannot write this table. Triggers can.
-- ---------------------------------------------------------------------------

create or replace function public.write_audit(
  p_action text,
  p_entity_type text,
  p_entity_id uuid,
  p_locale text,
  p_summary text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.audit_log (actor_id, action, entity_type, entity_id, locale, summary)
  values (auth.uid(), p_action, p_entity_type, p_entity_id, p_locale, p_summary);
end;
$$;

create or replace function public.audit_translation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_action text;
begin
  if tg_op = 'INSERT' then
    perform public.write_audit(
      'create', 'content_translation', new.id, new.locale,
      new.item_type || ' / ' || new.locale || ' / ' || new.title
    );
    return new;
  end if;

  if new.status is distinct from old.status then
    v_action := case new.status
      when 'published' then 'publish'
      when 'withdrawn' then 'withdraw'
      else 'unpublish'
    end;
    perform public.write_audit(
      v_action, 'content_translation', new.id, new.locale,
      old.status || ' -> ' || new.status || ' / ' || new.title
    );
  elsif new.title is distinct from old.title
     or new.summary is distinct from old.summary
     or new.body is distinct from old.body
     or new.slug is distinct from old.slug
     or new.venue is distinct from old.venue
     or new.approval_note is distinct from old.approval_note then
    perform public.write_audit(
      'correct', 'content_translation', new.id, new.locale,
      'corrected / ' || new.title
    );
  end if;
  return new;
end;
$$;

create or replace function public.audit_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    perform public.write_audit(
      'role_change', 'profile', new.id, null,
      old.role || ' -> ' || new.role
    );
  end if;
  return new;
end;
$$;

create or replace function public.block_audit_change()
returns trigger
language plpgsql
as $$
begin
  raise exception 'audit_log is append-only';
end;
$$;

-- ---------------------------------------------------------------------------
-- Content integrity and file visibility
-- ---------------------------------------------------------------------------

create or replace function public.prepare_content_item()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, auth.uid());
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.prepare_translation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_type text;
begin
  if tg_op = 'UPDATE' then
    new.item_id := old.item_id;
    new.locale := old.locale;
  end if;
  select type into v_type from public.content_items where id = new.item_id;
  if v_type is null then
    raise exception 'content item not found';
  end if;
  new.item_type := v_type;
  if tg_op = 'UPDATE' and v_type = 'page' then
    new.slug := old.slug;
  end if;
  if v_type <> 'event' then
    new.venue := null;
  end if;
  if tg_op = 'UPDATE' and new.status = 'published' and old.status is distinct from 'published' then
    new.published_at := now();
  elsif tg_op = 'INSERT' and new.status = 'published' then
    new.published_at := coalesce(new.published_at, now());
  end if;
  new.updated_by := coalesce(auth.uid(), new.updated_by);
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.translation_is_published(p_translation_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.content_translations
    where id = p_translation_id and status = 'published'
  );
$$;

create or replace function public.item_has_published_translation(p_item_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.content_translations
    where item_id = p_item_id and status = 'published'
  );
$$;

create or replace function public.prepare_asset()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_parent uuid;
begin
  if new.translation_id is not null then
    select item_id into v_parent
    from public.content_translations
    where id = new.translation_id;
    if v_parent is null or v_parent <> new.item_id then
      raise exception 'asset translation does not belong to this item';
    end if;
    new.public_read := public.translation_is_published(new.translation_id);
  else
    new.public_read := public.item_has_published_translation(new.item_id);
  end if;
  return new;
end;
$$;

create or replace function public.refresh_item_assets()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.assets
  set sort_order = sort_order
  where item_id = coalesce(new.item_id, old.item_id);
  return null;
end;
$$;

create or replace function public.prepare_fact()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if tg_op = 'INSERT' and new.status = 'published' then
    new.published_at := coalesce(new.published_at, now());
  elsif tg_op = 'UPDATE' and new.status = 'published' and old.status is distinct from 'published' then
    new.published_at := now();
  end if;
  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, auth.uid());
  end if;
  return new;
end;
$$;

create or replace function public.protect_inquiry()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null then
    new.name := old.name;
    new.email := old.email;
    new.message := old.message;
    new.locale := old.locale;
    new.created_at := old.created_at;
    new.id := old.id;
  end if;
  return new;
end;
$$;

create or replace function public.submit_inquiry(
  p_name text,
  p_email text,
  p_message text,
  p_locale text,
  p_company text default ''
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
  v_email text := lower(btrim(coalesce(p_email, '')));
begin
  -- A filled honeypot is dropped quietly. Targets below are brakes, not a
  -- school decision: 3 messages per email each hour, 30 messages a minute.
  if length(btrim(coalesce(p_company, ''))) > 0 then
    return null;
  end if;
  if length(btrim(coalesce(p_name, ''))) = 0
     or length(btrim(coalesce(p_message, ''))) = 0
     or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
     or p_locale not in ('en', 'si', 'ta')
     or length(p_name) > 200
     or length(p_message) > 4000
     or length(v_email) > 320 then
    raise exception 'inquiry could not be saved';
  end if;
  if (
    select count(*) from public.inquiries
    where lower(email) = v_email
      and created_at > now() - interval '1 hour'
  ) >= 3
  or (
    select count(*) from public.inquiries
    where created_at > now() - interval '1 minute'
  ) >= 30 then
    raise exception 'inquiry could not be saved';
  end if;

  insert into public.inquiries (name, email, message, locale)
  values (btrim(p_name), v_email, btrim(p_message), p_locale)
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.asset_path_is_public(object_name text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.assets a
    where a.storage_path = object_name
      and a.public_read
      and (
        (a.translation_id is not null and public.translation_is_published(a.translation_id))
        or (a.translation_id is null and public.item_has_published_translation(a.item_id))
      )
  );
$$;

drop trigger if exists profiles_audit_role on public.profiles;
create trigger profiles_audit_role
  after update of role on public.profiles
  for each row execute function public.audit_role_change();

drop trigger if exists content_items_prepare on public.content_items;
create trigger content_items_prepare
  before insert or update on public.content_items
  for each row execute function public.prepare_content_item();

drop trigger if exists translations_prepare on public.content_translations;
create trigger translations_prepare
  before insert or update on public.content_translations
  for each row execute function public.prepare_translation();

drop trigger if exists translations_audit on public.content_translations;
create trigger translations_audit
  after insert or update on public.content_translations
  for each row execute function public.audit_translation();

drop trigger if exists translations_refresh_assets_write on public.content_translations;
create trigger translations_refresh_assets_write
  after insert or update of status on public.content_translations
  for each row execute function public.refresh_item_assets();

drop trigger if exists translations_refresh_assets_delete on public.content_translations;
create trigger translations_refresh_assets_delete
  after delete on public.content_translations
  for each row execute function public.refresh_item_assets();

drop trigger if exists assets_prepare on public.assets;
create trigger assets_prepare
  before insert or update on public.assets
  for each row execute function public.prepare_asset();

drop trigger if exists facts_prepare on public.facts;
create trigger facts_prepare
  before insert or update on public.facts
  for each row execute function public.prepare_fact();

drop trigger if exists inquiries_protect on public.inquiries;
create trigger inquiries_protect
  before update on public.inquiries
  for each row execute function public.protect_inquiry();

drop trigger if exists audit_block_update on public.audit_log;
create trigger audit_block_update
  before update or delete on public.audit_log
  for each row execute function public.block_audit_change();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- Reviewed 31 October 2026. Not applied to a live database.
-- Anonymous readers get published rows only.
-- approval_note, updated_by, and created_by are omitted from the anonymous
-- column lists. prepare_asset sets public_read; a client cannot force it.
-- Storage reads still require asset_path_is_public, so a guessed draft path
-- stays closed. The last super admin cannot be demoted from here.
-- Signup still has to be switched off in the Auth dashboard. SQL cannot do that.
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.content_items enable row level security;
alter table public.content_translations enable row level security;
alter table public.assets enable row level security;
alter table public.asset_texts enable row level security;
alter table public.facts enable row level security;
alter table public.fact_translations enable row level security;
alter table public.inquiries enable row level security;
alter table public.audit_log enable row level security;

revoke all on public.profiles from anon, authenticated;
revoke all on public.content_items from anon, authenticated;
revoke all on public.content_translations from anon, authenticated;
revoke all on public.assets from anon, authenticated;
revoke all on public.asset_texts from anon, authenticated;
revoke all on public.facts from anon, authenticated;
revoke all on public.fact_translations from anon, authenticated;
revoke all on public.inquiries from anon, authenticated;
revoke all on public.audit_log from anon, authenticated;

grant select, update on public.profiles to authenticated;
grant select, insert, update on public.content_items to authenticated;
grant select, insert, update on public.content_translations to authenticated;
grant select, insert, update, delete on public.assets to authenticated;
grant select, insert, update, delete on public.asset_texts to authenticated;
grant select, insert, update on public.facts to authenticated;
grant select, insert, update, delete on public.fact_translations to authenticated;
grant select, update on public.inquiries to authenticated;
grant select on public.audit_log to authenticated;

grant select (
  id, type, notice_number, category, expires_at, starts_at, ends_at, album_date, created_at, updated_at
) on public.content_items to anon;
grant select (
  id, item_id, item_type, locale, title, slug, summary, body, venue, status, published_at, created_at, updated_at
) on public.content_translations to anon;
grant select on public.assets to anon;
grant select on public.asset_texts to anon;
grant select (id, value_text, sort_order, status, published_at, created_at) on public.facts to anon;
grant select on public.fact_translations to anon;

revoke all on function public.is_super_admin() from public;
revoke all on function public.is_staff() from public;
revoke all on function public.write_audit(text, text, uuid, text, text) from public;
revoke all on function public.submit_inquiry(text, text, text, text, text) from public;
revoke all on function public.asset_path_is_public(text) from public;
revoke all on function public.handle_new_user() from public;
revoke all on function public.audit_translation() from public;
revoke all on function public.audit_role_change() from public;
revoke all on function public.block_audit_change() from public;
revoke all on function public.prepare_content_item() from public;
revoke all on function public.prepare_translation() from public;
revoke all on function public.prepare_asset() from public;
revoke all on function public.refresh_item_assets() from public;
revoke all on function public.prepare_fact() from public;
revoke all on function public.protect_inquiry() from public;
revoke all on function public.translation_is_published(uuid) from public;
revoke all on function public.item_has_published_translation(uuid) from public;
grant execute on function public.is_super_admin() to authenticated;
grant execute on function public.is_staff() to authenticated;
grant execute on function public.submit_inquiry(text, text, text, text, text) to anon, authenticated;
grant execute on function public.asset_path_is_public(text) to anon, authenticated;
grant execute on function public.translation_is_published(uuid) to anon, authenticated;
grant execute on function public.item_has_published_translation(uuid) to anon, authenticated;

create or replace function public.guard_last_super_admin()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if old.role = 'super_admin' and new.role is distinct from 'super_admin' then
    if (
      select count(*)
      from public.profiles
      where role = 'super_admin'
        and id <> old.id
    ) < 1 then
      raise exception 'the only super admin cannot be demoted';
    end if;
  end if;
  return new;
end;
$$;

revoke all on function public.guard_last_super_admin() from public;

drop trigger if exists profiles_guard_last_admin on public.profiles;
create trigger profiles_guard_last_admin
  before update of role on public.profiles
  for each row execute function public.guard_last_super_admin();

-- Profiles: a person reads their own row. Only a super admin changes roles.
create policy profiles_select on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_super_admin());

create policy profiles_update on public.profiles
  for update to authenticated
  using (public.is_super_admin())
  with check (public.is_super_admin() and role in ('super_admin', 'content_manager'));

-- No insert or delete policy: profiles are created by the auth trigger.
-- There is no client path that sets super_admin.

create policy items_public_select on public.content_items
  for select to anon
  using (public.item_has_published_translation(id));

create policy items_staff_select on public.content_items
  for select to authenticated
  using (public.is_staff());

create policy items_staff_write on public.content_items
  for insert to authenticated
  with check (public.is_staff());

create policy items_staff_update on public.content_items
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy translations_public_select on public.content_translations
  for select to anon
  using (status = 'published');

create policy translations_staff_select on public.content_translations
  for select to authenticated
  using (public.is_staff());

create policy translations_staff_insert on public.content_translations
  for insert to authenticated
  with check (public.is_staff() and status in ('draft', 'published', 'unpublished', 'withdrawn'));

create policy translations_staff_update on public.content_translations
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy assets_public_select on public.assets
  for select to anon
  using (
    public_read
    and (
      (translation_id is not null and public.translation_is_published(translation_id))
      or (translation_id is null and public.item_has_published_translation(item_id))
    )
  );

create policy assets_staff_all on public.assets
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy asset_texts_public_select on public.asset_texts
  for select to anon
  using (
    exists (
      select 1
      from public.assets a
      join public.content_translations t on t.item_id = a.item_id
      where a.id = asset_texts.asset_id
        and t.locale = asset_texts.locale
        and t.status = 'published'
    )
  );

create policy asset_texts_staff_all on public.asset_texts
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy facts_public_select on public.facts
  for select to anon
  using (status = 'published');

create policy facts_staff_select on public.facts
  for select to authenticated
  using (public.is_staff());

create policy facts_staff_insert on public.facts
  for insert to authenticated
  with check (public.is_staff());

create policy facts_staff_update on public.facts
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy fact_translations_public_select on public.fact_translations
  for select to anon
  using (
    exists (
      select 1 from public.facts f
      where f.id = fact_translations.fact_id and f.status = 'published'
    )
  );

create policy fact_translations_staff_all on public.fact_translations
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- The public inserts only through submit_inquiry. No select for anon.
create policy inquiries_staff_select on public.inquiries
  for select to authenticated
  using (public.is_staff());

create policy inquiries_staff_update on public.inquiries
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy audit_select on public.audit_log
  for select to authenticated
  using (
    public.is_super_admin()
    or (public.is_staff() and action <> 'role_change')
  );

-- ---------------------------------------------------------------------------
-- Private bucket. A guessed path is not enough.
-- Picture cap 5 MB. PDF cap 15 MB. These caps are targets, not a school ruling.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'school-media',
  'school-media',
  false,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists school_media_public_read on storage.objects;
create policy school_media_public_read on storage.objects
  for select to anon
  using (
    bucket_id = 'school-media'
    and public.asset_path_is_public(name)
  );

drop policy if exists school_media_staff_read on storage.objects;
create policy school_media_staff_read on storage.objects
  for select to authenticated
  using (bucket_id = 'school-media' and public.is_staff());

drop policy if exists school_media_staff_insert on storage.objects;
create policy school_media_staff_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'school-media'
    and public.is_staff()
    and name ~ '^items/[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp|pdf)$'
  );

drop policy if exists school_media_staff_update on storage.objects;
create policy school_media_staff_update on storage.objects
  for update to authenticated
  using (bucket_id = 'school-media' and public.is_staff())
  with check (
    bucket_id = 'school-media'
    and public.is_staff()
    and name ~ '^items/[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp|pdf)$'
  );

drop policy if exists school_media_staff_delete on storage.objects;
create policy school_media_staff_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'school-media' and public.is_staff());

-- ---------------------------------------------------------------------------
-- Views. security_invoker so the row policies above still apply.
-- ---------------------------------------------------------------------------

create or replace view public.public_search
with (security_invoker = true) as
select
  t.id,
  i.type,
  t.locale,
  t.slug,
  t.title,
  t.summary,
  t.published_at
from public.content_translations t
join public.content_items i on i.id = t.item_id
where t.status = 'published';

create or replace view public.current_notices
with (security_invoker = true) as
select
  t.id,
  t.item_id,
  t.item_type,
  t.locale,
  t.title,
  t.slug,
  t.summary,
  t.body,
  t.venue,
  t.status,
  t.published_at,
  i.notice_number,
  i.category,
  i.expires_at
from public.content_translations t
join public.content_items i on i.id = t.item_id
where i.type = 'notice'
  and t.status = 'published'
  and (i.expires_at is null or i.expires_at > now());

create or replace view public.archived_notices
with (security_invoker = true) as
select
  t.id,
  t.item_id,
  t.item_type,
  t.locale,
  t.title,
  t.slug,
  t.summary,
  t.body,
  t.venue,
  t.status,
  t.published_at,
  i.notice_number,
  i.category,
  i.expires_at
from public.content_translations t
join public.content_items i on i.id = t.item_id
where i.type = 'notice'
  and t.status = 'published'
  and i.expires_at is not null
  and i.expires_at <= now();

grant select on public.public_search to anon, authenticated;
grant select on public.current_notices to anon, authenticated;
grant select on public.archived_notices to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Draft page slots. English titles are menu labels, not school facts.
-- Body stays empty. Status stays draft, so nothing here is public.
-- Sinhala and Tamil are left missing on purpose.
-- ---------------------------------------------------------------------------

insert into public.content_items (id, type)
values
  ('10000000-0000-4000-8000-000000000001', 'page'),
  ('10000000-0000-4000-8000-000000000002', 'page'),
  ('10000000-0000-4000-8000-000000000003', 'page'),
  ('10000000-0000-4000-8000-000000000004', 'page'),
  ('10000000-0000-4000-8000-000000000005', 'page'),
  ('10000000-0000-4000-8000-000000000006', 'page'),
  ('10000000-0000-4000-8000-000000000007', 'page'),
  ('10000000-0000-4000-8000-000000000008', 'page'),
  ('10000000-0000-4000-8000-000000000009', 'page'),
  ('10000000-0000-4000-8000-000000000010', 'page'),
  ('10000000-0000-4000-8000-000000000011', 'page'),
  ('10000000-0000-4000-8000-000000000012', 'page'),
  ('10000000-0000-4000-8000-000000000013', 'page'),
  ('10000000-0000-4000-8000-000000000014', 'page'),
  ('10000000-0000-4000-8000-000000000015', 'page'),
  ('10000000-0000-4000-8000-000000000016', 'page'),
  ('10000000-0000-4000-8000-000000000017', 'page'),
  ('10000000-0000-4000-8000-000000000018', 'page'),
  ('10000000-0000-4000-8000-000000000019', 'page'),
  ('10000000-0000-4000-8000-000000000020', 'page'),
  ('10000000-0000-4000-8000-000000000021', 'page')
on conflict (id) do nothing;

insert into public.content_translations (item_id, item_type, locale, title, slug, status)
values
  ('10000000-0000-4000-8000-000000000001', 'page', 'en', 'School profile', 'about', 'draft'),
  ('10000000-0000-4000-8000-000000000002', 'page', 'en', 'History', 'history', 'draft'),
  ('10000000-0000-4000-8000-000000000003', 'page', 'en', 'Vision and mission', 'vision', 'draft'),
  ('10000000-0000-4000-8000-000000000004', 'page', 'en', 'Principal''s message', 'principal', 'draft'),
  ('10000000-0000-4000-8000-000000000005', 'page', 'en', 'School identity', 'identity', 'draft'),
  ('10000000-0000-4000-8000-000000000006', 'page', 'en', 'Academics', 'academics', 'draft'),
  ('10000000-0000-4000-8000-000000000007', 'page', 'en', 'Grades and subjects', 'grades', 'draft'),
  ('10000000-0000-4000-8000-000000000008', 'page', 'en', 'Language mediums', 'mediums', 'draft'),
  ('10000000-0000-4000-8000-000000000009', 'page', 'en', 'Examination information', 'examinations', 'draft'),
  ('10000000-0000-4000-8000-000000000010', 'page', 'en', 'Learning resources', 'resources', 'draft'),
  ('10000000-0000-4000-8000-000000000011', 'page', 'en', 'Student life', 'student-life', 'draft'),
  ('10000000-0000-4000-8000-000000000012', 'page', 'en', 'Sports', 'sports', 'draft'),
  ('10000000-0000-4000-8000-000000000013', 'page', 'en', 'Clubs and societies', 'clubs', 'draft'),
  ('10000000-0000-4000-8000-000000000014', 'page', 'en', 'Achievements', 'achievements', 'draft'),
  ('10000000-0000-4000-8000-000000000015', 'page', 'en', 'Activities', 'activities', 'draft'),
  ('10000000-0000-4000-8000-000000000016', 'page', 'en', 'School community', 'community', 'draft'),
  ('10000000-0000-4000-8000-000000000017', 'page', 'en', 'Staff', 'staff', 'draft'),
  ('10000000-0000-4000-8000-000000000018', 'page', 'en', 'Old Girls'' Association', 'oga', 'draft'),
  ('10000000-0000-4000-8000-000000000019', 'page', 'en', 'School development', 'development', 'draft'),
  ('10000000-0000-4000-8000-000000000020', 'page', 'en', 'Contact', 'contact', 'draft'),
  ('10000000-0000-4000-8000-000000000021', 'page', 'en', 'Privacy', 'privacy', 'draft')
on conflict (item_type, locale, slug) do nothing;
