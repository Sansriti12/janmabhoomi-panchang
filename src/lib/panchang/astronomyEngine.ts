import { LocalizedText } from "@/lib/i18n/config";
import { ChoghadiyaSlot, CityPanchang, PanchangCityKey } from "@/lib/data/panchangData";

interface CityCoord {
  key: PanchangCityKey;
  gu: string;
  en: string;
  regionGu: string;
  regionEn: string;
  lat: number;
  lon: number;
  tzOffsetHours: number;
  isDiaspora?: boolean;
}

export const CITY_COORDS: Record<PanchangCityKey, CityCoord> = {
  mumbai: { key: "mumbai", gu: "મુંબઈ", en: "Mumbai", regionGu: "મહારાષ્ટ્ર, ભારત (IST)", regionEn: "Maharashtra, India (IST)", lat: 19.076, lon: 72.8777, tzOffsetHours: 5.5 },
  ahmedabad: { key: "ahmedabad", gu: "અમદાવાદ", en: "Ahmedabad", regionGu: "ગુજરાત, ભારત (IST)", regionEn: "Gujarat, India (IST)", lat: 23.0225, lon: 72.5714, tzOffsetHours: 5.5 },
  surat: { key: "surat", gu: "સુરત", en: "Surat", regionGu: "ગુજરાત, ભારત (IST)", regionEn: "Gujarat, India (IST)", lat: 21.1702, lon: 72.8311, tzOffsetHours: 5.5 },
  rajkot: { key: "rajkot", gu: "રાજકોટ", en: "Rajkot", regionGu: "સૌરાષ્ટ્ર, ગુજરાત (IST)", regionEn: "Saurashtra, Gujarat (IST)", lat: 22.3039, lon: 70.8022, tzOffsetHours: 5.5 },
  vadodara: { key: "vadodara", gu: "વડોદરા", en: "Vadodara", regionGu: "ગુજરાત, ભારત (IST)", regionEn: "Gujarat, India (IST)", lat: 22.3072, lon: 73.1812, tzOffsetHours: 5.5 },
  delhi: { key: "delhi", gu: "દિલ્હી", en: "Delhi", regionGu: "નવી દિલ્હી, ભારત (IST)", regionEn: "New Delhi, India (IST)", lat: 28.6139, lon: 77.209, tzOffsetHours: 5.5 },
  london: { key: "london", gu: "લંડન", en: "London", regionGu: "યુનાઇટેડ કિંગડમ (GMT)", regionEn: "United Kingdom (GMT)", lat: 51.5072, lon: -0.1276, tzOffsetHours: 0, isDiaspora: true },
  newyork: { key: "newyork", gu: "ન્યૂ યોર્ક", en: "New York", regionGu: "અમેરિકા (EST)", regionEn: "United States (EST)", lat: 40.7128, lon: -74.006, tzOffsetHours: -5, isDiaspora: true },
  toronto: { key: "toronto", gu: "ટોરોન્ટો", en: "Toronto", regionGu: "કેનેડા (EST)", regionEn: "Canada (EST)", lat: 43.6532, lon: -79.3832, tzOffsetHours: -5, isDiaspora: true },
  nairobi: { key: "nairobi", gu: "નૈરોબી", en: "Nairobi", regionGu: "કેન્યા (EAT)", regionEn: "Kenya (EAT)", lat: -1.2921, lon: 36.8219, tzOffsetHours: 3, isDiaspora: true },
};

const TITHI_NAMES: LocalizedText[] = [
  { gu: "એકમ", en: "Ekam (Pratipada)" },
  { gu: "બીજ", en: "Beej (Dwitiya)" },
  { gu: "ત્રીજ", en: "Treej (Tritiya)" },
  { gu: "ચોથ", en: "Choth (Chaturthi)" },
  { gu: "પાંચમ", en: "Pancham (Panchami)" },
  { gu: "છઠ્ઠ", en: "Chhath (Shashthi)" },
  { gu: "સાતમ", en: "Satam (Saptami)" },
  { gu: "આઠમ", en: "Atham (Ashtami)" },
  { gu: "નોમ", en: "Nom (Navami)" },
  { gu: "દશમ", en: "Dasham (Dashami)" },
  { gu: "અગિયારસ", en: "Ekadashi" },
  { gu: "બારસ", en: "Baras (Dwadashi)" },
  { gu: "તેરસ", en: "Teras (Trayodashi)" },
  { gu: "ચૌદશ", en: "Chaudash (Chaturdashi)" },
  { gu: "પૂનમ", en: "Poonam (Purnima)" },
];

const NAKSHATRAS: LocalizedText[] = [
  { gu: "અશ્વિની", en: "Ashwini" }, { gu: "ભરણી", en: "Bharani" }, { gu: "કૃતિકા", en: "Krittika" },
  { gu: "રોહિણી", en: "Rohini" }, { gu: "મૃગશીર્ષ", en: "Mrigashira" }, { gu: "આર્દ્રા", en: "Ardra" },
  { gu: "પુનર્વસુ", en: "Punarvasu" }, { gu: "પુષ્ય", en: "Pushya" }, { gu: "આશ્લેષા", en: "Ashlesha" },
  { gu: "મઘા", en: "Magha" }, { gu: "પૂર્વા ફાલ્ગુની", en: "Purva Phalguni" }, { gu: "ઉત્તરા ફાલ્ગુની", en: "Uttara Phalguni" },
  { gu: "હસ્ત", en: "Hasta" }, { gu: "ચિત્રા", en: "Chitra" }, { gu: "સ્વાતિ", en: "Swati" },
  { gu: "વિશાખા", en: "Vishakha" }, { gu: "અનુરાધા", en: "Anuradha" }, { gu: "જ્યેષ્ઠા", en: "Jyeshtha" },
  { gu: "મૂળ", en: "Mula" }, { gu: "પૂર્વાષાઢા", en: "Purva Ashadha" }, { gu: "ઉત્તરાષાઢા", en: "Uttara Ashadha" },
  { gu: "શ્રવણ", en: "Shravana" }, { gu: "ધનિષ્ઠા", en: "Dhanishta" }, { gu: "શતભિષા", en: "Shatabhisha" },
  { gu: "પૂર્વા ભાદ્રપદ", en: "Purva Bhadrapada" }, { gu: "ઉત્તરા ભાદ્રપદ", en: "Uttara Bhadrapada" }, { gu: "રેવતી", en: "Revati" },
];

const YOGAS: LocalizedText[] = [
  { gu: "વિષ્કુંભ", en: "Vishkumbha" }, { gu: "પ્રીતિ", en: "Priti" }, { gu: "આયુષ્માન", en: "Ayushman" },
  { gu: "સૌભાગ્ય", en: "Saubhagya" }, { gu: "શોભન", en: "Shobhana" }, { gu: "અતિગંડ", en: "Atiganda" },
  { gu: "સુકર્મા", en: "Sukarma" }, { gu: "ધૃતિ", en: "Dhriti" }, { gu: "શૂળ", en: "Shula" },
  { gu: "ગંડ", en: "Ganda" }, { gu: "વૃદ્ધિ", en: "Vriddhi" }, { gu: "ધ્રુવ", en: "Dhruva" },
  { gu: "વ્યાઘાત", en: "Vyaghata" }, { gu: "હર્ષણ", en: "Harshana" }, { gu: "વજ્ર", en: "Vajra" },
  { gu: "સિદ્ધિ", en: "Siddhi" }, { gu: "વ્યતીપાત", en: "Vyatipata" }, { gu: "વરીયાન", en: "Variyan" },
  { gu: "પરિઘ", en: "Parigha" }, { gu: "શિવ", en: "Shiva" }, { gu: "સિદ્ધ", en: "Siddha" },
  { gu: "સાધ્ય", en: "Sadhya" }, { gu: "શુભ", en: "Shubha" }, { gu: "શુક્લ", en: "Shukla" },
  { gu: "બ્રહ્મ", en: "Brahma" }, { gu: "ઇન્દ્ર", en: "Indra" }, { gu: "વૈધૃતિ", en: "Vaidhriti" },
];

const KARANAS: LocalizedText[] = [
  { gu: "બવ", en: "Bava" }, { gu: "બાલવ", en: "Balava" }, { gu: "કૌલવ", en: "Kaulava" },
  { gu: "તૈતિલ", en: "Taitila" }, { gu: "ગર", en: "Gara" }, { gu: "વણિજ", en: "Vanija" },
  { gu: "વિષ્ટિ (ભદ્રા)", en: "Vishti (Bhadra)" },
];

const RASHIS_LOC: LocalizedText[] = [
  { gu: "મેષ", en: "Mesh (Aries)" }, { gu: "વૃષભ", en: "Vrishabh (Taurus)" },
  { gu: "મિથુન", en: "Mithun (Gemini)" }, { gu: "કર્ક", en: "Kark (Cancer)" },
  { gu: "સિંહ", en: "Sinh (Leo)" }, { gu: "કન્યા", en: "Kanya (Virgo)" },
  { gu: "તુલા", en: "Tula (Libra)" }, { gu: "વૃશ્ચિક", en: "Vrishchik (Scorpio)" },
  { gu: "ધનુ", en: "Dhanu (Sagittarius)" }, { gu: "મકર", en: "Makar (Capricorn)" },
  { gu: "કુંભ", en: "Kumbh (Aquarius)" }, { gu: "મીન", en: "Meen (Pisces)" },
];

const GUJARATI_MONTHS_BY_SOLAR: LocalizedText[] = [
  { gu: "ચૈત્ર", en: "Chaitra" }, { gu: "વૈશાખ", en: "Vaishakh" }, { gu: "જેઠ", en: "Jeth" },
  { gu: "અષાઢ", en: "Ashadh" }, { gu: "શ્રાવણ", en: "Shravan" }, { gu: "ભાદરવો", en: "Bhadarvo" },
  { gu: "આસો", en: "Aso" }, { gu: "કારતક", en: "Kartak" }, { gu: "માગશર", en: "Magshar" },
  { gu: "પોષ", en: "Posh" }, { gu: "મહા", en: "Maha" }, { gu: "ફાગણ", en: "Fagan" },
];

const VAAR_NAMES: LocalizedText[] = [
  { gu: "રવિવાર", en: "Ravivaar (Sunday)" },
  { gu: "સોમવાર", en: "Somvaar (Monday)" },
  { gu: "મંગળવાર", en: "Mangalvaar (Tuesday)" },
  { gu: "બુધવાર", en: "Budhvaar (Wednesday)" },
  { gu: "ગુરુવાર", en: "Guruvaar (Thursday)" },
  { gu: "શુક્રવાર", en: "Shukravaar (Friday)" },
  { gu: "શનિવાર", en: "Shanivaar (Saturday)" },
];

type ChogKey = "Udveg" | "Chal" | "Labh" | "Amrit" | "Kaal" | "Shubh" | "Rog";

const CHOG_META: Record<
  ChogKey,
  { gu: string; en: string; quality: "good" | "neutral" | "bad"; mGu: string; mEn: string }
> = {
  Amrit: { gu: "અમૃત", en: "Amrit", quality: "good", mGu: "સર્વશ્રેષ્ઠ શુભ", mEn: "Best Auspicious" },
  Shubh: { gu: "શુભ", en: "Shubh", quality: "good", mGu: "શુભ કાર્યો માટે ઉત્તમ", mEn: "Very Auspicious" },
  Labh: { gu: "લાભ", en: "Labh", quality: "good", mGu: "વેપાર અને લાભ માટે શુભ", mEn: "Gain & Business" },
  Chal: { gu: "ચલ", en: "Chal", quality: "neutral", mGu: "મુસાફરી માટે યોગ્ય", mEn: "Good for Travel" },
  Udveg: { gu: "ઉદ્વેગ", en: "Udveg", quality: "bad", mGu: "સરકારી કાર્ય સિવાય ટાળો", mEn: "Unfavorable" },
  Kaal: { gu: "કાળ", en: "Kaal", quality: "bad", mGu: "અશુભ સમય", mEn: "Inauspicious" },
  Rog: { gu: "રોગ", en: "Rog", quality: "bad", mGu: "નવા કાર્ય ટાળો", mEn: "Avoid New Starts" },
};

// Traditional Vedic Choghadiya orders for Day & Night (0=Sun ... 6=Sat)
const DAY_CHOG_ORDER: ChogKey[][] = [
  ["Udveg", "Chal", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg"],
  ["Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Chal", "Labh", "Amrit"],
  ["Rog", "Udveg", "Chal", "Labh", "Amrit", "Kaal", "Shubh", "Rog"],
  ["Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Chal", "Labh"],
  ["Shubh", "Rog", "Udveg", "Chal", "Labh", "Amrit", "Kaal", "Shubh"],
  ["Chal", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Chal"],
  ["Kaal", "Shubh", "Rog", "Udveg", "Chal", "Labh", "Amrit", "Kaal"],
];

const NIGHT_CHOG_ORDER: ChogKey[][] = [
  ["Shubh", "Amrit", "Chal", "Rog", "Kaal", "Labh", "Udveg", "Shubh"],
  ["Chal", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Chal"],
  ["Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Chal", "Rog", "Kaal"],
  ["Udveg", "Shubh", "Amrit", "Chal", "Rog", "Kaal", "Labh", "Udveg"],
  ["Amrit", "Chal", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit"],
  ["Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Chal", "Rog"],
  ["Labh", "Udveg", "Shubh", "Amrit", "Chal", "Rog", "Kaal", "Labh"],
];

// 1-based eighth-of-day index for Rahu Kaal & Yamaganda (0=Sun ... 6=Sat)
const RAHU_SEGMENT = [8, 2, 7, 5, 6, 4, 3];
const YAMA_SEGMENT = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_SEGMENT = [7, 6, 5, 4, 3, 2, 1];

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function fmtMinutes(totalMin: number): string {
  const mNorm = Math.round(((totalMin % 1440) + 1440) % 1440);
  const h24 = Math.floor(mNorm / 60);
  const m = mNorm % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
}

function toJulianDay(year: number, month: number, day: number, utcHour = 6): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    utcHour / 24 +
    B -
    1524.5
  );
}

/**
 * NOAA simplified solar sunrise/sunset in local minutes from midnight.
 */
function computeSunriseSunset(
  year: number,
  month: number,
  day: number,
  lat: number,
  lon: number,
  tzOffsetHours: number
): { sunriseMin: number; sunsetMin: number } {
  const startOfYear = Date.UTC(year, 0, 1);
  const current = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((current - startOfYear) / 86400000) + 1;

  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = (lat * Math.PI) / 180;
  const zenith = (90.833 * Math.PI) / 180;
  const cosH =
    Math.cos(zenith) / (Math.cos(latRad) * Math.cos(decl)) -
    Math.tan(latRad) * Math.tan(decl);
  const clampedCosH = Math.max(-1, Math.min(1, cosH));
  const haDeg = (Math.acos(clampedCosH) * 180) / Math.PI;

  const solarNoonMin = 720 - 4 * lon - eqTime + tzOffsetHours * 60;
  return {
    sunriseMin: solarNoonMin - haDeg * 4,
    sunsetMin: solarNoonMin + haDeg * 4,
  };
}

/**
 * Computes full Nirayan Daily Panchang & Choghadiya for ANY Gregorian date & city.
 */
export function computeDynamicPanchang(
  dateStr: string,
  cityKey: PanchangCityKey
): CityPanchang {
  const city = CITY_COORDS[cityKey] || CITY_COORDS.mumbai;
  const parts = dateStr.split("-").map(Number);
  const year = parts[0] || 2026;
  const month = parts[1] || 11;
  const day = parts[2] || 30;

  const dateObj = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const weekday = dateObj.getUTCDay(); // 0=Sun..6=Sat

  // Compute sunrise/sunset
  const { sunriseMin, sunsetMin } = computeSunriseSunset(
    year,
    month,
    day,
    city.lat,
    city.lon,
    city.tzOffsetHours
  );

  // Julian centuries from J2000.0 at local sunrise
  const utcSunriseHour = sunriseMin / 60 - city.tzOffsetHours;
  const jd = toJulianDay(year, month, day, utcSunriseHour);
  const T = (jd - 2451545.0) / 36525.0;

  // Tropical Sun Longitude (Meeus)
  const L0 = norm360(280.46646 + 36000.76983 * T);
  const M = norm360(357.52911 + 35999.05029 * T);
  const Mrad = (M * Math.PI) / 180;
  const C =
    (1.914602 - 0.004817 * T) * Math.sin(Mrad) +
    0.019993 * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);
  const sunTrop = norm360(L0 + C);

  // Tropical Moon Longitude (Meeus primary terms)
  const Lp = norm360(218.3164477 + 481267.88123421 * T);
  const D = norm360(297.8501921 + 445267.1114034 * T);
  const Mp = norm360(134.9633964 + 477198.8675055 * T);
  const F = norm360(93.272095 + 483202.0175233 * T);
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const moonTrop = norm360(
    Lp +
      6.289 * Math.sin(toRad(Mp)) +
      1.274 * Math.sin(toRad(2 * D - Mp)) +
      0.658 * Math.sin(toRad(2 * D)) +
      0.214 * Math.sin(toRad(2 * Mp)) -
      0.186 * Math.sin(toRad(M)) -
      0.114 * Math.sin(toRad(2 * F))
  );

  // Lahiri Ayanamsha (approx 23.853° at J2000 + 50.29"/yr)
  const ayanamsha = 23.853 + (50.29 / 3600) * ((jd - 2451545.0) / 365.25);
  const sunNirayan = norm360(sunTrop - ayanamsha);
  const moonNirayan = norm360(moonTrop - ayanamsha);

  // Tithi (0..29)
  const phaseAngle = norm360(moonTrop - sunTrop);
  const tithiIdx = Math.floor(phaseAngle / 12);
  const isShukla = tithiIdx < 15;
  const pakshGu = isShukla ? "સુદ" : "વદ";
  const pakshEn = isShukla ? "Sud" : "Vad";
  const tithiInPaksh = tithiIdx % 15;
  const tithiNameGu =
    !isShukla && tithiInPaksh === 14 ? "અમાસ" : TITHI_NAMES[tithiInPaksh].gu;
  const tithiNameEn =
    !isShukla && tithiInPaksh === 14 ? "Amavasya" : TITHI_NAMES[tithiInPaksh].en;

  // Approximate Gujarati Maas from Nirayan Sun Rashi
  const solarMonthIdx = Math.floor(sunNirayan / 30);
  const gujMonth = GUJARATI_MONTHS_BY_SOLAR[solarMonthIdx];

  // Vikram Samvat (Kartak starts around late Oct / Nov -> +57 after Diwali)
  const vsYear = month >= 11 || (month === 10 && day >= 25) ? year + 57 : year + 56;
  const toGujDigits = (n: number) =>
    String(n).replace(/[0-9]/g, (d) => "૦૧૨૩૪૫૬૭૮૯"[Number(d)]);

  // Nakshatra, Yoga, Karana, Chandra Rashi
  const nakshatraIdx = Math.floor(moonNirayan / (360 / 27)) % 27;
  const yogaIdx = Math.floor(norm360(sunNirayan + moonNirayan) / (360 / 27)) % 27;
  const karanaIdx = Math.floor(phaseAngle / 6) % 7;
  const rashiIdx = Math.floor(moonNirayan / 30) % 12;

  // Remaining fraction to estimate end times
  const tithiRemHours = ((12 - (phaseAngle % 12)) / 12) * 23.6;
  const nakRemHours = ((360 / 27 - (moonNirayan % (360 / 27))) / (360 / 27)) * 24.3;

  // Day & Night Choghadiya slots
  const dayLen = sunsetMin - sunriseMin;
  const nightLen = 1440 - dayLen;
  const daySlot = dayLen / 8;
  const nightSlot = nightLen / 8;

  const dayChoghadiya: ChoghadiyaSlot[] = DAY_CHOG_ORDER[weekday].map((k, i) => {
    const meta = CHOG_META[k];
    return {
      name: { gu: meta.gu, en: meta.en },
      timing: `${fmtMinutes(sunriseMin + i * daySlot)} - ${fmtMinutes(
        sunriseMin + (i + 1) * daySlot
      )}`,
      quality: meta.quality,
      meaning: { gu: meta.mGu, en: meta.mEn },
    };
  });

  const nightChoghadiya: ChoghadiyaSlot[] = NIGHT_CHOG_ORDER[weekday].map((k, i) => {
    const meta = CHOG_META[k];
    return {
      name: { gu: meta.gu, en: meta.en },
      timing: `${fmtMinutes(sunsetMin + i * nightSlot)} - ${fmtMinutes(
        sunsetMin + (i + 1) * nightSlot
      )}`,
      quality: meta.quality,
      meaning: { gu: meta.mGu, en: meta.mEn },
    };
  });

  // Rahu Kaal, Yamaganda, Gulika, Abhijit Muhurat
  const segRange = (seg1Based: number) =>
    `${fmtMinutes(sunriseMin + (seg1Based - 1) * daySlot)} - ${fmtMinutes(
      sunriseMin + seg1Based * daySlot
    )}`;
  const solarNoon = (sunriseMin + sunsetMin) / 2;
  const abhijitHalf = dayLen / 30; // 1 muhurat = 1/15 of daytime -> half on each side of noon

  return {
    cityKey: city.key,
    cityName: { gu: city.gu, en: city.en },
    region: { gu: city.regionGu, en: city.regionEn },
    isDiaspora: city.isDiaspora,
    vikramSamvat: { gu: `વિક્રમ સંવત ${toGujDigits(vsYear)}`, en: `Vikram Samvat ${vsYear}` },
    gujaratiMonth: { gu: `${gujMonth.gu} ${pakshGu}`, en: `${gujMonth.en} ${pakshEn}` },
    tithi: { gu: `${gujMonth.gu} ${pakshGu} ${tithiNameGu}`, en: `${gujMonth.en} ${pakshEn} ${tithiNameEn}` },
    tithiEnd: fmtMinutes(sunriseMin + tithiRemHours * 60),
    vaar: VAAR_NAMES[weekday],
    nakshatra: NAKSHATRAS[nakshatraIdx],
    nakshatraEnd: fmtMinutes(sunriseMin + nakRemHours * 60),
    yoga: YOGAS[yogaIdx],
    karana: KARANAS[karanaIdx],
    chandraRashi: RASHIS_LOC[rashiIdx],
    sunrise: fmtMinutes(sunriseMin),
    sunset: fmtMinutes(sunsetMin),
    moonrise: fmtMinutes(sunriseMin + (tithiIdx * 49) % 1440),
    abhijitMuhurat: `${fmtMinutes(solarNoon - abhijitHalf)} - ${fmtMinutes(
      solarNoon + abhijitHalf
    )}`,
    rahuKaal: segRange(RAHU_SEGMENT[weekday]),
    yamaganda: segRange(YAMA_SEGMENT[weekday]),
    gulikaKaal: segRange(GULIKA_SEGMENT[weekday]),
    auspiciousNote: {
      gu: `${VAAR_NAMES[weekday].gu}, ${NAKSHATRAS[nakshatraIdx].gu} નક્ષત્ર અને ${YOGAS[yogaIdx].gu} યોગ — શુભ, લાભ અને અમૃત ચોઘડિયામાં નવા કાર્યોનો પ્રારંભ ઉત્તમ રહેશે.`,
      en: `${VAAR_NAMES[weekday].en} with ${NAKSHATRAS[nakshatraIdx].en} Nakshatra and ${YOGAS[yogaIdx].en} Yoga — ideal to begin important tasks during Shubh, Labh, or Amrit Choghadiya.`,
    },
    choghadiya: {
      day: dayChoghadiya,
      night: nightChoghadiya,
    },
  };
}
