-- 008: robot drafts take the first free invoice number of the month (same rule as the portal's «+ New invoice»).
-- Run once in Supabase → SQL editor.

-- a request email (Hilton staff) → draft invoice, not yet checked; one per email thread
create or replace function public.bot_add_request(secret text, p jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare gid text := 'req:' || (p->>'thread_id'); c text := coalesce(nullif(p->>'client',''), 'Hilton');
        m text := coalesce(p->>'month', to_char(nullif(p->>'start_date','')::date, 'YYYY-MM')); cur public.invoices%rowtype; n text;
begin
  perform public.bot_check(secret);
  if coalesce(p->>'thread_id','') = '' then raise exception 'thread_id_required'; end if;
  if jsonb_typeof(p->'lines') <> 'array' or jsonb_array_length(p->'lines') = 0 then raise exception 'lines_required'; end if;
  select * into cur from public.invoices where gmail_id = gid;
  if found then
    if cur.lines = p->'lines' and cur.start_date is not distinct from nullif(p->>'start_date','')::date then return 'same'; end if;
    if cur.checked or cur.status <> 'draft' then
      perform public.queue_notify('Փոփոխված պատվեր՝ հաշիվ #' || cur.num || ' (' || c || ')',
        'Պատվերի նամակում նոր փոփոխություն կա, բայց հաշիվ #' || cur.num || '-ն արդեն ստուգված է, ուստի չեմ փոխել։ Նայեք կայքում։' || E'\n\n' || coalesce(p->>'note',''));
      return 'locked';
    end if;
    update public.invoices set lines = p->'lines',
      start_date = coalesce(nullif(p->>'start_date','')::date, start_date), end_date = coalesce(nullif(p->>'end_date','')::date, end_date),
      month = coalesce(m, month), note = left(coalesce(p->>'note', note), 2000), updated_at = now()
    where id = cur.id;
    return 'updated:' || cur.num;
  end if;
  -- the first free number of the month: a deleted invoice leaves its number free and the next new invoice takes it (Armen 2026-12-13)
  select lpad(min(g)::text, 3, '0') into n from generate_series(1, 999) g
    where g not in (select nullif(regexp_replace(num, '\D', '', 'g'), '')::int from public.invoices
                    where client = c and coalesce(month, to_char(coalesce(end_date, start_date), 'YYYY-MM')) = m and regexp_replace(num, '\D', '', 'g') <> '');
  insert into public.invoices (num, client, start_date, end_date, month, lines, shares, status, note, gmail_id, checked)
  values (n, c, nullif(p->>'start_date','')::date, nullif(p->>'end_date','')::date, m, p->'lines',
          coalesce((select value from public.settings where key = 'shares'), '[]'), 'draft', left(coalesce(p->>'note',''), 2000), gid, false);
  return 'added:' || n;
end $$;

revoke all on function public.bot_add_request(text,jsonb) from public;
grant execute on function public.bot_add_request(text,jsonb), public.bot_run(text,jsonb), public.bot_settings(text) to anon, authenticated;
