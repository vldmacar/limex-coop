import { locales, siteUrl } from "@/lib/dictionaries";

// Sajt je jednostran, pa mapa ima tačno onoliko unosa koliko ima jezika.
// Kad se doda stranica, doda se i ovde — Next je ne otkriva sam.
export default function sitemap() {
  const updated = new Date();

  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: updated,
    changeFrequency: "monthly",
    // Srpski je glavni: firma prodaje u Srbiji.
    priority: locale === "sr" ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}`])),
    },
  }));
}
