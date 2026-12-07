import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://panchang.janmabhoominewspapers.com";
  const routes = [
    "",
    "/daily-panchang",
    "/rashifal",
    "/calendar",
    "/kundli",
    "/melapak",
    "/muhurat",
    "/tithi-rashi",
    "/buy-panchang",
    "/my-orders",
    "/track-order",
    "/about",
    "/publications",
    "/terms",
    "/privacy-policy",
    "/refund-policy",
  ];
  const locales = ["gu", "en"];

  return locales.flatMap((lang) =>
    routes.map((route) => ({
      url: `${baseUrl}/${lang}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" || route === "/daily-panchang" ? "daily" : "monthly",
      priority: route === "" ? 1.0 : 0.8,
    }))
  );
}
