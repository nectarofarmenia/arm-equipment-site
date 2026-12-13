-- READ ONLY: what happened to the Hilton October 2026 invoices (changes nothing).
-- Run in Supabase → SQL editor and send a screenshot of the result.
select num,
       to_char(start_date,'DD.MM') || coalesce('–' || to_char(nullif(end_date,start_date),'DD.MM'),'') as dates,
       (select sum((l->>'price')::numeric*(l->>'qty')::numeric) from jsonb_array_elements(lines) l) as total,
       status, to_char(created_at,'DD.MM HH24:MI') as created, to_char(updated_at,'DD.MM HH24:MI') as changed,
       right(coalesce(note,''),220) as last_note, gmail_id
from public.invoices
where client = 'Hilton' and coalesce(month, to_char(coalesce(end_date,start_date),'YYYY-MM')) = '2026-10'
order by nullif(regexp_replace(num,'\D','','g'),'')::int, id;
