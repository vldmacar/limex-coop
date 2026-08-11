import "./globals.css";
import { getDictionary, siteUrl } from "@/lib/dictionaries";

// Koren ne zna jezik — pada na srpski, kao i sam sajt.
const t = getDictionary("sr");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: t.meta.title,
  description: t.meta.description,
};

export const viewport = {
  themeColor: "#006AA7",
  width: "device-width",
  initialScale: 1,
};

// Applies the saved design choice before the first paint so the page never
// flashes the wrong theme.
const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem('cps-theme');
    var allowed = ['limex', 'clean', 'modern'];
    var theme = allowed.indexOf(saved) > -1 ? saved : 'limex';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'limex');
  }
})();
`;

const fontHref =
  "https://fonts.googleapis.com/css2?" +
  "family=Archivo:wght@500;600;800&" +
  "family=IBM+Plex+Sans:wght@400;500;600&" +
  "family=Inter:wght@400;500;600&" +
  "family=Inter+Tight:wght@500;600;700&" +
  "family=Sora:wght@500;600;700&display=swap";

export default function RootLayout({ children }) {
  return (
    <html lang="sr" data-theme="limex" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontHref} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
