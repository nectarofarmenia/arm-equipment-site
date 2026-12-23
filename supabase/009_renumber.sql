-- 009: invoice numbers always follow the dates, with no gaps (Armen 2026-12-23).
-- Inside one client + reporting month the invoices are numbered #001, #002, … by date (start date, then end date,
-- then the order they were made). Adding, deleting or re-dating an invoice renumbers that month again.
-- Numbers freeze once any invoice of that month has gone to the hotel manager (status manager / approved / accountant):
-- Emma's answers and the accountant's papers refer to those numbers, so they must never shift under them.
-- Run once in Supabase → SQL editor.

create or replace function public.renumber_invoices(c text, m text) returns int
language plpgsql security definer set search_path = public as $$
declare n int := 0;
begin
  if c is null or m is null then return 0; end if;
  if exists (select 1 from public.invoices
             where client = c and coalesce(month, to_char(coalesce(end_date, start_date), 'YYYY-MM')) = m
               and status <> 'draft') then
    return -1;  -- frozen: already sent to the manager
  end if;
  with o as (
    select id, lpad(row_number() over (order by start_date nulls last, end_date nulls last, created_at, id)::text, 3, '0') as nn
    from public.invoices
    where client = c and coalesce(month, to_char(coalesce(end_date, start_date), 'YYYY-MM')) = m)
  update public.invoices i set num = o.nn from o where i.id = o.id and i.num is distinct from o.nn;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.invoices_renumber_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if pg_trigger_depth() > 1 then return null; end if;
  if tg_op in ('UPDATE','DELETE') then
    perform public.renumber_invoices(old.client, coalesce(old.month, to_char(coalesce(old.end_date, old.start_date), 'YYYY-MM')));
  end if;
  if tg_op in ('UPDATE','INSERT') then
    perform public.renumber_invoices(new.client, coalesce(new.month, to_char(coalesce(new.end_date, new.start_date), 'YYYY-MM')));
  end if;
  return null;
end $$;

drop trigger if exists invoices_renumber on public.invoices;
create trigger invoices_renumber after insert or delete or update of start_date, end_date, month, client, status
  on public.invoices for each row execute function public.invoices_renumber_trg();

revoke all on function public.renumber_invoices(text,text), public.invoices_renumber_trg() from public, anon, authenticated;
