import { headers } from "next/headers";
import { buildWebSiteNameJsonLd, buildLandingJsonLd } from "@/lib/seo";
import LandingSeoContent from "@/components/landing/LandingSeoContent";
import { LandingPageClient } from "@/components/landing/LandingPageClient";

/* ─── Page ──────────────────────────────────────────────── */
export default async function RootPage() {
  const headersList = await headers();
  const countryHeader = headersList.get("x-vercel-ip-country") || headersList.get("cf-ipcountry") || "IN";
  const isIndia = countryHeader.toUpperCase() === "IN";
  const freePrice = isIndia ? "₹0" : "$0";
  const proPrice = isIndia ? "₹399" : "$5";

  return (
    <>
      {/* Structured data for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebSiteNameJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLandingJsonLd()) }}
      />

      {/* Crawlable fallback content for search engines */}
      <LandingSeoContent />

      <LandingPageClient freePrice={freePrice} proPrice={proPrice} />
    </>
  );
}
