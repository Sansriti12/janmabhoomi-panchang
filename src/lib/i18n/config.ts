export type Locale = "gu" | "en";

export interface LocalizedText {
  gu: string;
  en: string;
}

export function isValidLocale(val: string): val is Locale {
  return val === "gu" || val === "en";
}

export function t(text: LocalizedText, lang: Locale): string {
  return lang === "gu" ? text.gu : text.en;
}
