import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "gu" ? "રિફંડ અને રદ કરવાની નીતિ" : "Refund & Cancellation Policy" };
}

export default async function RefundPolicyPage({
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
          {isGu ? "રિફંડ અને રદ કરવાની નીતિ" : "Refund & Cancellation Policy"}
        </h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૧. વ્યક્તિગત જ્યોતિષ રિપોર્ટ્સ (કુંડળી, મેળાપક, મુહૂર્ત)" : "1. Custom Jyotish Reports (Kundli, Melapak, Muhurat)"}
          </h2>
          <p>
            {isGu
              ? "કુંડળી, લગ્ન મેળાપક, શુભ મુહૂર્ત અને તિથિ રિપોર્ટ અમારા જ્યોતિષ વિદ્વાનો દ્વારા વ્યક્તિગત રીતે તૈયાર કરવામાં આવતી સેવાઓ હોવાથી એકવાર જ્યોતિષ ગણતરી (Calculating) શરૂ થઈ ગયા પછી ઓર્ડર રદ કે રિફંડ થઈ શકશે નહીં. ઓર્ડર આપ્યાના ૨ કલાકની અંદર વિગતમાં સુધારો કરવા માટે તમે અમને ઈમેઈલ કરી શકો છો."
              : "Because Kundli, Lagna Melapak, Shubh Muhurat, and Tithi reports are custom-prepared by our Jyotish scholars, cancellations or refunds are not possible once calculation has commenced. Corrections to submitted birth details may be requested by email within 2 hours of placing the order."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૨. વાર્ષિક પ્રિન્ટ પંચાંગ (વિ. સં. ૨૦૮૩)" : "2. Annual Print Panchang (Vikram Samvat 2083)"}
          </h2>
          <p>
            {isGu
              ? "જો પ્રિન્ટ પંચાંગ પુસ્તિકા ક્ષતિગ્રસ્ત (damaged) સ્થિતિમાં મળે અથવા ખોટી આવૃત્તિ મોકલાઈ હોય, તો ડિલિવરીના ૭ દિવસની અંદર ફોટા સાથે panchang@janmabhoominewspapers.com પર જાણ કરવાથી વિનામૂલ્યે નવી પ્રત મોકલી આપવામાં આવશે."
              : "If your printed VS 2083 Panchang arrives damaged or incorrect, notify panchang@janmabhoominewspapers.com with photos within 7 days of delivery for a free replacement."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૩. ડુપ્લિકેટ પેમેન્ટ અને રિફંડ સમયમર્યાદા" : "3. Duplicate Payments & Refund Processing"}
          </h2>
          <p>
            {isGu
              ? "જો ટેકનિકલ ખામીના કારણે એક જ ઓર્ડર માટે બે વાર રકમ કપાઈ હોય અથવા રકમ કપાયા બાદ ઓર્ડર જનરેટ ન થયો હોય, તો ૭ કામકાજના દિવસોમાં ઓર્ડર ID અને પેમેન્ટ રેફરન્સ સાથે સંપર્ક કરવો. મંજૂર થયેલ રિફંડ ૫ થી ૭ કામકાજના દિવસોમાં તમારા મૂળ બેંક/કાર્ડ/UPI ખાતામાં જમા કરવામાં આવશે."
              : "In the event of a duplicate payment or failed order where funds were debited, contact panchang@janmabhoominewspapers.com within 7 working days with your payment reference. Approved refunds are credited back to the original payment method within 5–7 business days."}
          </p>
        </section>
      </div>
    </div>
  );
}
