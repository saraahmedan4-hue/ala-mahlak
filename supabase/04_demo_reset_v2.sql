-- على مهلك · زر إعادة الديمو (نسخة 2) (لين)
-- شغّليه مرة وحدة من: Supabase > SQL Editor > New query > Run
-- يحدّث زر إعادة الديمو: يرجّع الخمسة الأصلية + 3 بلاغات للوجهات الجديدة. المتحف وجامعة الأميرة نورة بدون بلاغات.

create or replace function public.reset_demo()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.reports where true;
  insert into public.reports (place, issue, severity, status, authority, merged, title_ar, title_en, checks) values
  ('rpark','ramp','high','confirmed','sidewalk',4,'منحدر البوابة 3 مسدود بسيارة','Gate 3 ramp blocked by a car','{presence,second}'),
  ('rpark','door','medium','pending','building',1,'المدخل المخصص مقفل','Accessible entrance locked','{presence}'),
  ('rpark','elevator','medium','pending','building',2,'مصعد المواقف يتوقف','Parking elevator keeps stopping','{presence}'),
  ('blvd','ramp','medium','temporary','sidewalk',3,'حاجز صيانة عند المنحدر','Maintenance barrier at the ramp','{presence,behavior}'),
  ('blvd','door','medium','pending','building',1,'الباب الآلي ما يفتح','Automatic door won''t open','{presence}'),
  ('faisaliah','elevator','medium','pending','building',2,'مصعد مدخل المول يتوقف أحياناً','Mall entrance elevator stops at times','{presence}'),
  ('kfmc','ramp','high','confirmed','sidewalk',3,'سيارات واقفة على منحدر البوابة الرئيسية','Cars parked on the main gate ramp','{presence,second}'),
  ('kfnl','elevator','high','fixed','building',1,'مصعد المدخل الرئيسي','Main entrance elevator','{presence,log}');
end;
$$;
grant execute on function public.reset_demo() to anon, authenticated;
