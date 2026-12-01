import { LocalizedText } from "@/lib/i18n/config";

export interface RashifalSign {
  slug: string;
  symbol: string;
  name: LocalizedText;
  letters: string;
  lord: LocalizedText;
  element: LocalizedText;
  luckyColor: LocalizedText;
  luckyNumber: string;
  ratings: {
    career: number;
    finance: number;
    health: number;
    family: number;
  };
  daily: LocalizedText;
  weekly: LocalizedText;
  yearly2083: LocalizedText;
}

export const RASHIFAL_SIGNS: RashifalSign[] = [
  {
    slug: "mesh",
    symbol: "♈",
    name: { gu: "મેષ", en: "Mesh (Aries)" },
    letters: "અ, લ, ઇ",
    lord: { gu: "મંગળ", en: "Mars" },
    element: { gu: "અગ્નિ", en: "Fire" },
    luckyColor: { gu: "લાલ / કેસરી", en: "Red / Saffron" },
    luckyNumber: "9",
    ratings: { career: 4, finance: 4, health: 4, family: 5 },
    daily: {
      gu: "આજે કાર્યક્ષેત્રે નવી તકો પ્રાપ્ત થશે. અટકેલા નાણાકીય વ્યવહારો આગળ વધશે અને પરિવારમાં આનંદનું વાતાવરણ રહેશે.",
      en: "Fresh opportunities arise at work today. Pending financial matters gain momentum and family harmony stays strong.",
    },
    weekly: {
      gu: "આ સપ્તાહે વ્યવસાયિક ભાગીદારીમાં લાભ અને પ્રવાસના યોગ છે. બુધવાર પછી મહત્વપૂર્ણ નિર્ણયો લેવા શુભ રહેશે.",
      en: "Favorable week for business partnerships and short travel. Important decisions taken after Wednesday bring steady results.",
    },
    yearly2083: {
      gu: "વિક્રમ સંવત ૨૦૮૩ મેષ રાશી માટે પ્રગતિ અને સ્થિરતાનું વર્ષ છે. ગુરુના શુભ ગોચરથી મિલકત, કારકિર્દી અને પરિવારમાં શુભ પ્રસંગોના યોગ બનશે.",
      en: "Vikram Samvat 2083 brings steady career growth and property stability for Mesh Rashi, supported by favorable Jupiter transits.",
    },
  },
  {
    slug: "vrishabh",
    symbol: "♉",
    name: { gu: "વૃષભ", en: "Vrishabh (Taurus)" },
    letters: "બ, વ, ઉ",
    lord: { gu: "શુક્ર", en: "Venus" },
    element: { gu: "પૃથ્વી", en: "Earth" },
    luckyColor: { gu: "સફેદ / ક્રીમ", en: "White / Cream" },
    luckyNumber: "6",
    ratings: { career: 5, finance: 4, health: 4, family: 4 },
    daily: {
      gu: "વ્યવસાય અને નોકરીમાં તમારી મહેનતની કદર થશે. રોકાણ માટે શુભ દિવસ છે, પરંતુ ખર્ચ પર સંયમ રાખવો.",
      en: "Your dedication at work is recognized today. Good day for long-term planning while keeping discretionary spending balanced.",
    },
    weekly: {
      gu: "સપ્તાહના મધ્યમાં આર્થિક લાભ અને નવા સંપર્કોથી ફાયદો થશે. કલા, મીડિયા અને વેપાર ક્ષેત્રે ઉત્તમ સફળતા.",
      en: "Mid-week brings financial gains and helpful new contacts, especially in commerce, design, and family business.",
    },
    yearly2083: {
      gu: "સંવત ૨૦૮૩માં આવકના નવા સ્ત્રોત ખુલશે. વિદેશ પ્રવાસ અને ઉચ્ચ અભ્યાસ માટે આ વર્ષ અત્યંત અનુકૂળ રહેશે.",
      en: "Samvat 2083 opens new income streams and supports international travel, higher education, and family celebrations.",
    },
  },
  {
    slug: "mithun",
    symbol: "♊",
    name: { gu: "મિથુન", en: "Mithun (Gemini)" },
    letters: "ક, છ, ઘ",
    lord: { gu: "બુધ", en: "Mercury" },
    element: { gu: "વાયુ", en: "Air" },
    luckyColor: { gu: "લીલો", en: "Green" },
    luckyNumber: "5",
    ratings: { career: 4, finance: 4, health: 3, family: 4 },
    daily: {
      gu: "બૌદ્ધિક અને સંવાદ સંબંધિત કાર્યોમાં સફળતા મળશે. મિત્રો અને સહકર્મીઓનો સહકાર ઉત્સાહ વધારશે.",
      en: "Communication, writing, and negotiation bring strong results today. Support from peers boosts confidence.",
    },
    weekly: {
      gu: "નવા પ્રોજેક્ટની શરૂઆત માટે અનુકૂળ સમય. આરોગ્યમાં નિયમિત આહાર અને પૂરતી ઊંઘ પર ધ્યાન આપવું.",
      en: "Good week to launch new initiatives. Pay attention to sleep and routine wellness mid-week.",
    },
    yearly2083: {
      gu: "વિક્રમ સંવત ૨૦૮૩માં તમારી બુદ્ધિમત્તાથી વ્યવસાયમાં વિસ્તરણ થશે. વર્ષના ઉત્તરાર્ધમાં માન-સન્માન અને આર્થિક પ્રગતિ.",
      en: "Smart strategic choices expand your career in VS 2083, with notable recognition and financial uplift in the second half.",
    },
  },
  {
    slug: "kark",
    symbol: "♋",
    name: { gu: "કર્ક", en: "Kark (Cancer)" },
    letters: "ડ, હ",
    lord: { gu: "ચંદ્ર", en: "Moon" },
    element: { gu: "જળ", en: "Water" },
    luckyColor: { gu: "દૂધિયો સફેદ", en: "Pearl White" },
    luckyNumber: "2",
    ratings: { career: 4, finance: 5, health: 4, family: 5 },
    daily: {
      gu: "ચંદ્ર તમારી રાશીમાં હોવાથી મન પ્રસન્ન રહેશે. ઘર-પરિવાર અને માતા-પિતાના આશીર્વાદથી શુભ કાર્ય પૂર્ણ થશે.",
      en: "Moon brings emotional clarity and peace today. Family warmth and elders' blessings support auspicious decisions.",
    },
    weekly: {
      gu: "જમીન, મકાન અને બચત સંબંધિત બાબતોમાં સફળતા. પરિવાર સાથે ધાર્મિક પ્રવાસના શુભ યોગ.",
      en: "Positive developments in home, property, and savings. A pleasant spiritual or family outing is indicated.",
    },
    yearly2083: {
      gu: "સંવત ૨૦૮૩ કર્ક રાશી માટે સુખ-સમૃદ્ધિ અને પારિવારિક એકતાનું વર્ષ છે. અટકેલા કાર્યો સરળતાથી પાર પડશે.",
      en: "VS 2083 brings domestic prosperity, emotional balance, and smooth completion of long-pending goals.",
    },
  },
  {
    slug: "sinh",
    symbol: "♌",
    name: { gu: "સિંહ", en: "Sinh (Leo)" },
    letters: "મ, ટ",
    lord: { gu: "સૂર્ય", en: "Sun" },
    element: { gu: "અગ્નિ", en: "Fire" },
    luckyColor: { gu: "સોનેરી / કેસરી", en: "Gold / Orange" },
    luckyNumber: "1",
    ratings: { career: 5, finance: 4, health: 4, family: 4 },
    daily: {
      gu: "નેતૃત્વ શક્તિ અને આત્મવિશ્વાસમાં વધારો થશે. સરકારી અને વહીવટી કાર્યોમાં અનુકૂળ પરિણામ મળશે.",
      en: "Leadership and confidence shine today. Administrative and official matters move smoothly in your favor.",
    },
    weekly: {
      gu: "કારકિર્દીમાં ઉચ્ચ પદ અથવા નવી જવાબદારીના યોગ. અહંકાર ટાળીને ટીમ સાથે આગળ વધવાથી મોટો લાભ.",
      en: "Opportunities for promotion or leadership roles arise. Collaborative teamwork yields the highest rewards.",
    },
    yearly2083: {
      gu: "વિક્રમ સંવત ૨૦૮૩માં સામાજિક પ્રતિષ્ઠા અને વ્યવસાયિક વિસ્તરણ થશે. સૂર્ય ઉપાસનાથી વિશેષ લાભ પ્રાપ્ત થશે.",
      en: "VS 2083 strengthens social standing and business authority, with steady progress across leadership endeavors.",
    },
  },
  {
    slug: "kanya",
    symbol: "♍",
    name: { gu: "કન્યા", en: "Kanya (Virgo)" },
    letters: "પ, ઠ, ણ",
    lord: { gu: "બુધ", en: "Mercury" },
    element: { gu: "પૃથ્વી", en: "Earth" },
    luckyColor: { gu: "આછો લીલો", en: "Mint Green" },
    luckyNumber: "5",
    ratings: { career: 4, finance: 5, health: 4, family: 4 },
    daily: {
      gu: "આયોજનબદ્ધ કાર્યથી ધાર્યું પરિણામ મળશે. નાણાકીય હિસાબ અને બચત માટે આજનો દિવસ શુભ છે.",
      en: "Methodical planning pays off today. Favorable day for financial organization, savings, and contract review.",
    },
    weekly: {
      gu: "શિક્ષણ, આઈટી અને કન્સલ્ટિંગ ક્ષેત્રે પ્રગતિ. જૂના મિત્રો સાથે મુલાકાતથી નવો માર્ગ ખુલશે.",
      en: "Strong progress in education, technology, and advisory fields. Reconnecting with old associates sparks new ideas.",
    },
    yearly2083: {
      gu: "સંવત ૨૦૮૩માં આર્થિક સ્થિતિ મજબૂત બનશે અને નવા રોકાણથી લાંબા ગાળાનો ફાયદો થશે.",
      en: "Samvat 2083 consolidates financial strength and rewards disciplined long-term investments.",
    },
  },
  {
    slug: "tula",
    symbol: "♎",
    name: { gu: "તુલા", en: "Tula (Libra)" },
    letters: "ર, ત",
    lord: { gu: "શુક્ર", en: "Venus" },
    element: { gu: "વાયુ", en: "Air" },
    luckyColor: { gu: "વાદળી / સફેદ", en: "Sky Blue / White" },
    luckyNumber: "6",
    ratings: { career: 4, finance: 4, health: 4, family: 5 },
    daily: {
      gu: "દાંપત્ય જીવન અને ભાગીદારીમાં સુમેળ વધશે. કલાત્મક અને સામાજિક પ્રવૃત્તિઓમાં આનંદ મળશે.",
      en: "Harmony deepens in marriage and business partnerships. Social and creative engagements bring joy.",
    },
    weekly: {
      gu: "નવા કરાર અને વ્યવસાયિક મીટિંગ્સ સફળ રહેશે. સંતુલિત નિર્ણયોથી માનસિક શાંતિ જળવાશે.",
      en: "New agreements and client meetings progress well. Balanced decision-making brings lasting peace of mind.",
    },
    yearly2083: {
      gu: "વિક્રમ સંવત ૨૦૮૩ લગ્ન, ભાગીદારી અને જીવનશૈલીમાં ઉન્નતિ માટે ઉત્તમ વર્ષ સાબિત થશે.",
      en: "VS 2083 is auspicious for marriage, creative partnerships, and elevating overall lifestyle stability.",
    },
  },
  {
    slug: "vrishchik",
    symbol: "♏",
    name: { gu: "વૃશ્ચિક", en: "Vrishchik (Scorpio)" },
    letters: "ન, ય",
    lord: { gu: "મંગળ", en: "Mars" },
    element: { gu: "જળ", en: "Water" },
    luckyColor: { gu: "મરૂન / લાલ", en: "Maroon / Deep Red" },
    luckyNumber: "9",
    ratings: { career: 4, finance: 4, health: 4, family: 4 },
    daily: {
      gu: "સંશોધન, ઊંડા અભ્યાસ અને ગુપ્ત આયોજનમાં સફળતા. ધીરજ અને સંયમથી મુશ્કેલ કાર્ય સરળ બનશે.",
      en: "Research, focused study, and quiet strategy bring breakthroughs. Patience turns complex tasks smooth.",
    },
    weekly: {
      gu: "અણધાર્યા આર્થિક લાભ અને જૂના રોકાણમાંથી સારું વળતર મળવાના યોગ. વાણીમાં મધુરતા રાખવી.",
      en: "Unexpected gains or returns from past investments are favored. Gentle communication strengthens bonds.",
    },
    yearly2083: {
      gu: "સંવત ૨૦૮૩માં દૃઢ સંકલ્પથી મોટી સિદ્ધિઓ પ્રાપ્ત થશે. વિદેશ સંબંધિત વ્યવસાયમાં વિશેષ પ્રગતિ.",
      en: "Determination unlocks major milestones in VS 2083, with notable momentum in international ventures.",
    },
  },
  {
    slug: "dhanu",
    symbol: "♐",
    name: { gu: "ધનુ", en: "Dhanu (Sagittarius)" },
    letters: "ભ, ધ, ફ, ઢ",
    lord: { gu: "ગુરુ", en: "Jupiter" },
    element: { gu: "અગ્નિ", en: "Fire" },
    luckyColor: { gu: "પીળો / કેસરી", en: "Yellow / Saffron" },
    luckyNumber: "3",
    ratings: { career: 5, finance: 4, health: 5, family: 5 },
    daily: {
      gu: "ભાગ્યનો પૂરો સાથ મળશે. ધાર્મિક કાર્ય, ગુરુજનોના આશીર્વાદ અને ઉચ્ચ શિક્ષણમાં ઉત્તમ સફળતા.",
      en: "Fortune favors your efforts today. Auspicious for spiritual pursuits, mentorship, and higher learning.",
    },
    weekly: {
      gu: "લાંબા પ્રવાસ અને નવા વ્યવસાયિક વિસ્તરણ માટે ઉત્તમ સપ્તાહ. સંતાન પક્ષ તરફથી શુભ સમાચાર.",
      en: "Excellent week for long-distance travel and business expansion. Cheerful news from children or younger family.",
    },
    yearly2083: {
      gu: "વિક્રમ સંવત ૨૦૮૩ ધનુ રાશી માટે જ્ઞાન, સમૃદ્ધિ અને ધાર્મિક યાત્રાઓનું અત્યંત શુભ વર્ષ છે.",
      en: "VS 2083 brings wisdom, prosperity, and fulfilling pilgrimages or international journeys for Dhanu Rashi.",
    },
  },
  {
    slug: "makar",
    symbol: "♑",
    name: { gu: "મકર", en: "Makar (Capricorn)" },
    letters: "ખ, જ",
    lord: { gu: "શનિ", en: "Saturn" },
    element: { gu: "પૃથ્વી", en: "Earth" },
    luckyColor: { gu: "ઘેરો વાદળી", en: "Royal Blue" },
    luckyNumber: "8",
    ratings: { career: 5, finance: 5, health: 4, family: 4 },
    daily: {
      gu: "કર્મ અને શિસ્તનું ઉત્તમ ફળ મળશે. વરિષ્ઠ અધિકારીઓનો સહકાર અને સ્થાવર મિલકત સંબંધિત સારા સમાચાર.",
      en: "Disciplined effort delivers tangible rewards today. Support from seniors and positive real-estate news.",
    },
    weekly: {
      gu: "વ્યવસાયમાં મજબૂત પાયો નંખાશે. ધીરજપૂર્વક લીધેલા આર્થિક નિર્ણયો લાંબા ગાળે લાભદાયી નીવડશે.",
      en: "Solid foundations are built in business this week. Patient financial planning secures lasting gains.",
    },
    yearly2083: {
      gu: "સંવત ૨૦૮૩માં શનિની કૃપાથી કારકિર્દીમાં સ્થિર ઉન્નતિ અને મોટા લક્ષ્યોની પ્રાપ્તિ થશે.",
      en: "VS 2083 rewards perseverance with enduring career advancement and major asset creation.",
    },
  },
  {
    slug: "kumbh",
    symbol: "♒",
    name: { gu: "કુંભ", en: "Kumbh (Aquarius)" },
    letters: "ગ, શ, સ, ષ",
    lord: { gu: "શનિ", en: "Saturn" },
    element: { gu: "વાયુ", en: "Air" },
    luckyColor: { gu: "આસમાની / જાંબલી", en: "Indigo / Blue" },
    luckyNumber: "8",
    ratings: { career: 4, finance: 4, health: 4, family: 4 },
    daily: {
      gu: "નવીન વિચારો અને ટેકનોલોજી આધારિત કાર્યોમાં સફળતા. સામાજિક વર્તુળમાં તમારી લોકપ્રિયતા વધશે.",
      en: "Innovative ideas and tech-driven projects flourish today. Social connections bring encouraging news.",
    },
    weekly: {
      gu: "મિત્રો અને સમુદાયના સહયોગથી અટકેલું કામ પૂર્ણ થશે. નવી કુશળતા શીખવા માટે ઉત્તમ સમય.",
      en: "Community and friends help resolve a pending task. Great week for upgrading skills and networking.",
    },
    yearly2083: {
      gu: "વિક્રમ સંવત ૨૦૮૩માં નવી દિશા અને આધુનિક વ્યવસાયોમાં સારી સફળતા મળશે.",
      en: "VS 2083 encourages fresh directions, modern ventures, and steady personal transformation.",
    },
  },
  {
    slug: "meen",
    symbol: "♓",
    name: { gu: "મીન", en: "Meen (Pisces)" },
    letters: "દ, ચ, ઝ, થ",
    lord: { gu: "ગુરુ", en: "Jupiter" },
    element: { gu: "જળ", en: "Water" },
    luckyColor: { gu: "પીળો / સોનેરી", en: "Golden Yellow" },
    luckyNumber: "3",
    ratings: { career: 4, finance: 4, health: 4, family: 5 },
    daily: {
      gu: "આધ્યાત્મિક શાંતિ અને સર્જનાત્મકતામાં વધારો થશે. પરિવાર સાથે સુખદ સમય પસાર થશે.",
      en: "Spiritual calm and creativity flow effortlessly today. Quality time with loved ones brings fulfillment.",
    },
    weekly: {
      gu: "દાન-પુણ્ય અને શુભ કાર્યોમાં સહભાગી થવાના યોગ. વિદેશથી શુભ સમાચાર મળી શકે છે.",
      en: "Auspicious week for charity, family rituals, and encouraging updates from relatives abroad.",
    },
    yearly2083: {
      gu: "સંવત ૨૦૮૩ મીન રાશી માટે આંતરિક શાંતિ, પરિવાર સુખ અને આર્થિક સંતુલનનું શુભ વર્ષ છે.",
      en: "VS 2083 brings inner peace, family blessings, and well-balanced financial progress.",
    },
  },
];
