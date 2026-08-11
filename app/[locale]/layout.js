import { notFound } from "next/navigation";
import { locales, getDictionary, company, siteUrl } from "@/lib/dictionaries";
import HtmlLang from "@/components/HtmlLang";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}`,
      // x-default vodi na srpski: firma prodaje u Srbiji, engleski je dodatak.
      languages: { sr: "/sr", en: "/en", "x-default": "/sr" },
    },
    openGraph: {
      type: "website",
      siteName: company.name,
      title: t.meta.title,
      description: t.meta.description,
      url: `/${locale}`,
      locale: locale === "sr" ? "sr_RS" : "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
  };
}

// LocalBusiness za lokalnu pretragu u Beogradu. Svaki podatak ovde je
// činjenica sa klijentovih sajtova — ništa se ne dopisuje. Radno vreme
// namerno nedostaje: nemamo ga od klijenta, a izmišljeno je gore od nikakvog.
function businessSchema(locale, t) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    description: t.meta.description,
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/icon.svg`,
    foundingDate: "1999",
    telephone: company.phones,
    email: company.emails[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      addressLocality: company.city,
      postalCode: company.postal.split(" ")[0],
      addressCountry: "RS",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.lat,
      longitude: company.lng,
    },
    areaServed: { "@type": "Country", name: "Serbia" },
    knowsAbout: t.meta.trade,
    sameAs: company.sites.map((s) => `https://${s}`),
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const t = getDictionary(locale);

  return (
    <>
      <HtmlLang lang={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema(locale, t)),
        }}
      />
      {children}
    </>
  );
}
