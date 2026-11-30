-- NEOPAD STUDIO blog foundation
-- Review and apply manually after confirming the live Supabase baseline.
-- This file is intentionally NOT executed by the application or deployment.

begin;

create extension if not exists pgcrypto;

create table if not exists public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_categories_name_nonempty check (length(trim(name)) > 0),
  constraint blog_categories_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table if not exists public.blog_authors (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid unique references public.profiles(id) on delete set null,
  display_name text not null,
  slug text not null unique,
  bio text,
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_authors_name_nonempty check (length(trim(display_name)) > 0),
  constraint blog_authors_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.blog_authors(id) on delete restrict,
  category_id uuid references public.blog_categories(id) on delete set null,
  title text not null,
  slug text not null unique,
  excerpt text,
  content jsonb not null default '{"blocks":[]}'::jsonb,
  cover_image_url text,
  status text not null default 'draft',
  is_featured boolean not null default false,
  published_at timestamptz,
  scheduled_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_posts_title_nonempty check (length(trim(title)) > 0),
  constraint blog_posts_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint blog_posts_status_check check (status in ('draft', 'in_review', 'scheduled', 'published', 'archived')),
  constraint blog_posts_content_object check (jsonb_typeof(content) = 'object'),
  constraint blog_posts_publish_time_check check (
    status <> 'published' or published_at is not null
  ),
  constraint blog_posts_schedule_time_check check (
    status <> 'scheduled' or scheduled_at is not null
  )
);

create table if not exists public.blog_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.blog_posts(id) on delete cascade,
  parent_id uuid references public.blog_comments(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  display_name text not null,
  body text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_comments_name_nonempty check (length(trim(display_name)) > 0),
  constraint blog_comments_body_length check (length(trim(body)) between 2 and 3000),
  constraint blog_comments_status_check check (status in ('pending', 'approved', 'rejected', 'spam'))
);

create table if not exists public.blog_comment_contacts (
  comment_id uuid primary key references public.blog_comments(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now(),
  constraint blog_comment_contacts_email_nonempty check (length(trim(email)) > 3)
);

create table if not exists public.blog_analytics (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.blog_posts(id) on delete cascade,
  event_date date not null default current_date,
  views integer not null default 0,
  unique_views integer not null default 0,
  referrals jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint blog_analytics_views_nonnegative check (views >= 0 and unique_views >= 0),
  constraint blog_analytics_referrals_object check (jsonb_typeof(referrals) = 'object'),
  unique (post_id, event_date)
);

create index if not exists blog_posts_status_published_idx
  on public.blog_posts(status, published_at desc);
create index if not exists blog_posts_category_idx on public.blog_posts(category_id);
create index if not exists blog_posts_author_idx on public.blog_posts(author_id);
create index if not exists blog_posts_scheduled_idx
  on public.blog_posts(scheduled_at) where status = 'scheduled';
create index if not exists blog_comments_post_status_created_idx
  on public.blog_comments(post_id, status, created_at desc);
create index if not exists blog_comments_parent_idx on public.blog_comments(parent_id);
create index if not exists blog_analytics_event_date_idx on public.blog_analytics(event_date desc);

alter table public.blog_categories enable row level security;
alter table public.blog_authors enable row level security;
alter table public.blog_posts enable row level security;
alter table public.blog_comments enable row level security;
alter table public.blog_comment_contacts enable row level security;
alter table public.blog_analytics enable row level security;

-- Public content reads.
drop policy if exists blog_categories_public_read on public.blog_categories;
create policy blog_categories_public_read on public.blog_categories
  for select to anon, authenticated using (is_active = true or public.is_studio_admin());

drop policy if exists blog_authors_public_read on public.blog_authors;
create policy blog_authors_public_read on public.blog_authors
  for select to anon, authenticated using (is_active = true or public.is_studio_admin());

drop policy if exists blog_posts_public_read_published on public.blog_posts;
create policy blog_posts_public_read_published on public.blog_posts
  for select to anon, authenticated
  using (status = 'published' and published_at <= now() or public.is_studio_admin());

-- Editorial operations are admin-only in this first release.
drop policy if exists blog_categories_admin_all on public.blog_categories;
create policy blog_categories_admin_all on public.blog_categories
  for all to authenticated using (public.is_studio_admin()) with check (public.is_studio_admin());

drop policy if exists blog_authors_admin_all on public.blog_authors;
create policy blog_authors_admin_all on public.blog_authors
  for all to authenticated using (public.is_studio_admin()) with check (public.is_studio_admin());

drop policy if exists blog_posts_admin_all on public.blog_posts;
create policy blog_posts_admin_all on public.blog_posts
  for all to authenticated using (public.is_studio_admin()) with check (public.is_studio_admin());

-- Comments are hidden until approved. The two insert policies prevent user_id spoofing.
drop policy if exists blog_comments_public_read_approved on public.blog_comments;
create policy blog_comments_public_read_approved on public.blog_comments
  for select to anon, authenticated
  using (
    status = 'approved'
    and exists (
      select 1 from public.blog_posts p
      where p.id = post_id and p.status = 'published' and p.published_at <= now()
    )
  );

drop policy if exists blog_comments_anon_insert_pending on public.blog_comments;
create policy blog_comments_anon_insert_pending on public.blog_comments
  for insert to anon
  with check (
    status = 'pending' and user_id is null
    and exists (
      select 1 from public.blog_posts p
      where p.id = post_id and p.status = 'published' and p.published_at <= now()
    )
  );

drop policy if exists blog_comments_authenticated_insert_pending on public.blog_comments;
create policy blog_comments_authenticated_insert_pending on public.blog_comments
  for insert to authenticated
  with check (
    status = 'pending' and (user_id is null or user_id = auth.uid())
    and exists (
      select 1 from public.blog_posts p
      where p.id = post_id and p.status = 'published' and p.published_at <= now()
    )
  );

drop policy if exists blog_comments_admin_all on public.blog_comments;
create policy blog_comments_admin_all on public.blog_comments
  for all to authenticated using (public.is_studio_admin()) with check (public.is_studio_admin());

drop policy if exists blog_comment_contacts_admin_only on public.blog_comment_contacts;
create policy blog_comment_contacts_admin_only on public.blog_comment_contacts
  for all to authenticated using (public.is_studio_admin()) with check (public.is_studio_admin());

drop policy if exists blog_analytics_admin_read on public.blog_analytics;
create policy blog_analytics_admin_read on public.blog_analytics
  for select to authenticated using (public.is_studio_admin());

grant select on public.blog_categories, public.blog_authors, public.blog_posts, public.blog_comments to anon, authenticated;
grant insert on public.blog_comments to anon, authenticated;
grant select, insert, update, delete on public.blog_categories, public.blog_authors, public.blog_posts, public.blog_comments to authenticated;
grant select on public.blog_comment_contacts, public.blog_analytics to authenticated;
grant select, insert, update, delete on public.blog_categories, public.blog_authors, public.blog_posts,
  public.blog_comments, public.blog_comment_contacts, public.blog_analytics to service_role;

-- New, separate public-media bucket. Existing project-briefs storage remains untouched.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-media', 'blog-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists blog_media_public_read on storage.objects;
create policy blog_media_public_read on storage.objects
  for select to anon, authenticated using (bucket_id = 'blog-media');

drop policy if exists blog_media_admin_insert on storage.objects;
create policy blog_media_admin_insert on storage.objects
  for insert to authenticated
  with check (bucket_id = 'blog-media' and public.is_studio_admin());

drop policy if exists blog_media_admin_update on storage.objects;
create policy blog_media_admin_update on storage.objects
  for update to authenticated
  using (bucket_id = 'blog-media' and public.is_studio_admin())
  with check (bucket_id = 'blog-media' and public.is_studio_admin());

drop policy if exists blog_media_admin_delete on storage.objects;
create policy blog_media_admin_delete on storage.objects
  for delete to authenticated using (bucket_id = 'blog-media' and public.is_studio_admin());

commit;
