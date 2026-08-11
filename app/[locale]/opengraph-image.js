import { ImageResponse } from "next/og";
import { locales, getDictionary, company } from "@/lib/dictionaries";
import { themes, defaultTheme } from "@/lib/themes";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// Alt ide preko generateImageMetadata jer jedino ono vidi jezik — `export
// const alt` je konstanta, pa bi engleska stranica dobila srpski opis.
export async function generateImageMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  return [{ id: locale, alt: t.meta.ogAlt, size, contentType }];
}

export default async function Image({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);

  // Slika za deljenje se crta izvan pregledača, gde CSS varijable ne postoje
  // i tema se ne može menjati. Zato uzima boje podrazumevanog dizajna iz
  // themes.js — jedino mesto gde te vrednosti već stoje kao obične vrednosti.
  const [paper, brand, brass] = themes.find((x) => x.id === defaultTheme).swatches;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: brand,
          color: paper,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 10, height: 56, background: brass }} />
          <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: 2 }}>
            {company.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 82, fontWeight: 800, lineHeight: 1.05 }}>
            {t.meta.trade}
          </div>
          <div style={{ fontSize: 34, opacity: 0.85, lineHeight: 1.3 }}>
            {t.hero.eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, opacity: 0.8 }}>
          {`${company.street}, ${company.postal} · ${company.phones[0]}`}
        </div>
      </div>
    ),
    size
  );
}
