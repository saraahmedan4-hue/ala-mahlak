-- على مهلك · 10 وجهات إضافية (لين)
-- شغّليه مرة وحدة من: Supabase > SQL Editor > New query > Run
-- يسمح بالبلاغات عن الوجهات الجديدة. ما يمسح ولا يغيّر أي بلاغ موجود.

alter table public.reports drop constraint if exists reports_place_check;
alter table public.reports add constraint reports_place_check
  check (place in (
    'pnu','kafd','rpark','blvd','museum',
    'kauh','kfmc','kfnl','faisaliah','ksu','nakheel','rgallery','masmak','murabba','salam'
  ));
