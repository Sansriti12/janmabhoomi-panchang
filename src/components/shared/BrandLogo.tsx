import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Official Janmabhoomi Panchang Brand Logo Component
 * Uses the exact official vector "જન્મભૂમિ પંચાંગ" logotype extracted from
 * Janmabhoomi Group's All Logos master vector file (`all_logos.svg`),
 * paired with the official Saurashtra Trust / Janmabhoomi Group emblem.
 */
export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 sm:gap-2.5 shrink-0 select-none ${className}`}
    >
      {/* Official Janmabhoomi Group Heritage Emblem */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logos/janmabhoomi-emblem.png"
        alt="સૌરાષ્ટ્ર ટ્રસ્ટ"
        className={`w-auto object-contain shrink-0 ${
          compact ? "h-8 sm:h-9" : "h-10 sm:h-12"
        }`}
      />
      <div className="flex flex-col justify-center leading-none">
        {/* Official Vector Logotype extracted from All Logos */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/logos/janmabhoomi-panchang-logo.svg"
          alt="જન્મભૂમિ પંચાંગ - Janmabhoomi Panchang | સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન"
          className={`w-auto object-contain ${
            compact
              ? "h-7 sm:h-8 max-w-[165px] sm:max-w-[190px]"
              : "h-8 sm:h-11 md:h-12 max-w-[195px] sm:max-w-[260px]"
          }`}
        />
        {!compact && (
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="font-gujarati font-bold text-[#016BB7] text-[9px] sm:text-[10px]">
              સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન
            </span>
            <span className="hidden sm:inline-block text-[9px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
              વિ. સં. ૨૦૮૩
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
