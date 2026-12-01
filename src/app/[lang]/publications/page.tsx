import type { Metadata } from "next";
import { ExternalLink, BookOpen } from "lucide-react";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { PUBLICATIONS_LIST } from "@/lib/data/publications";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટના પ્રકાશનો" : "Saurashtra Trust Publications",
  };
}

export default async function PublicationsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="container-wide py-8 space-y-6">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
          {isGu ? "જન્મભૂમિ ગ્રુપ નેટવર્ક" : "Janmabhoomi Group Network"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-1 font-gujarati">
          {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટના તમામ ૮ પ્રકાશનો" : "All 8 Saurashtra Trust Publications"}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {PUBLICATIONS_LIST.map((pub) => {
          const isExternal = pub.websiteUrl.startsWith("http");
          return (
            <div
              key={pub.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <BookOpen className="h-5 w-5 text-[#016BB7]" />
                  <span className="rounded-full bg-[#F0F6FA] px-2.5 py-0.5 text-[10px] font-bold text-[#016BB7]">
                    {isGu ? `સ્થા. ${pub.establishedYear}` : `Est. ${pub.establishedYear}`}
                  </span>
                </div>
                <h2 className="text-base font-extrabold text-[#1F2937]">{pub.name[locale]}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{pub.tagline[locale]}</p>
                <p className="text-[11px] font-semibold text-slate-500">
                  {pub.frequency[locale]} • {pub.region[locale]}
                </p>
              </div>
              {isExternal ? (
                <a
                  href={pub.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-[#F0F6FA] hover:bg-[#016BB7] text-[#016BB7] hover:text-white py-2 text-xs font-bold transition-colors"
                >
                  <span>{isGu ? "વેબસાઇટ જુઓ" : "Visit Website"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center justify-center rounded-lg bg-[#016BB7] text-white py-2 text-xs font-bold">
                  {isGu ? "વર્તમાન પોર્ટલ" : "Current Portal"}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
