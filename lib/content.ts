/**
 * Single source of truth for every piece of copy and data on the site.
 * Change text here, not in the components.
 */

// ── The live address (fuad.run redirects to www) ───────────────────────
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.fuad.run";

export const PROFILE = {
  name: "Fuad Abu Safi",
  nameAr: "فؤاد أبو صافي",
  email: "fuad.athlete@gmail.com",
  phone: "+962799076684",
  phoneDisplay: "+962 79 907 6684",
  city: "Amman",
  country: "Jordan",
  countryCode: "JO",
  lat: 31.9539,
  lon: 35.9106,
  strava: "https://strava.app.link/bFOKg5Hqg2b",
  instagram: "https://www.instagram.com/fuad.abusafi",
  instagramHandle: "@fuad.abusafi",
  utmb: "https://utmb.world/runner/6990554.fuad.abusafi",
  itra: "https://itra.run/RunnerSpace/abusafi.fuad.6164941",
  podcast: "https://open.spotify.com/episode/3gk6ShP32Rd9Ybn0VfkmSO",
};

export type RaceType = "Road" | "Trail" | "Multi";

export type Race = {
  /** ISO date, or just the year when the exact day is not on record. */
  iso: string;
  n: string; nA: string;
  o: string; oA: string;
  t: RaceType;
  /** Distance shown in the log. */
  k: string | null;
  /** Kilometres covered on foot, used for the totals. Defaults to k. */
  foot?: number;
  g: string | null;
  e: number | null;
  oa: number | null;
  ag: number | null;
  /** Short remark under the race name. */
  x?: string; xA?: string;
  /** Organiser's or timing company's own result page. */
  l?: string;
};

const UD = { o: "Unlimited Distances", oA: "مسافات بلا حدود" };
const RJ = { o: "Run Jordan", oA: "رَن جوردان" };
const RTJ = { o: "Run Through Jordan", oA: "رَن ثرو جوردان" };
const TRI = { o: "Jordan Triathlon", oA: "الاتحاد الأردني للترايثلون" };
const ALB = { o: "Albatros Adventure Marathons", oA: "ألباتروس" };
const IJAA = { o: "IJAA", oA: "رابطة اللاعبين الأردنيين الدوليين" };
const NA = { o: "—", oA: "—" };

// Newest first. Times are the organiser's official time where one is published,
// otherwise the Strava record of the same race.
export const RACES: Race[] = [
  // 2026
  { iso:"2026-12-04", n:"Ayla Red Sea Half Marathon 2026", nA:"نصف ماراثون أيلة البحر الأحمر 2026", ...RJ, t:"Road", k:"21.1", g:"1:26:36", e:113, oa:24, ag:8, x:"23rd man of 290", xA:"المركز 23 بين 290 رجلاً", l:"https://my.raceresult.com/438894/results#0_7204CD" },
  { iso:"2026-10-22", n:"Dead 2 Red — 200 km relay", nA:"من البحر الميت إلى البحر الأحمر — تتابع 200 كم", ...TRI, t:"Road", k:"60.3", foot:60.29, g:"16:02:29", e:181, oa:null, ag:null, x:"Team time for 200 km, 7th team in Freestyle 6–9 · my share 60.29 km, my longest run", xA:"زمن الفريق لمسافة 200 كم، المركز السابع في فئة الفرق 6–9 · حصتي 60.29 كم، أطول مسافة ركضتها", l:"https://sporthive.com/events/s/0c43aa8b-9258-4f0d-9cb3-a455e0d7d2e2" },
  { iso:"2026-10-16", n:"Jordan Hybrid Race (JHR)", nA:"سباق الأردن الهجين (JHR)", ...NA, t:"Multi", k:null, foot:0, g:"1:02 h", e:null, oa:null, ag:null, x:"Pro Team of 2, men · team time", xA:"فئة المحترفين، فريق من رجلين · زمن الفريق" },
  { iso:"2026-10-02", n:"Bromine Amman Marathon 2026 — half", nA:"ماراثون عمّان 2026 — نصف ماراثون", ...RJ, t:"Road", k:"21.1", g:"1:23:34", e:112, oa:9, ag:6, x:"9th of 534 finishers", xA:"المركز 9 من 534 متسابقاً", l:"https://my.raceresult.com/427381/results#0_C7BD62" },
  { iso:"2026-09-18", n:"3rd Tall Al-Rumman Running Challenge", nA:"تحدي تل الرمان للركض الثالث", ...TRI, t:"Road", k:"6.2", g:"28:04", e:273, oa:8, ag:3, l:"https://sporthive.com/events/s/d67aa49e-ce56-4eae-babb-c2cf25628d39/race/ba1608c9-3768-40c8-bd94-850ade0190c7" },
  { iso:"2026-09-05", n:"Petra Desert Marathon 2026 — 25 km", nA:"ماراثون البتراء الصحراوي 2026 — 25 كم", ...ALB, t:"Trail", k:"25.3", g:"2:16:22", e:778, oa:4, ag:null, l:"https://live.ultimate.dk/desktop/front/index.php?eventid=8004&language=us&ignoreuseragent=true" },
  { iso:"2026-04-10", n:"Dead Sea 10K 2026", nA:"سباق البحر الميت 10 كم 2026", ...RJ, t:"Road", k:"10", g:"39:20", e:40, oa:20, ag:null, x:"19th man", xA:"المركز 19 بين الرجال", l:"https://my.raceresult.com/392368/results#0_8AF0E5" },
  { iso:"2026", n:"Mallathon — Abdali Mall", nA:"مولاثون — العبدلي مول", ...NA, t:"Road", k:"5", g:null, e:null, oa:null, ag:3 },
  // 2025
  { iso:"2025-12-07", n:"Valencia Marathon Trinidad Alfonso", nA:"ماراثون فالنسيا", o:"SD Correcaminos", oA:"SD Correcaminos", t:"Road", k:"42.195", g:"2:50:58", e:68, oa:3126, ag:1326, l:"https://resultados.valenciaciudaddelrunning.com/en/2025/maraton-buscar.php" },
  { iso:"2025-11-01", n:"12th Rum International Marathon", nA:"ماراثون وادي رم الدولي 12", ...UD, t:"Trail", k:"21.1", g:"1:33:08", e:136, oa:1, ag:1 },
  { iso:"2025-10-17", n:"Bromine Amman Marathon 2025", nA:"ماراثون عمّان 2025", ...RJ, t:"Road", k:"21.1", g:"1:20:48", e:104, oa:5, ag:null },
  { iso:"2025-09-19", n:"Cross Country — IEC Alumni", nA:"اختراق ضاحية — خريجي العلمية الإسلامية", o:"IEC Alumni College", oA:"خريجو الكلية العلمية الإسلامية", t:"Road", k:"4", g:"16:15", e:126, oa:null, ag:null },
  { iso:"2025-09-06", n:"Petra Desert Half Marathon 2025", nA:"نصف ماراثون البتراء الصحراوي 2025", ...ALB, t:"Trail", k:"25", g:"2:02:59", e:790, oa:4, ag:2 },
  { iso:"2025-07-12", n:"Umm El Jimmal 2nd International Race", nA:"سباق أم الجمال الدولي الثاني", ...NA, t:"Road", k:"9.35", g:"35:21", e:10, oa:null, ag:null },
  { iso:"2025-06-27", n:"4th Jordan Eco Trail — Wasfi Al-Tall Forest", nA:"الدرب البيئي الأردني الرابع — حرش وصفي التل", ...UD, t:"Trail", k:"20", g:"1:28:56", e:483, oa:null, ag:3 },
  { iso:"2025-06-04", n:"Global Running Day 2025", nA:"يوم الركض العالمي 2025", ...NA, t:"Road", k:"2", g:"7:27", e:null, oa:null, ag:null },
  { iso:"2025-05-24", n:"One Run International Race", nA:"سباق ون رن الدولي", ...RTJ, t:"Road", k:"21.1", g:"1:24:55", e:167, oa:4, ag:null },
  { iso:"2025-05-09", n:"Tall Al-Rumman Running Challenge", nA:"تحدي تل الرمان للركض", o:"Amman Road Runners", oA:"عدّاءو عمّان", t:"Road", k:"6.4", g:"28:35", e:252, oa:3, ag:2 },
  { iso:"2025-04-25", n:"Dead Sea Duathlon 2025", nA:"ثنائي البحر الميت 2025", ...TRI, t:"Multi", k:"27.5", foot:7.5, g:null, e:null, oa:null, ag:null, x:"5 km run 20:01 · 20 km ride 46:00 · 2.5 km run 10:15", xA:"ركض 5 كم 20:01 · دراجة 20 كم 46:00 · ركض 2.5 كم 10:15" },
  { iso:"2025-04-11", n:"Dead Sea Half Marathon 2025", nA:"نصف ماراثون البحر الميت 2025", ...RJ, t:"Road", k:"21.1", g:"1:21:09", e:158, oa:7, ag:null },
  { iso:"2025-01-24", n:"AlUla Trail Race — Elephant Rock", nA:"سباق العلا الجبلي — صخرة الفيل", o:"Race Arabia", oA:"ريس أرابيا", t:"Trail", k:"23", g:"1:48:24", e:243, oa:3, ag:2, l:"https://utmb.world/runner/6990554.fuad.abusafi" },
  { iso:"2025-01-04", n:"Cross Country Race 2025", nA:"سباق اختراق الضاحية 2025", o:"Jordan Athletics Federation", oA:"الاتحاد الأردني لألعاب القوى", t:"Road", k:"10", g:"38:03", e:68, oa:null, ag:null },
  // 2024
  { iso:"2024-12-14", n:"6th Marakez Pyramids Half Marathon", nA:"نصف ماراثون الأهرامات السادس", o:"TriFactory · Egypt", oA:"تراي فاكتوري · مصر", t:"Road", k:"21.1", g:"1:21:27", e:200, oa:16, ag:4 },
  { iso:"2024-12-06", n:"Ayla Red Sea Half Marathon 2024", nA:"نصف ماراثون أيلة البحر الأحمر 2024", ...RJ, t:"Road", k:"21.1", g:"1:19:15", e:50, oa:12, ag:null },
  { iso:"2024-11-22", n:"Rumman Hill Cycling Challenge", nA:"تحدي تل الرمان للدراجات", ...NA, t:"Multi", k:"3.3", foot:0, g:"23:58", e:null, oa:null, ag:null, x:"Cycling hill climb", xA:"صعود تل بالدراجة" },
  { iso:"2024-11-01", n:"6th Ayla Triathlon — relay duathlon", nA:"ثلاثي أيلة السادس — تتابع", ...TRI, t:"Multi", k:"5", g:"18:47", e:null, oa:6, ag:null },
  { iso:"2024-10-26", n:"11th Rum International Marathon", nA:"ماراثون وادي رم الدولي 11", ...UD, t:"Trail", k:"22", g:"1:42:06", e:103, oa:5, ag:2 },
  { iso:"2024-10-04", n:"Bromine Amman Marathon 2024", nA:"ماراثون عمّان 2024", ...RJ, t:"Road", k:"21.1", g:"1:24:52", e:114, oa:5, ag:null },
  { iso:"2024-09-13", n:"Sport City 2nd Annual Triathlon — relay", nA:"ثلاثي المدينة الرياضية الثاني — تتابع", ...TRI, t:"Multi", k:"5", g:"19:06", e:78, oa:7, ag:null },
  { iso:"2024-09-07", n:"Petra Desert Half Marathon 2024", nA:"نصف ماراثون البتراء الصحراوي 2024", ...ALB, t:"Trail", k:"22.7", g:"2:04:07", e:722, oa:7, ag:3 },
  { iso:"2024-06-28", n:"3rd Jordan Eco Trail — Wasfi Al-Tall Forest", nA:"الدرب البيئي الأردني الثالث — حرش وصفي التل", ...UD, t:"Trail", k:"20", g:"1:46:59", e:553, oa:7, ag:2 },
  { iso:"2024-06-01", n:"Global Running Day 2024", nA:"يوم الركض العالمي 2024", ...NA, t:"Road", k:"1.9", g:"7:34", e:null, oa:null, ag:null },
  { iso:"2024-05-24", n:"6th Cross Country Race — IEC", nA:"اختراق الضاحية السادس — العلمية الإسلامية", o:"IEC Alumni", oA:"خريجو الكلية العلمية الإسلامية", t:"Road", k:"1.6", g:"6:05", e:null, oa:3, ag:3 },
  { iso:"2024-05-18", n:"3rd Cross Country — Intl Jordanian Athletes", nA:"اختراق الضاحية الثالث — رابطة اللاعبين الدوليين", ...IJAA, t:"Road", k:"4.6", g:"15:57", e:null, oa:null, ag:null },
  { iso:"2024-04-26", n:"Dead Sea Ultra Marathon 2024 — half", nA:"ماراثون البحر الميت 2024 — نصف ماراثون", ...RJ, t:"Road", k:"21.1", g:"1:27:20", e:null, oa:9, ag:4 },
  // 2023
  { iso:"2023-09-22", n:"3rd Autumn Race", nA:"سباق الخريف الثالث", ...RTJ, t:"Road", k:"7.9", g:"33:24", e:52, oa:12, ag:5 },
  { iso:"2023-06-09", n:"2nd Jordan Eco Trail — Wasfi Al-Tall Forest", nA:"الدرب البيئي الأردني الثاني — حرش وصفي التل", ...UD, t:"Trail", k:"20.3", g:"1:49:38", e:531, oa:null, ag:4 },
  { iso:"2023-06-07", n:"Global Running Day 2023", nA:"يوم الركض العالمي 2023", ...NA, t:"Road", k:"2", g:"8:27", e:null, oa:null, ag:null },
  { iso:"2023-06-03", n:"Cross Country 2023 — Intl Jordanian Athletes", nA:"اختراق الضاحية 2023 — رابطة اللاعبين الدوليين", ...IJAA, t:"Road", k:"4.7", g:"19:18", e:null, oa:46, ag:null },
  { iso:"2023-05-12", n:"Dead Sea Ultra Marathon 2023", nA:"ماراثون البحر الميت 2023", ...RJ, t:"Road", k:"38", g:"4:28:33", e:330, oa:null, ag:null },
  { iso:"2023-04-10", n:"Ramadan Virtual Run", nA:"سباق رمضان الافتراضي", ...NA, t:"Road", k:"22", g:null, e:null, oa:null, ag:null, x:"Virtual event", xA:"سباق افتراضي" },
  // 2022
  { iso:"2022-11-11", n:"2nd Autumn Race", nA:"سباق الخريف الثاني", ...RTJ, t:"Road", k:"7.9", g:"33:14", e:40, oa:null, ag:10 },
  { iso:"2022-10-28", n:"Al-Dahiah Race", nA:"سباق الضاحية", ...NA, t:"Road", k:"2.5", g:"10:13", e:null, oa:null, ag:null },
  { iso:"2022-10-14", n:"Aquafina Amman Marathon 2022 — half", nA:"ماراثون عمّان 2022 — نصف ماراثون", ...RJ, t:"Road", k:"21.1", g:"1:46:20", e:null, oa:null, ag:null },
  { iso:"2022-06-24", n:"Wasfi Al-Tall Forest Race", nA:"سباق حرش وصفي التل", ...NA, t:"Trail", k:"13.3", g:"1:09:46", e:348, oa:10, ag:6 },
  { iso:"2022-05-27", n:"Cross Country 2022 — Intl Jordanian Athletes", nA:"اختراق الضاحية 2022 — رابطة اللاعبين الدوليين", ...IJAA, t:"Road", k:"4.9", g:"22:49", e:null, oa:null, ag:null },
];

const EN_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const raceYear = (r: Race) => r.iso.slice(0, 4);
export const raceDate = (r: Race, lang: Lang) => {
  const [y, m, d] = r.iso.split("-");
  if (!m) return y;
  return lang === "ar" ? `${+d}/${+m}/${y}` : `${+d} ${EN_MONTHS[+m - 1]} ${y}`;
};
export const YEARS = [...new Set(RACES.map(raceYear))];

// ── Career totals, always computed from the log above ──────────────────
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const STATS = {
  races: RACES.length,
  km: Math.round(sum(RACES.map((r) => r.foot ?? Number(r.k ?? 0)))).toLocaleString("en-US"),
  climb: sum(RACES.map((r) => r.e ?? 0)).toLocaleString("en-US"),
  countries: 4,
  topFive: RACES.filter((r) => r.oa !== null && r.oa <= 5).length,
  agPodiums: RACES.filter((r) => r.ag !== null && r.ag <= 3).length,
  wins: RACES.filter((r) => r.oa === 1).length,
};

// Elevation gain per race, oldest to newest: the signature ridgeline.
export const ELEV = [0, ...RACES.filter((r) => r.e !== null).map((r) => r.e as number).reverse(), 0];

export type Lang = "en" | "ar";

export const NEXT_RACE = { iso: "2027-04-04", name: "Berlin Half Marathon 2027" };

/** Finished reels (with sound) and short silent finish-line clips. */
export const FILMS = [
  { src:"season-2026", len:"1:02", t:"2026, race by race", tA:"موسم 2026، سباقاً بعد سباق", m:"Every race of the season", mA:"كل سباقات الموسم" },
  { src:"dead2red-2026", len:"0:30", t:"Dead 2 Red", tA:"من البحر الميت إلى البحر الأحمر", m:"200 km relay · Oct 2026", mA:"تتابع 200 كم · تشرين الأول 2026" },
  { src:"ayla-2026", len:"0:30", t:"Ayla Red Sea Half", tA:"نصف ماراثون أيلة", m:"1:26:36 · Dec 2026", mA:"1:26:36 · كانون الأول 2026" },
  { src:"jhr-2026", len:"0:25", t:"Jordan Hybrid Race", tA:"سباق الأردن الهجين", m:"Pro Team of 2 · Oct 2026", mA:"فريق من اثنين · تشرين الأول 2026" },
];
export const CLIPS = [
  { src:"alula-2025", t:"AlUla finish", tA:"خط نهاية العلا", m:"3rd overall · 2025", mA:"الثالث عموماً · 2025" },
  { src:"rum-2025", t:"Wadi Rum, the win", tA:"وادي رم، لحظة الفوز", m:"1st overall · 2025", mA:"الأول عموماً · 2025" },
  { src:"petra-2024", t:"Petra finish", tA:"خط نهاية البتراء", m:"3rd age group · 2024", mA:"الثالث في الفئة · 2024" },
  { src:"deadsea-2026", t:"Dead Sea 10K", tA:"البحر الميت 10 كم", m:"39:20 · 2026", mA:"39:20 · 2026" },
];

export const GALLERY = [
  { src: "g-d2r-desert",   span: "g2", t: "Dead 2 Red relay", tA: "تتابع البحر الميت – البحر الأحمر", m: "Desert leg · Oct 2026", mA: "مرحلة الصحراء · تشرين الأول 2026", tone: "", alt: "Fuad Abu Safi carrying the relay baton through the desert during the Dead 2 Red 200 km relay in Jordan", altA: "فؤاد أبو صافي يحمل عصا التتابع في الصحراء خلال سباق البحر الميت – البحر الأحمر" },
  { src: "g-ayla-medal",   span: "g2", t: "Ayla Red Sea Half Marathon", tA: "نصف ماراثون أيلة البحر الأحمر", m: "1:26:36 · Aqaba · Dec 2026", mA: "1:26:36 · العقبة · كانون الأول 2026", tone: "", alt: "Fuad Abu Safi with his medal at the Ayla Red Sea Half Marathon finish in Aqaba", altA: "فؤاد أبو صافي مع ميداليته عند خط نهاية نصف ماراثون أيلة في العقبة" },
  { src: "g-rumman-race",  span: "g2", t: "3rd Tall Al-Rumman Challenge", tA: "تحدي تل الرمان الثالث", m: "3rd age group · 28:04 · 273 m up", mA: "الثالث في الفئة · 28:04 · 273 م تسلّق", tone: "pod", alt: "Fuad Abu Safi running the Tall Al-Rumman Running Challenge, bib 62", altA: "فؤاد أبو صافي في تحدي تل الرمان للركض برقم 62" },
  { src: "g-deadsea-finish", span: "g2", t: "Dead Sea 10K", tA: "سباق البحر الميت 10 كم", m: "39:20 · Apr 2026", mA: "39:20 · نيسان 2026", tone: "", alt: "Fuad Abu Safi finishing the Dead Sea 10K with the Dead Sea behind him", altA: "فؤاد أبو صافي يصل خط نهاية سباق البحر الميت 10 كم" },
  { src: "g-jhr-carry",     span: "g2", t: "Jordan Hybrid Race", tA: "سباق الأردن الهجين", m: "Farmer carry · Oct 2026", mA: "حمل الأثقال · تشرين الأول 2026", tone: "", alt: "Fuad Abu Safi carrying kettlebells at the Jordan Hybrid Race in Amman", altA: "فؤاد أبو صافي يحمل الأثقال في سباق الأردن الهجين في عمّان" },
  { src: "g-amman-downtown",   span: "g2", t: "Amman Half Marathon", tA: "نصف ماراثون عمّان", m: "1:23:34 · downtown · Oct 2026", mA: "1:23:34 · وسط البلد · تشرين الأول 2026", tone: "", alt: "Fuad Abu Safi running through downtown Amman at the 2026 Amman Marathon", altA: "فؤاد أبو صافي يركض في وسط البلد خلال ماراثون عمّان 2026" },
  { src: "g-rum-podium",       span: "g3", t: "12th Rum International Marathon", tA: "ماراثون وادي رم الدولي الثاني عشر", m: "1st overall · Wadi Rum · Nov 2025", mA: "الأول عموماً · وادي رم · تشرين الثاني 2025", tone: "win", alt: "Fuad Abu Safi on the podium at the 12th Rum International Marathon in Wadi Rum, Jordan", altA: "فؤاد أبو صافي على منصة ماراثون وادي رم الدولي الثاني عشر" },
  { src: "g-alula-podium",     span: "g3", t: "AlUla Ultra Trail — Elephant Rock", tA: "سباق العلا الجبلي — صخرة الفيل", m: "3rd overall · Saudi Arabia · Jan 2025", mA: "الثالث عموماً · السعودية · كانون الثاني 2025", tone: "pod", alt: "Podium ceremony at the AlUla Ultra Trail, Elephant Rock, Saudi Arabia", altA: "منصة التتويج في سباق العلا الجبلي، صخرة الفيل، السعودية" },
  { src: "g-pyramids-race",    span: "g2", t: "Marakez Pyramids Half Marathon", tA: "نصف ماراثون الأهرامات", m: "Giza, Egypt · 1:21:27", mA: "الجيزة، مصر · 1:21:27", tone: "", alt: "Fuad Abu Safi running past the Pyramids of Giza during the Marakez Pyramids Half Marathon", altA: "فؤاد أبو صافي يركض أمام أهرامات الجيزة" },
  { src: "g-valencia-race",    span: "g2", t: "Valencia Marathon", tA: "ماراثون فالنسيا", m: "Bib 4320 · 42.195 km at 4:00 /km", mA: "رقم 4320 · 42.195 كم بوتيرة 4:00 لكل كم", tone: "", alt: "Fuad Abu Safi racing in the pack at the Valencia Marathon in Spain", altA: "فؤاد أبو صافي ضمن المجموعة في ماراثون فالنسيا" },
  { src: "g-petra-finish",     span: "g2", t: "Petra Desert Marathon", tA: "ماراثون البتراء الصحراوي", m: "2nd age group · 790 m of climbing", mA: "الثاني في الفئة · 790 م تسلّق", tone: "pod", alt: "Fuad Abu Safi at the Petra Desert Marathon finish arch in Jordan", altA: "فؤاد أبو صافي عند خط نهاية ماراثون البتراء الصحراوي" },
  { src: "g-ecotrail-finish",  span: "g4", t: "4th Jordan EcoTrail Run", tA: "الدرب البيئي الأردني الرابع", m: "3rd age group · Wasfi Al-Tall Forest · 483 m", mA: "الثالث في الفئة · حرش وصفي التل · 483 م", tone: "pod", alt: "Fuad Abu Safi crossing the finish line at the Jordan EcoTrail Run", altA: "فؤاد أبو صافي يعبر خط النهاية في الدرب البيئي الأردني" },
  { src: "g-valencia-finisher",span: "g2", t: "Sub-3 in the debut", tA: "تحت 3 ساعات في أول ماراثون", m: "2:50:58 · Valencia · Dec 2025", mA: "2:50:58 · فالنسيا · كانون الأول 2025", tone: "win", alt: "Fuad Abu Safi with his finisher medal at the Valencia Marathon", altA: "فؤاد أبو صافي مع ميدالية إنهاء ماراثون فالنسيا" },
  { src: "g-pyramids-road",    span: "g2", t: "Race through history", tA: "سباق عبر التاريخ", m: "Giza, Egypt · Dec 2024", mA: "الجيزة، مصر · كانون الأول 2024", tone: "", alt: "Fuad Abu Safi racing on the desert road at the Pyramids Half Marathon", altA: "فؤاد أبو صافي على طريق الصحراء في نصف ماراثون الأهرامات" },
  { src: "g-amman-medal",      span: "g2", t: "Bromine Amman Half Marathon", tA: "نصف ماراثون عمّان", m: "5th overall · 1:20:48 · home race", mA: "الخامس عموماً · 1:20:48 · سباق البيت", tone: "", alt: "Fuad Abu Safi with his medal at the Bromine Amman Half Marathon", altA: "فؤاد أبو صافي مع ميداليته في نصف ماراثون عمّان" },
  { src: "g-pyramids-turn",    span: "g2", t: "Holding the pace", tA: "الثبات على الوتيرة", m: "3:51 /km · Pyramids Half", mA: "3:51 لكل كم · نصف الأهرامات", tone: "", alt: "Fuad Abu Safi holding pace at the 21 km turn of the Pyramids Half Marathon", altA: "فؤاد أبو صافي عند نقطة الالتفاف في نصف ماراثون الأهرامات" },
  { src: "g-ecotrail-podium",  span: "g3", t: "Jordan EcoTrail — podium", tA: "الدرب البيئي الأردني — المنصة", m: "Organised by Unlimited Distances · Jun 2025", mA: "تنظيم مسافات بلا حدود · حزيران 2025", tone: "", alt: "Podium ceremony at the 4th Jordan EcoTrail Run", altA: "منصة التتويج في الدرب البيئي الأردني الرابع" },
  { src: "g-pyramids-podium",  span: "g3", t: "Pyramids Half Marathon — podium", tA: "نصف ماراثون الأهرامات — المنصة", m: "4th age group · Giza, Egypt", mA: "الرابع في الفئة · الجيزة، مصر", tone: "pod", alt: "Fuad Abu Safi on the podium at the Pyramids Half Marathon in Giza", altA: "فؤاد أبو صافي على منصة نصف ماراثون الأهرامات" },
  { src: "g-valencia-flags",   span: "sq g2", t: "Representing Jordan", tA: "تمثيل الأردن", m: "Valencia Marathon international ambassadors", mA: "سفراء ماراثون فالنسيا الدوليون", tone: "", alt: "International runners representing their countries at the Valencia Marathon", altA: "عدّاؤون دوليون يمثلون بلدانهم في ماراثون فالنسيا" },
  { src: "g-valencia-expo",    span: "sq g2", t: "Race week", tA: "أسبوع السباق", m: "Valencia expo · bib collection", mA: "معرض فالنسيا · استلام الرقم", tone: "", alt: "Fuad Abu Safi collecting his race number at the Valencia Marathon expo", altA: "فؤاد أبو صافي يستلم رقم السباق في معرض فالنسيا" },
];
