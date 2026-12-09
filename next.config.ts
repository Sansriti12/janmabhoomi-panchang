import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    // 301 Permanent Redirects from legacy panchang.janmabhoominewspapers.com routes
    // Preserves Google SEO rankings & existing user bookmarks
    return [
      { source: "/about.php", destination: "/gu/about", permanent: true },
      { source: "/kundli.php", destination: "/gu/kundli", permanent: true },
      { source: "/kundli", destination: "/gu/kundli", permanent: true },
      { source: "/melapak", destination: "/gu/melapak", permanent: true },
      { source: "/melapak/lagna", destination: "/gu/melapak", permanent: true },
      { source: "/mahurat", destination: "/gu/muhurat", permanent: true },
      { source: "/mahurat/lagna", destination: "/gu/muhurat", permanent: true },
      { source: "/mahurat/upnayan", destination: "/gu/muhurat", permanent: true },
      { source: "/mahurat/kumbh", destination: "/gu/muhurat", permanent: true },
      { source: "/tithi", destination: "/gu/tithi-rashi", permanent: true },
      { source: "/tithi/samvat_tarikh", destination: "/gu/tithi-rashi", permanent: true },
      { source: "/tithi/tarikh_samvat", destination: "/gu/tithi-rashi", permanent: true },
      { source: "/tithi/rashi", destination: "/gu/tithi-rashi", permanent: true },
    ];
  },
};

export default nextConfig;
