import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "gu" ? "ઉપયોગની શરતો" : "Terms of Use" };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="container-wide py-8 max-w-3xl space-y-4">
      <h1 className="text-2xl font-black text-[#1F2937]">
        {isGu ? "ઉપયોગની શરતો (Terms of Use)" : "Terms of Use"}
      </h1>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
        <p>
          {isGu
            ? "જન્મભૂમિ પંચાંગ (સૌરાષ્ટ્ર ટ્રસ્ટ) દ્વારા પૂરી પાડવામાં આવતી તમામ કુંડળી, મેળાપક, મુહૂર્ત અને તિથિ સેવાઓ ગ્રાહકે આપેલી જન્મ તારીખ, સમય અને સ્થળની વિગતોના આધારે તૈયાર કરવામાં આવે છે."
            : "All Kundli, Melapak, Muhurat, and Tithi reports provided by Janmabhoomi Panchang (Saurashtra Trust) are prepared strictly based on the birth date, time, and place submitted by the customer."}
        </p>
        <p>
          {isGu
            ? "કૃપા કરીને ઓર્ડર સબમિટ કરતા પહેલા તમામ વિગતો (ખાસ કરીને S.T. / D.S.T. અને AM / PM) ચોકસાઈપૂર્વક ચકાસી લેવી. જ્યોતિષીય ફળકથન પરંપરાગત ભારતીય જ્યોતિષ શાસ્ત્ર પર આધારિત માર્ગદર્શન છે."
            : "Please verify all submitted birth details (especially AM/PM and Standard vs. Daylight Saving Time) before confirming your order. Astrological interpretations represent traditional Vedic Jyotish guidance."}
        </p>
      </div>
    </div>
  );
}
