create table if not exists public.connect_member_reviews (
  id uuid primary key default gen_random_uuid(),
  reviewer_id uuid not null references auth.users(id) on delete cascade,
  reviewed_user_id uuid not null references auth.users(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  comment text not null default '' check (char_length(comment) <= 500),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  constraint connect_member_reviews_not_self check (reviewer_id <> reviewed_user_id),
  constraint connect_member_reviews_one_per_pair unique (reviewer_id, reviewed_user_id)
);

create index if not exists connect_member_reviews_public_idx
  on public.connect_member_reviews (reviewed_user_id, status, created_at desc);

alter table public.connect_member_reviews enable row level security;
grant select, insert on public.connect_member_reviews to authenticated;

create policy "Members can read approved reviews and their own submissions"
  on public.connect_member_reviews for select to authenticated
  using (status = 'approved' or reviewer_id = (select auth.uid()));

create policy "Only mutual contacts can submit a review"
  on public.connect_member_reviews for insert to authenticated
  with check (
    reviewer_id = (select auth.uid())
    and reviewer_id <> reviewed_user_id
    and exists (
      select 1 from public.messages m
      where m.sender_id = (select auth.uid()) and m.recipient_id = reviewed_user_id
    )
    and exists (
      select 1 from public.messages m
      where m.sender_id = reviewed_user_id and m.recipient_id = (select auth.uid())
    )
  );

create table if not exists public.connect_member_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reported_user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('harassment','fake_profile','scam','threats','hate','other')),
  details text not null default '' check (char_length(details) <= 1000),
  status text not null default 'pending' check (status in ('pending','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now(),
  constraint connect_member_reports_not_self check (reporter_id <> reported_user_id)
);

create index if not exists connect_member_reports_queue_idx
  on public.connect_member_reports (status, created_at);

alter table public.connect_member_reports enable row level security;
grant select, insert on public.connect_member_reports to authenticated;

create policy "Members can submit reports about other accounts"
  on public.connect_member_reports for insert to authenticated
  with check (reporter_id = (select auth.uid()) and reporter_id <> reported_user_id);

create policy "Members can read only their own reports"
  on public.connect_member_reports for select to authenticated
  using (reporter_id = (select auth.uid()));