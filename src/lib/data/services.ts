import { LocalizedText } from "@/lib/i18n/config";

export interface KundliTier {
  code: string;
  birthRegion: "india" | "abroad";
  reportType: "ganit" | "ganit_bhavfal";
  deliveryRegion: "india" | "international";
  title: LocalizedText;
  shortDesc: LocalizedText;
  priceInr: number;
  approxUsd: number;
  turnaround: LocalizedText;
  includes: LocalizedText[];
}

export const KUNDLI_TIERS: KundliTier[] = [
  {
    code: "sm=1",
    birthRegion: "india",
    reportType: "ganit",
    deliveryRegion: "india",
    title: {
      gu: "નિરયન ગણિત પદ્ધતિ (ભારત)",
      en: "Nirayan Ganit Paddhati (India Birth)",
    },
    shortDesc: {
      gu: "ભારતમાં જન્મેલા બાળક માટે સૂક્ષ્મ નિરયન ગણિત, ગ્રહસ્પષ્ટ, નવમાંશ, દશા કોષ્ટક અને અષ્ટકવર્ગ.",
      en: "Precision Nirayan astronomical calculations, planetary degrees, Navamsha, Vimshottari Dasha & Ashtakvarga for births in India.",
    },
    priceInr: 649,
    approxUsd: 8,
    turnaround: { gu: "૩–૪ કામકાજના દિવસ", en: "3–4 Business Days" },
    includes: [
      { gu: "લગ્ન કુંડળી, ચંદ્ર કુંડળી અને નવમાંશ કુંડળી", en: "Lagna, Chandra & Navamsha Charts" },
      { gu: "વિંશોત્તરી મહાદશા અને અંતરદશા કોષ્ટક", en: "Vimshottari Mahadasha & Antardasha Tables" },
      { gu: "જન્મ નક્ષત્ર, ચરણ, રાશી અને અક્ષર", en: "Birth Nakshatra, Pada, Rashi & Naming Letters" },
      { gu: "સૌરાષ્ટ્ર ટ્રસ્ટ જ્યોતિષ વિભાગ દ્વારા પ્રમાણિત", en: "Verified by Saurashtra Trust Jyotish Scholars" },
    ],
  },
  {
    code: "sm=2",
    birthRegion: "india",
    reportType: "ganit_bhavfal",
    deliveryRegion: "india",
    title: {
      gu: "નિરયન ગણિત + ભાવફળ (ભારત)",
      en: "Nirayan Ganit + Bhavfal (India Birth)",
    },
    shortDesc: {
      gu: "સંપૂર્ણ નિરયન ગણિત સાથે જીવનના ૧૨ ભાવોનું વિસ્તૃત ફળકથન, શિક્ષણ, કારકિર્દી, લગ્ન અને આરોગ્ય માર્ગદર્શન.",
      en: "Complete Nirayan Ganit calculations plus detailed 12-house Bhavfal predictions covering education, career, marriage & health.",
    },
    priceInr: 885,
    approxUsd: 11,
    turnaround: { gu: "૪–૫ કામકાજના દિવસ", en: "4–5 Business Days" },
    includes: [
      { gu: "નિરયન ગણિતની તમામ વિગતો અને ગ્રહ કોષ્ટકો", en: "All Nirayan Ganit charts & planetary tables" },
      { gu: "૧૨ ભાવોનું વિસ્તૃત ભાવફળ (ગુજરાતીમાં)", en: "Detailed 12-House Bhavfal Life Reading" },
      { gu: "શુભ રત્ન, ગ્રહ શાંતિ અને જીવન માર્ગદર્શન", en: "Favorable gemstones, remedies & life guidance" },
      { gu: "ડિજિટલ PDF + ભારતમાં પોસ્ટલ ડિલિવરી", en: "Digital PDF + Postal Booklet Delivery in India" },
    ],
  },
  {
    code: "sm=12",
    birthRegion: "abroad",
    reportType: "ganit",
    deliveryRegion: "india",
    title: {
      gu: "કુંડળી પરદેશ — નિરયન ગણિત (ફક્ત)",
      en: "International Birth — Nirayan Ganit Only",
    },
    shortDesc: {
      gu: "વિદેશમાં જન્મેલા બાળક માટે આંતરરાષ્ટ્રીય અક્ષાંશ-રેખાંશ તથા S.T./D.S.T. આધારિત સૂક્ષ્મ નિરયન ગણિત.",
      en: "Precision Nirayan Ganit using international latitude/longitude and Standard/Daylight Saving Time (S.T./D.S.T.) adjustments.",
    },
    priceInr: 1239,
    approxUsd: 15,
    turnaround: { gu: "૪–૫ કામકાજના દિવસ", en: "4–5 Business Days" },
    includes: [
      { gu: "વિદેશી શહેર મુજબ સચોટ અક્ષાંશ-રેખાંશ અને D.S.T. ગણતરી", en: "Exact foreign coordinates & D.S.T. time conversion" },
      { gu: "લગ્ન, ચંદ્ર, નવમાંશ અને દશા કોષ્ટકો", en: "Lagna, Chandra, Navamsha & Dasha tables" },
      { gu: "જન્મ નક્ષત્ર અને શુભ નામાક્ષર", en: "Birth Nakshatra & auspicious naming letters" },
      { gu: "ડિજિટલ PDF + ભારતીય સરનામે ડિલિવરી", en: "Digital PDF + Delivery to India Address" },
    ],
  },
  {
    code: "sm=13",
    birthRegion: "abroad",
    reportType: "ganit_bhavfal",
    deliveryRegion: "india",
    title: {
      gu: "કુંડળી પરદેશ — નિરયન ગણિત + ભાવફળ (ભારત ડિલિવરી)",
      en: "International Birth — Ganit + Bhavfal (India Delivery / PDF)",
    },
    shortDesc: {
      gu: "વિદેશમાં જન્મેલા બાળકની સંપૂર્ણ ગણિત + ભાવફળ કુંડળી, ડિજિટલ PDF અથવા ભારતના સરનામે ડિલિવરી માટે.",
      en: "Full Nirayan Ganit + 12-house Bhavfal for a child born abroad, delivered via Digital PDF and/or Indian postal address.",
    },
    priceInr: 1829,
    approxUsd: 22,
    turnaround: { gu: "૫–૬ કામકાજના દિવસ", en: "5–6 Business Days" },
    includes: [
      { gu: "વિદેશી જન્મ માટે સચોટ નિરયન ગણિત + D.S.T. એડજસ્ટમેન્ટ", en: "Foreign birth Nirayan Ganit + D.S.T. adjustment" },
      { gu: "સંપૂર્ણ ૧૨ ભાવોનું વિસ્તૃત ભાવફળ", en: "Comprehensive 12-House Bhavfal interpretation" },
      { gu: "ડિજિટલ PDF (ઈમેઈલ/WhatsApp) + ભારતમાં પોસ્ટલ નકલ", en: "Digital PDF + Printed copy to Indian address" },
    ],
  },
  {
    code: "sm=14",
    birthRegion: "abroad",
    reportType: "ganit_bhavfal",
    deliveryRegion: "international",
    title: {
      gu: "કુંડળી પરદેશ — નિરયન ગણિત + ભાવફળ (વિદેશ કુરિયર સહિત)",
      en: "International Birth — Ganit + Bhavfal (International Dispatch)",
    },
    shortDesc: {
      gu: "વિદેશમાં જન્મેલા બાળકની સંપૂર્ણ ગણિત + ભાવફળ કુંડળી, વિદેશના સરનામે આંતરરાષ્ટ્રીય પોસ્ટ/કુરિયર ડિલિવરી સહિત.",
      en: "Complete Nirayan Ganit + Bhavfal for births abroad, including international postal dispatch to UK, USA, Canada, Australia & more.",
    },
    priceInr: 2183,
    approxUsd: 26,
    turnaround: { gu: "૫–૭ કામકાજના દિવસ (PDF) + આંતરરાષ્ટ્રીય પોસ્ટ", en: "5–7 Days (PDF) + International Dispatch" },
    includes: [
      { gu: "વિદેશી જન્મ માટે સચોટ નિરયન ગણિત + D.S.T. એડજસ્ટમેન્ટ", en: "Foreign birth Nirayan Ganit + D.S.T. adjustment" },
      { gu: "સંપૂર્ણ ૧૨ ભાવોનું વિસ્તૃત ભાવફળ", en: "Comprehensive 12-House Bhavfal reading" },
      { gu: "ડિજિટલ PDF + વિદેશના સરનામે પ્રિન્ટ બુકલેટ ડિસ્પેચ", en: "Digital PDF + International Printed Booklet Dispatch" },
    ],
  },
];

export const RASHIS: Array<{ value: string; gu: string; en: string; letters: string }> = [
  { value: "Mesh", gu: "મેષ", en: "Aries (Mesh)", letters: "અ, લ, ઇ" },
  { value: "Vrishabh", gu: "વૃષભ", en: "Taurus (Vrishabh)", letters: "બ, વ, ઉ" },
  { value: "Mithun", gu: "મિથુન", en: "Gemini (Mithun)", letters: "ક, છ, ઘ" },
  { value: "Kark", gu: "કર્ક", en: "Cancer (Kark)", letters: "ડ, હ" },
  { value: "Sinh", gu: "સિંહ", en: "Leo (Sinh)", letters: "મ, ટ" },
  { value: "Kanya", gu: "કન્યા", en: "Virgo (Kanya)", letters: "પ, ઠ, ણ" },
  { value: "Tula", gu: "તુલા", en: "Libra (Tula)", letters: "ર, ત" },
  { value: "Vrishchik", gu: "વૃશ્ચિક", en: "Scorpio (Vrishchik)", letters: "ન, ય" },
  { value: "Dhanu", gu: "ધનુ", en: "Sagittarius (Dhanu)", letters: "ભ, ધ, ફ, ઢ" },
  { value: "Makar", gu: "મકર", en: "Capricorn (Makar)", letters: "ખ, જ" },
  { value: "Kumbh", gu: "કુંભ", en: "Aquarius (Kumbh)", letters: "ગ, શ, સ, ષ" },
  { value: "Meen", gu: "મીન", en: "Pisces (Meen)", letters: "દ, ચ, ઝ, થ" },
];

export const HINDU_MONTHS: Array<{ value: string; gu: string; en: string }> = [
  { value: "Kartik", gu: "કારતક", en: "Kartik (Kartak)" },
  { value: "Magshar", gu: "માગશર", en: "Magshar" },
  { value: "Posh", gu: "પોષ", en: "Posh" },
  { value: "Maha", gu: "મહા", en: "Maha" },
  { value: "Fagan", gu: "ફાગણ", en: "Fagan" },
  { value: "Chaitra", gu: "ચૈત્ર", en: "Chaitra" },
  { value: "Vaishakh", gu: "વૈશાખ", en: "Vaishakh" },
  { value: "Jeth", gu: "જેઠ", en: "Jeth" },
  { value: "Ashadh", gu: "અષાઢ", en: "Ashadh" },
  { value: "Shravan", gu: "શ્રાવણ", en: "Shravan" },
  { value: "Bhadarvo", gu: "ભાદરવો", en: "Bhadarvo" },
  { value: "Aso", gu: "આસો", en: "Aso (Ashwin)" },
];

export const TITHIS: Array<{ value: string; gu: string; en: string }> = [
  { value: "1", gu: "એકમ (૧)", en: "Ekam (1st)" },
  { value: "2", gu: "બીજ (૨)", en: "Beej (2nd)" },
  { value: "3", gu: "ત્રીજ (૩)", en: "Treej (3rd)" },
  { value: "4", gu: "ચોથ (૪)", en: "Choth (4th)" },
  { value: "5", gu: "પાંચમ (૫)", en: "Pancham (5th)" },
  { value: "6", gu: "છઠ્ઠ (૬)", en: "Chhath (6th)" },
  { value: "7", gu: "સાતમ (૭)", en: "Satam (7th)" },
  { value: "8", gu: "આઠમ (૮)", en: "Atham (8th)" },
  { value: "9", gu: "નોમ (૯)", en: "Nom (9th)" },
  { value: "10", gu: "દશમ (૧૦)", en: "Dasham (10th)" },
  { value: "11", gu: "અગિયારસ (૧૧)", en: "Ekadashi (11th)" },
  { value: "12", gu: "બારસ (૧૨)", en: "Baras (12th)" },
  { value: "13", gu: "તેરસ (૧૩)", en: "Teras (13th)" },
  { value: "14", gu: "ચૌદશ (૧૪)", en: "Chaudash (14th)" },
  { value: "15", gu: "પૂનમ / અમાસ (૧૫)", en: "Poonam / Amavasya (15th)" },
];

export const COMPASS_DIRECTIONS: Array<{ value: string; gu: string; en: string }> = [
  { value: "East", gu: "પૂર્વ (East)", en: "East (Purva)" },
  { value: "North", gu: "ઉત્તર (North)", en: "North (Uttar)" },
  { value: "West", gu: "પશ્ચિમ (West)", en: "West (Paschim)" },
  { value: "South", gu: "દક્ષિણ (South)", en: "South (Dakshin)" },
  { value: "North-East", gu: "ઈશાન / ઉત્તર-પૂર્વ (North-East)", en: "North-East (Ishan)" },
  { value: "South-East", gu: "અગ્નિ / દક્ષિણ-પૂર્વ (South-East)", en: "South-East (Agni)" },
  { value: "South-West", gu: "નૈઋત્ય / દક્ષિણ-પશ્ચિમ (South-West)", en: "South-West (Nairutya)" },
  { value: "North-West", gu: "વાયવ્ય / ઉત્તર-પશ્ચિમ (North-West)", en: "North-West (Vayavya)" },
];

export interface CityPreset {
  city: string;
  state: string;
  country: string;
  isAbroad: boolean;
  defaultDst: boolean;
  tzLabel: string;
}

export const BIRTH_CITY_PRESETS: CityPreset[] = [
  { city: "Mumbai", state: "Maharashtra", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Ahmedabad", state: "Gujarat", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Surat", state: "Gujarat", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Rajkot", state: "Gujarat", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Vadodara", state: "Gujarat", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Bhuj", state: "Gujarat", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Jamnagar", state: "Gujarat", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Bhavnagar", state: "Gujarat", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "Pune", state: "Maharashtra", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "New Delhi", state: "Delhi", country: "India", isAbroad: false, defaultDst: false, tzLabel: "IST (UTC+5:30)" },
  { city: "London", state: "Greater London", country: "United Kingdom", isAbroad: true, defaultDst: true, tzLabel: "GMT / BST (D.S.T. applicable)" },
  { city: "Leicester", state: "Leicestershire", country: "United Kingdom", isAbroad: true, defaultDst: true, tzLabel: "GMT / BST (D.S.T. applicable)" },
  { city: "New York", state: "New York", country: "United States", isAbroad: true, defaultDst: true, tzLabel: "EST / EDT (D.S.T. applicable)" },
  { city: "Edison", state: "New Jersey", country: "United States", isAbroad: true, defaultDst: true, tzLabel: "EST / EDT (D.S.T. applicable)" },
  { city: "Chicago", state: "Illinois", country: "United States", isAbroad: true, defaultDst: true, tzLabel: "CST / CDT (D.S.T. applicable)" },
  { city: "Houston", state: "Texas", country: "United States", isAbroad: true, defaultDst: true, tzLabel: "CST / CDT (D.S.T. applicable)" },
  { city: "San Jose", state: "California", country: "United States", isAbroad: true, defaultDst: true, tzLabel: "PST / PDT (D.S.T. applicable)" },
  { city: "Toronto", state: "Ontario", country: "Canada", isAbroad: true, defaultDst: true, tzLabel: "EST / EDT (D.S.T. applicable)" },
  { city: "Nairobi", state: "Nairobi", country: "Kenya", isAbroad: true, defaultDst: false, tzLabel: "EAT (UTC+3:00)" },
  { city: "Dubai", state: "Dubai", country: "UAE", isAbroad: true, defaultDst: false, tzLabel: "GST (UTC+4:00)" },
  { city: "Sydney", state: "New South Wales", country: "Australia", isAbroad: true, defaultDst: true, tzLabel: "AEST / AEDT (D.S.T. applicable)" },
];

export const UPCOMING_MUHURAT_MONTHS: string[] = [
  "December-2026",
  "January-2027",
  "February-2027",
  "March-2027",
  "April-2027",
  "May-2027",
  "June-2027",
  "July-2027",
  "August-2027",
  "September-2027",
  "October-2027",
  "November-2027",
  "December-2027",
  "January-2028",
  "February-2028",
  "March-2028",
  "April-2028",
];
