"use client";

import React from "react";
import { Clock } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { BrandLogo } from "@/components/shared/BrandLogo";

export const GOOGLE_PLAY_APP_URL =
  "https://play.google.com/store/apps/details?id=com.janmabhoominewspapers.app";

function OfficialGooglePlayLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M48 59.49v393a14.17 14.17 0 0 0 6.23 11.77L264.68 256 54.23 47.74A14.17 14.17 0 0 0 48 59.49z" />
      <path fill="#34A853" d="M337.9 182.8L76.33 33.42a16.06 16.06 0 0 0-22.1 14.32L264.68 256z" />
      <path fill="#FBBC04" d="M454.9 249.68l-117-66.88L264.68 256l73.22 73.2 117-66.88a14.31 14.31 0 0 0 0-12.64z" />
      <path fill="#EA4335" d="M54.23 464.26a16.06 16.06 0 0 0 22.1 14.32L337.9 329.2 264.68 256z" />
    </svg>
  );
}

function AppleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
    </svg>
  );
}

export function PreFooterAppStrip({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";

  return (
    <div className="bg-[#EAF3FB] border-t-2 border-b border-[#016BB7]/25 text-[#0F172A]">
      <div className="container-wide py-4 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="bg-white rounded-md px-2.5 py-1.5 border border-[#016BB7]/20 shadow-2xs shrink-0">
            <BrandLogo compact />
          </div>
          <p className={`text-xs sm:text-sm font-bold text-[#0B2239] ${isGu ? "font-gujarati" : ""}`}>
            {isGu
              ? "દૈનિક પંચાંગ, શુભ ચોઘડિયા અને જન્મભૂમિ ઈ-પેપર માટે સત્તાવાર જન્મભૂમિ મોબાઇલ એપ ડાઉનલોડ કરો."
              : "Download the official Janmabhoomi Mobile App for Daily Panchang, Choghadiya & E-Paper."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={GOOGLE_PLAY_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#0F172A] hover:bg-[#016BB7] text-white px-3.5 py-2 transition-all shadow-sm"
          >
            <OfficialGooglePlayLogo className="h-5 w-5 shrink-0" />
            <div className="text-left leading-tight">
              <div className="text-[9px] font-semibold uppercase tracking-wider text-white/85">
                {isGu ? "મેળવો" : "GET IT ON"}
              </div>
              <div className="text-xs sm:text-sm font-extrabold">Google Play</div>
            </div>
          </a>

          <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 text-slate-500 px-3.5 py-2 border border-dashed border-slate-300 select-none">
            <AppleIcon className="h-5 w-5 shrink-0 opacity-65" />
            <div className="text-left leading-tight">
              <div className="flex items-center gap-1 text-[9px] font-bold uppercase text-amber-700">
                <Clock className="h-2.5 w-2.5" />
                <span>{isGu ? "ટૂંક સમયમાં" : "Coming Soon"}</span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-600">App Store</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
