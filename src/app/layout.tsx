import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3002";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "જન્મભૂમિ પંચાંગ | ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ (સૌરાષ્ટ્ર ટ્રસ્ટ)",
    template: "%s | જન્મભૂમિ પંચાંગ",
  },
  description:
    "જન્મભૂમિ પંચાંગ — સૌરાષ્ટ્ર ટ્રસ્ટનું પ્રમાણભૂત ખગોળશાસ્ત્રીય પંચાંગ (સ્થાપના ૧૯૩૪). દૈનિક પંચાંગ, શુભ ચોઘડિયા, કુંડળી, લગ્ન મેળાપક, મુહૂર્ત અને વિક્રમ સંવત ૨૦૮૩ પંચાંગ.",
  icons: {
    icon: [
      { url: "/panchang-favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon.png?v=3", type: "image/png", sizes: "64x64" },
      { url: "/favicon.ico?v=3", sizes: "any" },
    ],
    shortcut: "/panchang-favicon.svg?v=3",
    apple: "/apple-touch-icon.png?v=3",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="gu" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Gujarati:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1F2937] antialiased overflow-x-hidden font-sans"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
