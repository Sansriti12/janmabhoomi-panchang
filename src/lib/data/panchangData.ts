import { LocalizedText } from "@/lib/i18n/config";

export type PanchangCityKey =
  | "mumbai"
  | "ahmedabad"
  | "surat"
  | "rajkot"
  | "vadodara"
  | "delhi"
  | "london"
  | "newyork"
  | "toronto"
  | "nairobi";

export interface ChoghadiyaSlot {
  name: LocalizedText;
  timing: string;
  quality: "good" | "neutral" | "bad";
  meaning: LocalizedText;
}

export interface CityPanchang {
  cityKey: PanchangCityKey;
  cityName: LocalizedText;
  region: LocalizedText;
  isDiaspora?: boolean;
  vikramSamvat: LocalizedText;
  gujaratiMonth: LocalizedText;
  tithi: LocalizedText;
  tithiEnd: string;
  vaar: LocalizedText;
  nakshatra: LocalizedText;
  nakshatraEnd: string;
  yoga: LocalizedText;
  karana: LocalizedText;
  chandraRashi: LocalizedText;
  sunrise: string;
  sunset: string;
  moonrise: string;
  abhijitMuhurat: string;
  rahuKaal: string;
  yamaganda: string;
  gulikaKaal: string;
  auspiciousNote: LocalizedText;
  choghadiya: {
    day: ChoghadiyaSlot[];
    night: ChoghadiyaSlot[];
  };
}

export const PANCHANG_CITIES: Array<{
  key: PanchangCityKey;
  gu: string;
  en: string;
  isDiaspora?: boolean;
}> = [
  { key: "mumbai", gu: "મુંબઈ", en: "Mumbai" },
  { key: "ahmedabad", gu: "અમદાવાદ", en: "Ahmedabad" },
  { key: "surat", gu: "સુરત", en: "Surat" },
  { key: "rajkot", gu: "રાજકોટ", en: "Rajkot" },
  { key: "vadodara", gu: "વડોદરા", en: "Vadodara" },
  { key: "delhi", gu: "દિલ્હી", en: "Delhi" },
  { key: "london", gu: "લંડન (UK)", en: "London", isDiaspora: true },
  { key: "newyork", gu: "ન્યૂ યોર્ક (USA)", en: "New York", isDiaspora: true },
  { key: "toronto", gu: "ટોરોન્ટો (CA)", en: "Toronto", isDiaspora: true },
  { key: "nairobi", gu: "નૈરોબી (KE)", en: "Nairobi", isDiaspora: true },
];

function buildMondayChoghadiya(sunriseOffsetMin: number): {
  day: ChoghadiyaSlot[];
  night: ChoghadiyaSlot[];
} {
  // Monday (Somvaar) standard Vedic Choghadiya sequence
  // Day: Amrit, Kaal, Shubh, Rog, Udveg, Chal, Labh, Amrit
  // Night: Chal, Rog, Kaal, Labh, Udveg, Shubh, Amrit, Chal
  const fmt = (totalMin: number) => {
    const normalized = ((totalMin % 1440) + 1440) % 1440;
    const h24 = Math.floor(normalized / 60);
    const m = normalized % 60;
    const ampm = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
  };

  const baseDay = 6 * 60 + 52 + sunriseOffsetMin;
  const dayDur = 83; // ~1h 23m per slot in late November
  const baseNight = baseDay + dayDur * 8;
  const nightDur = 97; // ~1h 37m per slot

  const dayMeta: Array<{
    gu: string;
    en: string;
    quality: "good" | "neutral" | "bad";
    mGu: string;
    mEn: string;
  }> = [
    { gu: "અમૃત", en: "Amrit", quality: "good", mGu: "સર્વશ્રેષ્ઠ શુભ", mEn: "Best Auspicious" },
    { gu: "કાળ", en: "Kaal", quality: "bad", mGu: "અશુભ સમય", mEn: "Inauspicious" },
    { gu: "શુભ", en: "Shubh", quality: "good", mGu: "શુભ કાર્યો માટે ઉત્તમ", mEn: "Very Auspicious" },
    { gu: "રોગ", en: "Rog", quality: "bad", mGu: "નવા કાર્ય ટાળો", mEn: "Avoid New Starts" },
    { gu: "ઉદ્વેગ", en: "Udveg", quality: "bad", mGu: "સરકારી કાર્ય સિવાય ટાળો", mEn: "Unfavorable" },
    { gu: "ચલ", en: "Chal", quality: "neutral", mGu: "મુસાફરી માટે યોગ્ય", mEn: "Good for Travel" },
    { gu: "લાભ", en: "Labh", quality: "good", mGu: "વેપાર અને લાભ માટે શુભ", mEn: "Gain & Business" },
    { gu: "અમૃત", en: "Amrit", quality: "good", mGu: "સર્વશ્રેષ્ઠ શુભ", mEn: "Best Auspicious" },
  ];

  const nightMeta: Array<{
    gu: string;
    en: string;
    quality: "good" | "neutral" | "bad";
    mGu: string;
    mEn: string;
  }> = [
    { gu: "ચલ", en: "Chal", quality: "neutral", mGu: "મુસાફરી માટે યોગ્ય", mEn: "Good for Travel" },
    { gu: "રોગ", en: "Rog", quality: "bad", mGu: "અશુભ સમય", mEn: "Inauspicious" },
    { gu: "કાળ", en: "Kaal", quality: "bad", mGu: "અશુભ સમય", mEn: "Inauspicious" },
    { gu: "લાભ", en: "Labh", quality: "good", mGu: "લાભદાયી સમય", mEn: "Gainful" },
    { gu: "ઉદ્વેગ", en: "Udveg", quality: "bad", mGu: "અશુભ સમય", mEn: "Unfavorable" },
    { gu: "શુભ", en: "Shubh", quality: "good", mGu: "શુભ સમય", mEn: "Auspicious" },
    { gu: "અમૃત", en: "Amrit", quality: "good", mGu: "સર્વશ્રેષ્ઠ શુભ", mEn: "Best Auspicious" },
    { gu: "ચલ", en: "Chal", quality: "neutral", mGu: "સામાન્ય શુભ", mEn: "Neutral / Travel" },
  ];

  return {
    day: dayMeta.map((slot, i) => ({
      name: { gu: slot.gu, en: slot.en },
      timing: `${fmt(baseDay + i * dayDur)} - ${fmt(baseDay + (i + 1) * dayDur)}`,
      quality: slot.quality,
      meaning: { gu: slot.mGu, en: slot.mEn },
    })),
    night: nightMeta.map((slot, i) => ({
      name: { gu: slot.gu, en: slot.en },
      timing: `${fmt(baseNight + i * nightDur)} - ${fmt(baseNight + (i + 1) * nightDur)}`,
      quality: slot.quality,
      meaning: { gu: slot.mGu, en: slot.mEn },
    })),
  };
}

function makeCityData(
  cityKey: PanchangCityKey,
  gu: string,
  en: string,
  regionGu: string,
  regionEn: string,
  sunrise: string,
  sunset: string,
  moonrise: string,
  abhijitMuhurat: string,
  rahuKaal: string,
  yamaganda: string,
  gulikaKaal: string,
  offsetMin: number,
  isDiaspora = false
): CityPanchang {
  return {
    cityKey,
    cityName: { gu, en },
    region: { gu: regionGu, en: regionEn },
    isDiaspora,
    vikramSamvat: { gu: "વિક્રમ સંવત ૨૦૮૩", en: "Vikram Samvat 2083" },
    gujaratiMonth: { gu: "કારતક વદ", en: "Kartak Vad (Krishna Paksha)" },
    tithi: { gu: "કારતક વદ છઠ્ઠ", en: "Kartak Vad Chhath (Shashthi)" },
    tithiEnd: "04:18 PM",
    vaar: { gu: "સોમવાર", en: "Somvaar (Monday)" },
    nakshatra: { gu: "આશ્લેષા", en: "Ashlesha" },
    nakshatraEnd: "06:42 PM",
    yoga: { gu: "બ્રહ્મ યોગ", en: "Brahma Yoga" },
    karana: { gu: "વણિજ કરણ", en: "Vanija Karana" },
    chandraRashi: { gu: "કર્ક (રાત્રિ સુધી)", en: "Kark (Cancer)" },
    sunrise,
    sunset,
    moonrise,
    abhijitMuhurat,
    rahuKaal,
    yamaganda,
    gulikaKaal,
    auspiciousNote: {
      gu: "આજે સોમવાર અને બ્રહ્મ યોગનો શુભ સંયોગ — શિવ પૂજન, નવા વ્યવસાયિક આયોજન અને મુસાફરી માટે ઉત્તમ દિવસ.",
      en: "Auspicious Monday with Brahma Yoga — favorable for Shiva Puja, business planning, and travel during Shubh/Labh Choghadiya.",
    },
    choghadiya: buildMondayChoghadiya(offsetMin),
  };
}

export const CITY_PANCHANG_MAP: Record<PanchangCityKey, CityPanchang> = {
  mumbai: makeCityData(
    "mumbai",
    "મુંબઈ",
    "Mumbai",
    "મહારાષ્ટ્ર, ભારત (IST)",
    "Maharashtra, India (IST)",
    "06:54 AM",
    "06:00 PM",
    "11:14 PM",
    "12:04 PM - 12:49 PM",
    "08:17 AM - 09:40 AM",
    "11:04 AM - 12:27 PM",
    "01:50 PM - 03:13 PM",
    2
  ),
  ahmedabad: makeCityData(
    "ahmedabad",
    "અમદાવાદ",
    "Ahmedabad",
    "ગુજરાત, ભારત (IST)",
    "Gujarat, India (IST)",
    "07:03 AM",
    "05:54 PM",
    "11:18 PM",
    "12:07 PM - 12:50 PM",
    "08:24 AM - 09:46 AM",
    "11:07 AM - 12:28 PM",
    "01:50 PM - 03:11 PM",
    11
  ),
  surat: makeCityData(
    "surat",
    "સુરત",
    "Surat",
    "ગુજરાત, ભારત (IST)",
    "Gujarat, India (IST)",
    "06:58 AM",
    "05:56 PM",
    "11:15 PM",
    "12:05 PM - 12:49 PM",
    "08:20 AM - 09:42 AM",
    "11:05 AM - 12:27 PM",
    "01:49 PM - 03:11 PM",
    6
  ),
  rajkot: makeCityData(
    "rajkot",
    "રાજકોટ",
    "Rajkot",
    "સૌરાષ્ટ્ર, ગુજરાત (IST)",
    "Saurashtra, Gujarat (IST)",
    "07:09 AM",
    "06:02 PM",
    "11:25 PM",
    "12:14 PM - 12:57 PM",
    "08:30 AM - 09:52 AM",
    "11:14 AM - 12:35 PM",
    "01:57 PM - 03:19 PM",
    17
  ),
  vadodara: makeCityData(
    "vadodara",
    "વડોદરા",
    "Vadodara",
    "ગુજરાત, ભારત (IST)",
    "Gujarat, India (IST)",
    "07:00 AM",
    "05:53 PM",
    "11:16 PM",
    "12:05 PM - 12:48 PM",
    "08:21 AM - 09:43 AM",
    "11:05 AM - 12:26 PM",
    "01:48 PM - 03:10 PM",
    8
  ),
  delhi: makeCityData(
    "delhi",
    "દિલ્હી",
    "Delhi",
    "નવી દિલ્હી, ભારત (IST)",
    "New Delhi, India (IST)",
    "06:56 AM",
    "05:24 PM",
    "11:01 PM",
    "11:49 AM - 12:31 PM",
    "08:14 AM - 09:33 AM",
    "10:51 AM - 12:10 PM",
    "01:28 PM - 02:47 PM",
    4
  ),
  london: makeCityData(
    "london",
    "લંડન",
    "London",
    "યુનાઇટેડ કિંગડમ (GMT)",
    "United Kingdom (GMT)",
    "07:43 AM",
    "03:55 PM",
    "10:42 PM",
    "11:33 AM - 12:06 PM",
    "08:44 AM - 09:46 AM",
    "10:47 AM - 11:49 AM",
    "12:50 PM - 01:52 PM",
    51,
    true
  ),
  newyork: makeCityData(
    "newyork",
    "ન્યૂ યોર્ક",
    "New York",
    "અમેરિકા (EST)",
    "United States (EST)",
    "07:00 AM",
    "04:29 PM",
    "10:50 PM",
    "11:25 AM - 12:03 PM",
    "08:11 AM - 09:22 AM",
    "10:33 AM - 11:44 AM",
    "12:55 PM - 02:06 PM",
    8,
    true
  ),
  toronto: makeCityData(
    "toronto",
    "ટોરોન્ટો",
    "Toronto",
    "કેનેડા (EST)",
    "Canada (EST)",
    "07:31 AM",
    "04:42 PM",
    "11:12 PM",
    "11:48 AM - 12:25 PM",
    "08:40 AM - 09:49 AM",
    "10:58 AM - 12:06 PM",
    "01:15 PM - 02:24 PM",
    39,
    true
  ),
  nairobi: makeCityData(
    "nairobi",
    "નૈરોબી",
    "Nairobi",
    "કેન્યા (EAT)",
    "Kenya (EAT)",
    "06:16 AM",
    "06:28 PM",
    "11:08 PM",
    "11:57 AM - 12:46 PM",
    "07:47 AM - 09:19 AM",
    "10:50 AM - 12:22 PM",
    "01:53 PM - 03:25 PM",
    -36,
    true
  ),
};

export interface CalendarFestivalDay {
  date: string; // YYYY-MM-DD
  dayNum: number;
  gujaratiTithi: LocalizedText;
  festival?: LocalizedText;
  tag?: "ekadashi" | "poonam" | "amavasya" | "festival" | "holiday";
}

export interface MonthlyCalendarData {
  monthKey: string;
  monthLabel: LocalizedText;
  gujaratiMonthRange: LocalizedText;
  startWeekday: number; // 0 = Sun, 1 = Mon...
  daysInMonth: number;
  highlights: CalendarFestivalDay[];
}

export const MONTHLY_CALENDARS: MonthlyCalendarData[] = [
  {
    monthKey: "2026-12",
    monthLabel: { gu: "ડિસેમ્બર ૨૦૨૬", en: "December 2026" },
    gujaratiMonthRange: {
      gu: "કારતક વદ — માગશર સુદ/વદ (વિ. સં. ૨૦૮૩)",
      en: "Kartak Vad — Magshar Sud/Vad (VS 2083)",
    },
    startWeekday: 2, // Tuesday
    daysInMonth: 31,
    highlights: [
      {
        date: "2026-12-01",
        dayNum: 1,
        gujaratiTithi: { gu: "કારતક વદ સાતમ", en: "Kartak Vad Satam" },
        festival: { gu: "કાલભૈરવ જયંતી", en: "Kalabhairav Jayanti" },
        tag: "festival",
      },
      {
        date: "2026-12-05",
        dayNum: 5,
        gujaratiTithi: { gu: "કારતક વદ અગિયારસ", en: "Kartak Vad Ekadashi" },
        festival: { gu: "ઉત્પત્તિ એકાદશી", en: "Utpanna Ekadashi" },
        tag: "ekadashi",
      },
      {
        date: "2026-12-09",
        dayNum: 9,
        gujaratiTithi: { gu: "કારતક વદ અમાસ", en: "Kartak Amavasya" },
        festival: { gu: "દર્શ અમાસ", en: "Darsha Amavasya" },
        tag: "amavasya",
      },
      {
        date: "2026-12-14",
        dayNum: 14,
        gujaratiTithi: { gu: "માગશર સુદ પાંચમ", en: "Magshar Sud Pancham" },
        festival: { gu: "વિવાહ પંચમી", en: "Vivah Panchami" },
        tag: "festival",
      },
      {
        date: "2026-12-16",
        dayNum: 16,
        gujaratiTithi: { gu: "માગશર સુદ સાતમ", en: "Magshar Sud Satam" },
        festival: { gu: "ધનુર્માસ પ્રારંભ (કમુરતા)", en: "Dhanurmas Begins (Kamurta)" },
        tag: "festival",
      },
      {
        date: "2026-12-20",
        dayNum: 20,
        gujaratiTithi: { gu: "માગશર સુદ અગિયારસ", en: "Magshar Sud Ekadashi" },
        festival: { gu: "મોક્ષદા એકાદશી • ગીતા જયંતી", en: "Mokshada Ekadashi & Gita Jayanti" },
        tag: "ekadashi",
      },
      {
        date: "2026-12-23",
        dayNum: 23,
        gujaratiTithi: { gu: "માગશર સુદ પૂનમ", en: "Magshar Poonam" },
        festival: { gu: "દત્ત જયંતી • માગશર પૂનમ", en: "Datta Jayanti & Magshar Poonam" },
        tag: "poonam",
      },
      {
        date: "2026-12-25",
        dayNum: 25,
        gujaratiTithi: { gu: "માગશર વદ બીજ", en: "Magshar Vad Beej" },
        festival: { gu: "નાતાલ (જાહેર રજા)", en: "Christmas (Public Holiday)" },
        tag: "holiday",
      },
    ],
  },
  {
    monthKey: "2027-01",
    monthLabel: { gu: "જાન્યુઆરી ૨૦૨૭", en: "January 2027" },
    gujaratiMonthRange: {
      gu: "માગશર વદ — પોષ સુદ/વદ (વિ. સં. ૨૦૮૩)",
      en: "Magshar Vad — Posh Sud/Vad (VS 2083)",
    },
    startWeekday: 5, // Friday
    daysInMonth: 31,
    highlights: [
      {
        date: "2027-01-03",
        dayNum: 3,
        gujaratiTithi: { gu: "માગશર વદ અગિયારસ", en: "Magshar Vad Ekadashi" },
        festival: { gu: "સફલા એકાદશી", en: "Saphala Ekadashi" },
        tag: "ekadashi",
      },
      {
        date: "2027-01-07",
        dayNum: 7,
        gujaratiTithi: { gu: "માગશર વદ અમાસ", en: "Magshar Amavasya" },
        festival: { gu: "માગશર અમાસ", en: "Magshar Amavasya" },
        tag: "amavasya",
      },
      {
        date: "2027-01-14",
        dayNum: 14,
        gujaratiTithi: { gu: "પોષ સુદ સાતમ", en: "Posh Sud Satam" },
        festival: { gu: "મકર સંક્રાંતિ • ઉત્તરાયણ", en: "Makar Sankranti / Uttarayan" },
        tag: "festival",
      },
      {
        date: "2027-01-18",
        dayNum: 18,
        gujaratiTithi: { gu: "પોષ સુદ અગિયારસ", en: "Posh Sud Ekadashi" },
        festival: { gu: "પુત્રદા એકાદશી", en: "Pausha Putrada Ekadashi" },
        tag: "ekadashi",
      },
      {
        date: "2027-01-22",
        dayNum: 22,
        gujaratiTithi: { gu: "પોષ સુદ પૂનમ", en: "Posh Poonam" },
        festival: { gu: "પોષી પૂનમ • શાકંભરી પૂર્ણિમા", en: "Poshi Poonam / Shakambhari Purnima" },
        tag: "poonam",
      },
      {
        date: "2027-01-26",
        dayNum: 26,
        gujaratiTithi: { gu: "પોષ વદ ચોથ", en: "Posh Vad Choth" },
        festival: { gu: "પ્રજાસત્તાક દિન (જાહેર રજા)", en: "Republic Day (Public Holiday)" },
        tag: "holiday",
      },
    ],
  },
];
