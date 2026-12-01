import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Official Janmabhoomi Panchang Brand Logo Component
 * Matches the Janmabhoomi & Janmabhoomi Pravasi masthead identity:
 * - Official Janmabhoomi Group Heritage Emblem (Open Book & Pen Nib)
 * - Bold Gujarati "જન્મભૂમિ પંચાંગ" logotype in official red (#B83232)
 * - Sub-masthead bar: "સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન • ખગોળસિદ્ધ"
 */
export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3 shrink-0 select-none ${className}`}
    >
      {/* Official Saurashtra Trust / Janmabhoomi Group Emblem */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logos/janmabhoomi-emblem.png"
        alt="જન્મભૂમિ પંચાંગ - સૌરાષ્ટ્ર ટ્રસ્ટ"
        className={`w-auto object-contain shrink-0 ${
          compact ? "h-8 sm:h-9" : "h-10 sm:h-12"
        }`}
      />
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-gujarati font-black tracking-tight text-[#B83232] whitespace-nowrap ${
              compact
                ? "text-base sm:text-xl"
                : "text-lg sm:text-2xl md:text-[28px]"
            }`}
          >
            જન્મભૂમિ પંચાંગ
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span
            className={`font-gujarati font-bold text-[#016BB7] ${
              compact ? "text-[9px] sm:text-[10px]" : "text-[10px] sm:text-[11px]"
            }`}
          >
            સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન
          </span>
          {!compact && (
            <span className="hidden sm:inline-block text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
              વિ. સં. ૨૦૮૩
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
