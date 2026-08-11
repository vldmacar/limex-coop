"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoMark, Wordmark } from "./Logo";

export default function SiteHeader({ t, locale }) {
  const [scrolled, setScrolled] = useState(false);
  const other = locale === "sr" ? "en" : "sr";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#jarboli", label: t.nav.poles },
    { href: "#zastave", label: t.nav.flags },
    { href: "#montaza", label: t.nav.install },
    { href: "#kontakt", label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? "border-line bg-bg/90 backdrop-blur-md"
          : "border-transparent bg-bg"
      }`}
    >
      <div className="shell flex h-[68px] items-center justify-between gap-4">
        <a href="#pocetna" className="flex items-center gap-2.5 text-ink">
          <LogoMark size={26} />
          <Wordmark />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.92rem] font-medium text-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={`/${other}`}
            className="rounded-[var(--radius)] border border-line px-2.5 py-1.5 text-[0.75rem] font-semibold tracking-[0.08em] text-muted transition-colors hover:border-brand hover:text-brand"
            aria-label={t.switchTo}
          >
            {t.switchToShort}
          </Link>
          <a href="#kontakt" className="btn btn-primary hidden !py-2.5 !text-[0.86rem] sm:inline-flex">
            {t.hero.primary}
          </a>
        </div>
      </div>
    </header>
  );
}
