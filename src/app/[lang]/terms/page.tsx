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
    <div className="container-wide py-8 max-w-3xl space-y-5">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
          {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ • જન્મભૂમિ પંચાંગ" : "Saurashtra Trust • Janmabhoomi Panchang"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "ઉપયોગની શરતો" : "Terms of Use"}
        </h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૧. સેવાની વ્યાખ્યા અને ચોકસાઈ" : "1. Scope of Services & Input Accuracy"}
          </h2>
          <p>
            {isGu
              ? "જન્મભૂમિ પંચાંગ (સૌરાષ્ટ્ર ટ્રસ્ટ) દ્વારા પૂરી પાડવામાં આવતી તમામ જન્મ કુંડળી, લગ્ન મેળાપક, શુભ મુહૂર્ત અને તિથિ-રાશી સેવાઓ ગ્રાહકે ઓનલાઇન ફોર્મમાં આપેલી જન્મ તારીખ, સમય અને સ્થળની વિગતોના આધારે તૈયાર કરવામાં આવે છે. ઓર્ડર સબમિટ કરતા પહેલા AM/PM તથા વિદેશી જન્મ માટે S.T./D.S.T. વિગતો ચોકસાઈપૂર્વક ચકાસવાની જવાબદારી ગ્રાહકની રહેશે."
              : "All Janma Kundli, Lagna Melapak, Shubh Muhurat, and Tithi-Rashi reports provided by Janmabhoomi Panchang (Saurashtra Trust) are prepared strictly using the birth date, time, and location submitted by the customer. Customers are responsible for verifying AM/PM and Standard vs. Daylight Saving Time (D.S.T.) details before placing an order."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૨. જ્યોતિષ માર્ગદર્શનની પ્રકૃતિ" : "2. Nature of Astrological Guidance"}
          </h2>
          <p>
            {isGu
              ? "તમામ ખગોળસિદ્ધ નિરયન ગણતરીઓ અને ભાવફળ પરંપરાગત ભારતીય જ્યોતિષ શાસ્ત્ર પર આધારિત સાંસ્કૃતિક અને આધ્યાત્મિક માર્ગદર્શન છે. તેને તબીબી, કાયદાકીય કે નાણાકીય સલાહના વિકલ્પ તરીકે ગણવું નહીં."
              : "All Khagolsiddh Nirayan calculations and Bhavfal interpretations represent traditional Vedic Jyotish guidance and are not substitutes for professional medical, legal, or financial advice."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૩. ચુકવણી, GST અને ડિલિવરી સમયમર્યાદા" : "3. Payments, GST & Delivery Timelines"}
          </h2>
          <p>
            {isGu
              ? "દર્શાવેલ તમામ કિંમતોમાં લાગુ પડતો ૧૮% GST સામેલ છે. ચુકવણી Razorpay સુરક્ષિત પેમેન્ટ ગેટવે મારફતે સ્વીકારવામાં આવે છે. ડિજિટલ PDF રિપોર્ટ સામાન્ય રીતે ૨ થી ૫ કામકાજના દિવસોમાં તમારા ઈમેઈલ તથા 'મારા ઓર્ડર (PDF વૉલ્ટ)' પર ઉપલબ્ધ થાય છે. પ્રિન્ટ બુકલેટ અને વિ. સં. ૨૦૮૩ પંચાંગ India Post અથવા કુરિયર દ્વારા મોકલવામાં આવે છે."
              : "All displayed fees are inclusive of applicable 18% GST and processed via Razorpay. Digital PDF reports are typically delivered within 2–5 business days via email and the Customer PDF Vault. Printed booklets and VS 2083 Panchang editions are dispatched via India Post or courier."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૪. બૌદ્ધિક સંપદા અને ન્યાયક્ષેત્ર" : "4. Intellectual Property & Jurisdiction"}
          </h2>
          <p>
            {isGu
              ? "આ વેબસાઇટ પરનું તમામ પંચાંગ ગણિત, રાશિફળ, કેલેન્ડર અને રિપોર્ટ ફોર્મેટ સૌરાષ્ટ્ર ટ્રસ્ટની બૌદ્ધિક સંપદા છે. કોઈપણ વિવાદ મુંબઈ (મહારાષ્ટ્ર) ના ન્યાયાલયોના ન્યાયક્ષેત્ર હેઠળ રહેશે."
              : "All Panchang ephemeris data, Rashifal texts, calendar compilations, and report formats are the intellectual property of Saurashtra Trust. All disputes are subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra."}
          </p>
        </section>
      </div>
    </div>
  );
}
