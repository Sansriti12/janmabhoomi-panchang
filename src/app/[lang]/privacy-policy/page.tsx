import type { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "gu" ? "ગોપનીયતા નીતિ" : "Privacy Policy" };
}

export default async function PrivacyPolicyPage({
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
          {isGu ? "ગોપનીયતા નીતિ" : "Privacy Policy"}
        </h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૧. અમે કઈ માહિતી એકત્રિત કરીએ છીએ" : "1. Information We Collect"}
          </h2>
          <p>
            {isGu
              ? "સૌરાષ્ટ્ર ટ્રસ્ટ તમારી વ્યક્તિગત અને જન્મ સંબંધિત માહિતીની ગોપનીયતાનું સંપૂર્ણ સન્માન કરે છે. જ્યારે તમે કુંડળી, મેળાપક, મુહૂર્ત કે પ્રિન્ટ પંચાંગનો ઓર્ડર આપો છો, ત્યારે અમે માત્ર જરૂરી વિગતો (નામ, જન્મ તારીખ-સમય-સ્થળ, ઈમેઈલ, ફોન નંબર અને ડિલિવરી સરનામું) એકત્રિત કરીએ છીએ."
              : "Saurashtra Trust respects the strict confidentiality of your personal and birth information. When you order a Kundli, Melapak, Muhurat, or Print Panchang, we collect only the details necessary to prepare and deliver your order (name, birth date/time/place, email, phone number, and postal address if requested)."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૨. ચુકવણી સુરક્ષા (Razorpay)" : "2. Payment Data Security"}
          </h2>
          <p>
            {isGu
              ? "તમામ ઓનલાઇન ચુકવણીઓ PCI-DSS પ્રમાણિત Razorpay પેમેન્ટ ગેટવે દ્વારા પ્રક્રિયા કરવામાં આવે છે. જન્મભૂમિ પંચાંગ તમારા ક્રેડિટ/ડેબિટ કાર્ડ નંબર, CVV કે UPI PIN ક્યારેય પોતાના સર્વર પર સંગ્રહિત કરતું નથી."
              : "All online payments are processed securely via PCI-DSS compliant Razorpay gateways. Janmabhoomi Panchang never stores your credit/debit card numbers, CVV, or UPI PIN on its servers."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૩. ડેટા ગોપનીયતા અને OTP સુરક્ષા" : "3. Confidentiality & Customer Vault Access"}
          </h2>
          <p>
            {isGu
              ? "અમે તમારી વ્યક્તિગત કે પારિવારિક જ્યોતિષ માહિતી કોઈપણ તૃતીય પક્ષને વેચતા કે વહેંચતા નથી. તમારા PDF રિપોર્ટ્સ ઈમેઈલ-OTP ચકાસણી દ્વારા સુરક્ષિત ગ્રાહક વૉલ્ટમાં ઉપલબ્ધ રહે છે."
              : "We never sell, rent, or trade your personal or family astrology data with third parties. Your completed PDF reports are protected behind email-OTP verification in the Customer PDF Vault."}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1F2937]">
            {isGu ? "૪. ફરિયાદ નિવારણ અધિકારી (Grievance Officer)" : "4. Grievance Officer & Contact"}
          </h2>
          <p>
            {isGu
              ? "ડેટા ગોપનીયતા કે માહિતી દૂર કરવાની વિનંતી માટે સંપર્ક: પંચાંગ વિભાગ, સૌરાષ્ટ્ર ટ્રસ્ટ, જન્મભૂમિ ભવન, જન્મભૂમિ માર્ગ, ફોર્ટ, મુંબઈ - ૪૦૦ ૦૦૧ • ઈમેઈલ: panchang@janmabhoominewspapers.com • ફોન: +91 22 2287 0831."
              : "For privacy inquiries or data deletion requests, contact: Panchang Department, Saurashtra Trust, Janmabhoomi Bhavan, Janmabhoomi Marg, Fort, Mumbai - 400 001 • Email: panchang@janmabhoominewspapers.com • Phone: +91 22 2287 0831."}
          </p>
        </section>
      </div>
    </div>
  );
}
