/* بيانات تجريبية ثابتة (seed). الإحداثيات من OpenStreetMap (ODbL). */
/* البيت (حي النرجس) ← محطة جامعة الأميرة نورة 2 (OSM way/638630925) ← الخط 4 */
const HOME = [[24.8620, 46.6990], [24.8596, 46.7044], [24.8500, 46.7110]];
window.SEED = {
  origin: { lat: 24.8620, lng: 46.6990 }, // البيت
  places: [
    { id: 'pnu', lab: 'e', lat: 24.8514415, lng: 46.7213108, faults90: 2, nearestStation: { id: 'pnu-1', distance_m: 1162 },
      name: { ar: 'جامعة الأميرة نورة', en: 'Princess Nourah University' }, kind: { ar: 'جامعة', en: 'University' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'kafd', lab: 'e', lat: 24.7656964, lng: 46.6407087, faults90: 1, nearestStation: { id: 'king-abdullah-financial-district', distance_m: 319 },
      name: { ar: 'KAFD', en: 'KAFD' }, kind: { ar: 'مركز أعمال', en: 'Business district' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'rpark', lab: 's', lat: 24.7569124, lng: 46.6300962, faults90: 6, nearestStation: { id: 'king-abdullah-financial-district', distance_m: 1769 },
      name: { ar: 'الرياض بارك', en: 'Riyadh Park' }, kind: { ar: 'مول', en: 'Mall' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'none', parking: 'ok' } },
    { id: 'blvd', lab: 'w', lat: 24.7684171, lng: 46.6044742, faults90: 2, nearestStation: { id: 'king-abdullah-financial-district', distance_m: 3897 },
      name: { ar: 'بوليفارد الرياض', en: 'Boulevard Riyadh' }, kind: { ar: 'ترفيه', en: 'Entertainment' },
      feats: { elevator: 'none', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'museum', lab: 'e', lat: 24.6471421, lng: 46.7107035, faults90: 5, nearestStation: { id: 'national-museum', distance_m: 315 },
      name: { ar: 'المتحف الوطني', en: 'National Museum' }, kind: { ar: 'تعليمي', en: 'Education' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    /* ✦ (لين) 10 وجهات إضافية: الإحداثيات من OpenStreetMap (ODbL)، وأقرب محطة محسوبة بالمتر.
       جاهزية المكان تجريبية. التوجيه خطوة بخطوة متاح لوجهات العرض بس. */
    { id: 'kauh', lab: 'e', lat: 24.660961, lng: 46.719072, faults90: 1, nearestStation: { id: 'mew-a', distance_m: 186 }, osm: 'way/1307049345',
      name: { ar: 'مستشفى الملك عبدالعزيز الجامعي', en: 'King Abdulaziz University Hospital' }, kind: { ar: 'مستشفى', en: 'Hospital' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'kfmc', lab: 'e', lat: 24.68699, lng: 46.70438, faults90: 2, nearestStation: { id: 'al-inma-bank', distance_m: 1700 }, osm: 'node/12287916965',
      name: { ar: 'مدينة الملك فهد الطبية', en: 'King Fahad Medical City' }, kind: { ar: 'مستشفى', en: 'Hospital' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'kfnl', lab: 'w', lat: 24.68566, lng: 46.68645, faults90: 0, nearestStation: { id: 'king-fahd-library', distance_m: 459 }, osm: 'way/53447619',
      name: { ar: 'مكتبة الملك فهد الوطنية', en: 'King Fahad National Library' }, kind: { ar: 'مكتبة', en: 'Library' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'faisaliah', lab: 's', lat: 24.69002, lng: 46.68459, faults90: 1, nearestStation: { id: 'king-fahd-library', distance_m: 286 }, osm: 'way/177667555',
      name: { ar: 'برج الفيصلية', en: 'Al Faisaliah Tower' }, kind: { ar: 'برج ومركز تسوق', en: 'Tower and mall' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'ksu', lab: 'w', lat: 24.7171, lng: 46.6194, faults90: 2, nearestStation: { id: 'king-saud-university', distance_m: 1249 }, osm: 'node/1236703863',
      name: { ar: 'جامعة الملك سعود', en: 'King Saud University' }, kind: { ar: 'جامعة', en: 'University' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'nakheel', lab: 'e', lat: 24.76679, lng: 46.71582, faults90: 1, nearestStation: { id: 'ar-rabi', distance_m: 2793 }, osm: 'way/381458692',
      name: { ar: 'النخيل مول', en: 'Al Nakheel Mall' }, kind: { ar: 'مول', en: 'Mall' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'rgallery', lab: 'e', lat: 24.74318, lng: 46.65834, faults90: 2, nearestStation: { id: 'king-fahad-district', distance_m: 219 }, osm: 'way/53223367',
      name: { ar: 'الرياض جاليري', en: 'Riyadh Gallery' }, kind: { ar: 'مول', en: 'Mall' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'masmak', lab: 'e', lat: 24.631249, lng: 46.713329, faults90: 1, nearestStation: { id: 'qasr-al-hokm', distance_m: 398 }, osm: 'way/1385940120',
      name: { ar: 'قصر المصمك', en: 'Masmak Fort' }, kind: { ar: 'متحف تاريخي', en: 'Historic museum' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'murabba', lab: 'w', lat: 24.64649, lng: 46.70927, faults90: 0, nearestStation: { id: 'national-museum', distance_m: 409 }, osm: 'relation/239102',
      name: { ar: 'قصر المربع', en: 'Murabba Palace' }, kind: { ar: 'قصر تاريخي', en: 'Historic palace' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } },
    { id: 'salam', lab: 'w', lat: 24.62098, lng: 46.70853, faults90: 1, nearestStation: { id: 'courts-complex', distance_m: 745 }, osm: 'way/53158347',
      name: { ar: 'حديقة السلام', en: 'Al Salam Park' }, kind: { ar: 'حديقة', en: 'Park' },
      feats: { elevator: 'ok', ramp: 'ok', entrance: 'ok', toilet: 'ok', parking: 'ok' } }
  ],

  /* محطات مترو الرياض القريبة (أقل من 3 كم من كل مكان + محطة البيت). المصدر: OpenStreetMap عبر Overpass، 2026-11-28، ODbL */
  stations: [
    /* ✦ (لين) محطات أضافها الفريق، تحقق منها من تطبيق درب وGoogle Maps */
    { id: 'al-inma-bank', name: { ar: 'مصرف الإنماء', en: 'Alinma Bank' }, lat: 24.6754, lng: 46.6934, line: { ar: 'المسار الأزرق (1)', en: 'Blue line (1)' }, source: 'درب + Google Maps' },
    { id: 'king-fahd-library', name: { ar: 'مكتبة الملك فهد', en: 'King Fahd Library' }, lat: 24.6897, lng: 46.6874, line: { ar: 'المسار الأزرق (1)', en: 'Blue line (1)' }, source: 'درب + Google Maps' },
    { id: 'king-saud-university', name: { ar: 'جامعة الملك سعود', en: 'King Saud University' }, lat: 24.7097, lng: 46.6287, line: { ar: 'المسار الأحمر (2)', en: 'Red line (2)' }, source: 'درب + Google Maps' },
    { id: 'ar-rabi', name: { ar: 'الربيع', en: 'Ar Rabi' }, lat: 24.782, lng: 46.6938, line: { ar: 'المسار الأصفر (4) والبنفسجي (6)', en: 'Yellow (4) and purple (6) lines' }, source: 'درب + Google Maps' },
    { id: 'pnu-2', name: { ar: 'جامعة الأميرة نورة 2', en: 'PNU 2' }, lat: 24.8596754, lng: 46.7044164, osm_id: 'node/12339160752' },
    { id: 'pnu-1', name: { ar: 'جامعة الأميرة نورة 1', en: 'PNU 1' }, lat: 24.8416088, lng: 46.7173988, osm_id: 'node/12339129098' },
    { id: 'king-abdullah-financial-district', name: { ar: 'مركز الملك عبدالله المالي', en: 'King Abdullah Financial District' }, lat: 24.7676165, lng: 46.6430612, osm_id: 'node/12389972535' },
    { id: 'al-murooj', name: { ar: 'المروج', en: 'Al Murooj' }, lat: 24.7542572, lng: 46.6545042, osm_id: 'node/12338812518' },
    { id: 'king-fahad-district', name: { ar: 'حي الملك فهد', en: 'King Fahad District' }, lat: 24.7449429, lng: 46.6592966, osm_id: 'node/12393282810' },
    { id: 'ministry-of-defence', name: { ar: 'وزارة الدفاع', en: 'Ministry of Defence' }, lat: 24.6678297, lng: 46.7182767, osm_id: 'node/12389831234' },
    { id: 'mew-a', name: { ar: 'وزارة البيئة والمياه والزراعة', en: 'MEW&A' }, lat: 24.6598274, lng: 46.7177242, osm_id: 'node/12389831233' },
    { id: 'ministry-of-finance', name: { ar: 'وزارة المالية', en: 'Ministry of Finance' }, lat: 24.6526021, lng: 46.7164314, osm_id: 'node/12389831232' },
    { id: 'national-museum', name: { ar: 'المتحف الوطني', en: 'National Museum' }, lat: 24.6453613, lng: 46.7131247, osm_id: 'node/12389972676' },
    { id: 'al-bat-ha', name: { ar: 'البطحاء', en: 'Al Bat\'ha' }, lat: 24.6382996, lng: 46.7148479, osm_id: 'node/12389972675' },
    { id: 'as-salhiyah', name: { ar: 'الصالحية', en: 'As Salhiyah' }, lat: 24.6377654, lng: 46.7328443, osm_id: 'node/12400426401' },
    { id: 'al-margab', name: { ar: 'المرقب', en: 'Al Margab' }, lat: 24.6345031, lng: 46.7262887, osm_id: 'node/12400426402' },
    { id: 'al-hilla', name: { ar: 'الحلة', en: 'Al Hilla' }, lat: 24.6322496, lng: 46.7217927, osm_id: 'node/12400426403' },
    { id: 'qasr-al-hokm', name: { ar: 'قصر الحكم', en: 'Qasr Al Hokm' }, lat: 24.6287832, lng: 46.7161766, osm_id: 'node/12395509810' },
    { id: 'courts-complex', name: { ar: 'مجمع المحاكم', en: 'Courts Complex' }, lat: 24.6267497, lng: 46.7122827, osm_id: 'node/12395509809' }
  ],

  /* مسارات تجريبية من محطة الجامعة [lat, lng] */
  routes: {
    pnu: { min: 18, station: { ar: 'جامعة الأميرة نورة 1', en: 'Princess Nourah University 1' },  lifts: 2, alightIdx: 3,
      line: { ar: 'المترو · الخط 4', en: 'Metro · Line 4' },
      why: { ar: 'المدخل الرئيسي فيه منحدر ومصعد شغالين.', en: 'The main entrance has a working ramp and elevator.' },
      pts: [...HOME, [24.8416, 46.7174], [24.8470, 46.7195], [24.8514, 46.7213]] },
    kafd: { min: 42, station: { ar: 'مركز الملك عبدالله المالي', en: 'King Abdullah Financial District' },  lifts: 2,
      line: { ar: 'المترو · الخط 4', en: 'Metro · Line 4' },
      why: { ar: 'مصاعد المحطتين شغالة.', en: 'Elevators at both stations work.' },
      pts: [...HOME, [24.8416, 46.7174], [24.8300, 46.7120], [24.8150, 46.7000], [24.7990, 46.6850], [24.7850, 46.6700], [24.7760, 46.6540], [24.7690, 46.6460], [24.7676, 46.6431]],
      alt: [[24.7690, 46.6460], [24.7702, 46.6441], [24.7694, 46.6416]] },
    rpark: { min: 49, station: { ar: 'مركز الملك عبدالله المالي', en: 'King Abdullah Financial District' },  lifts: 2,
      line: { ar: 'المترو · الخط 4', en: 'Metro · Line 4' },
      why: { ar: 'بوديك للبوابة 1، لأن منحدر البوابة 3 مسدود.', en: 'Taking you to gate 1, because the gate 3 ramp is blocked.' },
      pts: [...HOME, [24.8416, 46.7174], [24.8300, 46.7120], [24.8150, 46.7000], [24.7990, 46.6850], [24.7850, 46.6700], [24.7760, 46.6540], [24.7676, 46.6431], [24.7620, 46.6370], [24.7569, 46.6301]] },
    blvd: { min: 54, station: { ar: 'مركز الملك عبدالله المالي', en: 'King Abdullah Financial District' },  lifts: 2,
      line: { ar: 'المترو · الخط 4', en: 'Metro · Line 4' },
      why: { ar: 'كل المصاعد على طريقك شغالة.', en: 'Every elevator on your way works.' },
      pts: [...HOME, [24.8416, 46.7174], [24.8300, 46.7120], [24.8150, 46.7000], [24.7990, 46.6850], [24.7850, 46.6700], [24.7760, 46.6540], [24.7700, 46.6330], [24.7690, 46.6200], [24.7684, 46.6045]] },
    museum: { min: 46, lifts: 2,
      line: { ar: 'المترو · الخط 4 ثم 1', en: 'Metro · Line 4 then 1' },
      why: { ar: 'مصاعد المحطتين شغالة.', en: 'Elevators at both stations work.' },
      /* رحلة العرض: عطل مفاجئ في مصعد المخرج الرئيسي بمحطة المتحف (OSM way/638609595) */
      demo: true, alightIdx: 9, fault: [24.6456, 46.7138],
      pts: [...HOME, [24.8416, 46.7174], [24.8200, 46.7200], [24.7900, 46.7210], [24.7500, 46.7160], [24.7100, 46.7120], [24.6800, 46.7110], [24.6470, 46.7128], [24.6456, 46.7138]],
      alt: [[24.6470, 46.7128], [24.6468, 46.7114], [24.6471, 46.7101]] }
  },

  authorities: {
    metro: { ar: 'غرفة تحكم المحطة', en: 'Station control room' },
    sidewalk: { ar: 'البلدية (الأرصفة)', en: 'Municipality (sidewalks)' },
    building: { ar: 'إدارة المبنى', en: 'Building management' }
  },

  /* status: confirmed | pending | temporary | forwarded ; severity: high | medium */
  reports: [
    { id: 'r1', place: 'rpark', issue: 'ramp', severity: 'high', status: 'confirmed', authority: 'sidewalk', time: '08:12', merged: 4,
      title: { ar: 'منحدر البوابة 3 مسدود بسيارة', en: 'Gate 3 ramp blocked by a car' }, checks: ['presence', 'second'] },
    { id: 'r2', place: 'rpark', issue: 'door', severity: 'medium', status: 'pending', authority: 'building', time: '09:40', merged: 1,
      title: { ar: 'المدخل المخصص مقفل', en: 'Accessible entrance locked' }, checks: ['presence'] },
    { id: 'r3', place: 'rpark', issue: 'elevator', severity: 'medium', status: 'pending', authority: 'building', time: '10:05', merged: 2,
      title: { ar: 'مصعد المواقف يتوقف', en: 'Parking elevator keeps stopping' }, checks: ['presence'] },
    { id: 'r4', place: 'blvd', issue: 'ramp', severity: 'medium', status: 'temporary', authority: 'sidewalk', time: '10:30', merged: 3, expires: 6,
      title: { ar: 'حاجز صيانة عند المنحدر', en: 'Maintenance barrier at the ramp' }, checks: ['presence', 'behavior'] },
    { id: 'r5', place: 'blvd', issue: 'door', severity: 'medium', status: 'pending', authority: 'building', time: '11:18', merged: 1,
      title: { ar: 'الباب الآلي ما يفتح', en: "Automatic door won't open" }, checks: ['presence'] },
    /* ✦ (لين) بلاغات تجريبية قليلة للوجهات الجديدة */
    { id: 'r6', place: 'faisaliah', issue: 'elevator', severity: 'medium', status: 'pending', authority: 'building', time: '09:05', merged: 2,
      title: { ar: 'مصعد مدخل المول يتوقف أحياناً', en: 'Mall entrance elevator stops at times' }, checks: ['presence'] },
    { id: 'r7', place: 'kfmc', issue: 'ramp', severity: 'high', status: 'confirmed', authority: 'sidewalk', time: '08:40', merged: 3,
      title: { ar: 'سيارات واقفة على منحدر البوابة الرئيسية', en: 'Cars parked on the main gate ramp' }, checks: ['presence', 'second'] },
    { id: 'r8', place: 'kfnl', issue: 'elevator', severity: 'high', status: 'fixed', authority: 'building', time: '07:50', merged: 1,
      title: { ar: 'مصعد المدخل الرئيسي', en: 'Main entrance elevator' }, checks: ['presence', 'log'] }
  ],

  /* العطل اللي يرصده النظام وسط رحلة العرض */
  demoFault: { place: 'museum', issue: 'elevator', severity: 'high', status: 'pending', authority: 'metro', demo: true,
    title: { ar: 'مصعد المخرج الرئيسي في محطة المتحف متوقف', en: 'Museum station main exit elevator stopped' },
    draft: { ar: 'مصعد المخرج الرئيسي في محطة المتحف الوطني تعطّل. حوّلت 4 رحلات للمخرج الغربي (منحدر، +3 دقائق).', en: 'The main exit elevator at National Museum station broke down. 4 trips moved to the west exit (ramp, +3 min).' },
    checks: ['log', 'behavior'] },

  altRoutesToday: 37
};
