import { LocalizedText } from "@/lib/i18n/config";

export interface Publication {
  id: string;
  name: LocalizedText;
  slug: string;
  tagline: LocalizedText;
  websiteUrl: string;
  frequency: LocalizedText;
  establishedYear: string;
  region: LocalizedText;
}

export const ACTIVE_PUBLICATION_ID = "pub-panchang";

export const PUBLICATIONS_LIST: Publication[] = [
  {
    id: "pub-panchang",
    name: { en: "Janmabhoomi Panchang", gu: "જન્મભૂમિ પંચાંગ" },
    slug: "panchang",
    tagline: {
      en: "Authentic Khagolsiddh Sukshma Nirayan Bharatiya Almanac & Jyotish",
      gu: "પ્રમાણભૂત ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ અને જ્યોતિષ",
    },
    websiteUrl: "/",
    frequency: { en: "Annual Almanac & Daily Panchang", gu: "વાર્ષિક પંચાંગ અને દૈનિક ગ્રહમાન" },
    establishedYear: "1934",
    region: { en: "Pan-India & Global Diaspora", gu: "સમગ્ર ભારત અને દેશ-વિદેશ" },
  },
  {
    id: "pub-janmabhoomi",
    name: { en: "Janmabhoomi", gu: "જન્મભૂમિ" },
    slug: "janmabhoomi",
    tagline: {
      en: "News • Trust • Impartiality",
      gu: "સમાચાર • વિશ્વાસ • નિષ્પક્ષતા",
    },
    websiteUrl: "https://www.janmabhoominewspapers.com",
    frequency: { en: "Daily Broadsheet (Evening)", gu: "દૈનિક સાંધ્ય સમાચારપત્ર" },
    establishedYear: "1934",
    region: { en: "Mumbai & Maharashtra", gu: "મુંબઈ અને મહારાષ્ટ્ર" },
  },
  {
    id: "pub-pravasi",
    name: { en: "Janmabhoomi Pravasi", gu: "જન્મભૂમિ પ્રવાસી" },
    slug: "janmabhoomi-pravasi",
    tagline: {
      en: "The Sunday Weekly Literary & Family Broadsheet",
      gu: "સાપ્તાહિક રવિવારીય પૂર્તિ અને પારિવારિક સમાચારપત્ર",
    },
    websiteUrl: "https://pravasi.janmabhoominewspapers.com",
    frequency: { en: "Sunday Weekly", gu: "રવિવારીય સાપ્તાહિક" },
    establishedYear: "1939",
    region: { en: "Mumbai & Global Diaspora", gu: "મુંબઈ અને વૈશ્વિક ગુજરાતી સમાજ" },
  },
  {
    id: "pub-kutchmitra",
    name: { en: "Kutchmitra", gu: "કચ્છમિત્ર" },
    slug: "kutchmitra",
    tagline: {
      en: "The Authentic Voice of Kutch",
      gu: "કચ્છનું વિશ્વાસપાત્ર દૈનિક",
    },
    websiteUrl: "https://www.kutchmitradaily.com",
    frequency: { en: "Daily Morning", gu: "દૈનિક પ્રભાત" },
    establishedYear: "1947",
    region: { en: "Bhuj, Kutch & Saurashtra", gu: "ભુજ, કચ્છ અને સૌરાષ્ટ્ર" },
  },
  {
    id: "pub-phulchhab",
    name: { en: "Phulchhab", gu: "ફૂલછાબ" },
    slug: "phulchhab",
    tagline: {
      en: "Saurashtra's Leading Daily Since 1921",
      gu: "સૌરાષ્ટ્રનું અગ્રણી દૈનિક",
    },
    websiteUrl: "https://www.phulchhab.com",
    frequency: { en: "Daily Morning", gu: "દૈનિક પ્રભાત" },
    establishedYear: "1921",
    region: { en: "Rajkot & Entire Saurashtra", gu: "રાજકોટ અને સમગ્ર સૌરાષ્ટ્ર" },
  },
  {
    id: "pub-vyapar-gu",
    name: { en: "Vyapar (Gujarati)", gu: "વ્યાપાર (ગુજરાતી)" },
    slug: "vyapar-gujarati",
    tagline: {
      en: "India's Premier Financial Bi-Weekly",
      gu: "ભારતનું પ્રથમ આર્થિક દ્વિ-સાપ્તાહિક",
    },
    websiteUrl: "https://vyapar.janmabhoominewspapers.com",
    frequency: { en: "Bi-Weekly (Wed & Sat)", gu: "દ્વિ-સાપ્તાહિક (બુધ અને શનિ)" },
    establishedYear: "1949",
    region: { en: "Pan-India Commercial Centers", gu: "સમગ્ર ભારત વેપારી કેન્દ્રો" },
  },
  {
    id: "pub-vyapar-hi",
    name: { en: "Vyapar (Hindi)", gu: "વ્યાપાર (હિન્દી)" },
    slug: "vyapar-hindi",
    tagline: {
      en: "National Financial & Commodity Intelligence",
      gu: "રાષ્ટ્રીય આર્થિક અને કોમોડિટી સમાચાર",
    },
    websiteUrl: "https://vyaparhindi.com",
    frequency: { en: "Weekly Financial", gu: "સાપ્તાહિક આર્થિક" },
    establishedYear: "1987",
    region: { en: "National Commercial Hubs", gu: "રાષ્ટ્રીય વાણિજ્યિક કેન્દ્રો" },
  },
  {
    id: "pub-kavita",
    name: { en: "Kavita", gu: "કવિતા" },
    slug: "kavita",
    tagline: {
      en: "Quarterly Gujarati Literary & Poetry Journal",
      gu: "ત્રિમાસિક ગુજરાતી કાવ્ય અને સાહિત્ય સામાયિક",
    },
    websiteUrl: "https://www.janmabhoominewspapers.com/about",
    frequency: { en: "Quarterly Magazine", gu: "ત્રિમાસિક સામાયિક" },
    establishedYear: "1968",
    region: { en: "Pan-India & Global Literary Circles", gu: "સમગ્ર ભારત અને સાહિત્ય રસિકો" },
  },
];

export function getSisterPublications(): Publication[] {
  return PUBLICATIONS_LIST.filter((p) => p.id !== ACTIVE_PUBLICATION_ID);
}
