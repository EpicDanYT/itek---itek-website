import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import { site } from "@/content/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { dict, htmlLang, type Lang } from "@/content/i18n";

const bolden = localFont({ src: "../public/fonts/Bolden.otf", variable: "--font-bolden", display: "swap" });

export function siteMetadata(lang: Lang): Metadata {
  const t = dict[lang].meta;
  return {
    title: { default: `${site.name}, ${t.title}`, template: `%s | ${site.name}` },
    description: t.description,
    icons: { icon: "/brand/favicon.png" },
    openGraph: { title: site.name, description: t.description, type: "website", locale: htmlLang[lang] },
  };
}

// "8:00 am" -> "08:00", "10:00 pm" -> "22:00"
function to24(t: string) {
  const [time, ap] = t.split(" ");
  let [h, m] = time.split(":").map(Number);
  if (ap === "pm" && h !== 12) h += 12;
  if (ap === "am" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  legalName: site.legalName,
  servesCuisine: ["Malaysian", "Chinese", "Halal"],
  telephone: site.phoneE164,
  priceRange: "RM",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.unit}, ${site.address.street}`,
    addressLocality: "Kuala Lumpur",
    postalCode: "59200",
    addressRegion: site.address.region,
    addressCountry: "MY",
  },
  openingHoursSpecification: site.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.day,
    opens: to24(h.open),
    closes: to24(h.close),
  })),
  sameAs: [site.social.instagram, site.social.facebook, site.social.tiktok],
};

export default function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[lang]} className={bolden.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-yolk focus:px-4 focus:py-2">{dict[lang].skip}</a>
        <Nav lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
