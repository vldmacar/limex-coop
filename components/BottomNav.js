"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { company } from "@/lib/dictionaries";

function IconHome(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" strokeLinejoin="round" />
    </svg>
  );
}

function IconGrid(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconPin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function IconMore(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <circle cx="5.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

const SECTIONS = ["pocetna", "jarboli", "lokacija"];

export default function BottomNav({ t, locale }) {
  const [active, setActive] = useState("pocetna");
  const [sheet, setSheet] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const other = locale === "sr" ? "en" : "sr";

  // Tastatura na telefonu smanji vizuelni viewport, a `fixed bottom-0` se
  // tada zakači za novo dno — traka odskoči nasred ekrana, iznad tastature.
  // U DevTools-u se ne vidi jer tamo tastature nema. Dok je otvorena,
  // traku sklanjamo: preko tastature ionako nema šta da radi.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    // Visina bez tastature. Pamti se najveća viđena, jer neki pregledači
    // uz tastaturu smanje i window.innerHeight, pa se ne može porediti s njim.
    let full = Math.max(window.innerHeight, vv.height);

    // Prag je iznad razlike koju pravi URL traka pregledača (~60-100 px),
    // a ispod svake tastature (250 px i naviše).
    const check = () => {
      full = Math.max(full, vv.height);
      setKeyboard(full - vv.height > 140);
    };

    const reset = () => {
      full = vv.height;
      setKeyboard(false);
    };

    check();
    vv.addEventListener("resize", check);
    window.addEventListener("orientationchange", reset);
    return () => {
      vv.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", reset);
    };
  }, []);

  useEffect(() => {
    const targets = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheet]);

  const item = (id) =>
    `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[0.66rem] font-medium transition-colors ${
      active === id ? "text-brand" : "text-muted"
    }`;

  return (
    <>
      {/* More sheet */}
      {sheet ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label={t.nav.close}
            onClick={() => setSheet(false)}
            className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t border-line bg-bg pb-[calc(76px+env(safe-area-inset-bottom))] shadow-[var(--shadow-lift)]">
            <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-line" />
            <div className="px-5 py-5">
              <p className="eyebrow">{t.nav.more}</p>

              <nav className="mt-4 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line">
                <a
                  href="#zastave"
                  onClick={() => setSheet(false)}
                  className="bg-bg px-4 py-3.5 font-medium"
                >
                  {t.nav.flags}
                </a>
                <a
                  href="#montaza"
                  onClick={() => setSheet(false)}
                  className="bg-bg px-4 py-3.5 font-medium"
                >
                  {t.nav.install}
                </a>
                <a
                  href="#kontakt"
                  onClick={() => setSheet(false)}
                  className="bg-bg px-4 py-3.5 font-medium"
                >
                  {t.nav.contact}
                </a>
                <Link
                  href={`/${other}`}
                  onClick={() => setSheet(false)}
                  className="flex items-center justify-between bg-bg px-4 py-3.5 font-medium"
                >
                  <span>{t.switchTo}</span>
                  <span className="text-[0.75rem] font-semibold tracking-[0.1em] text-brand">
                    {t.switchToShort}
                  </span>
                </Link>
              </nav>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${company.phones[0].replace(/\s/g, "")}`}
                  className="btn btn-primary !py-3 !text-[0.85rem]"
                >
                  {company.phones[0]}
                </a>
                <a
                  href={`mailto:${company.emails[0]}`}
                  className="btn btn-ghost !py-3 !text-[0.85rem]"
                >
                  {t.contact.emailTitle}
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* The bar */}
      <nav
        aria-label={t.nav.menu}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 backdrop-blur-md md:hidden ${
          keyboard ? "hidden" : ""
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="relative flex items-stretch">
          <a href="#pocetna" className={item("pocetna")}>
            <IconHome className="h-[22px] w-[22px]" />
            {t.nav.home}
          </a>
          <a href="#jarboli" className={item("jarboli")}>
            <IconGrid className="h-[22px] w-[22px]" />
            {t.nav.offer}
          </a>

          {/* Centre logo, raised above the bar */}
          <div className="flex w-[76px] shrink-0 justify-center">
            <a
              href="#pocetna"
              aria-label={t.nav.top}
              className="absolute -top-6 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-bg shadow-[var(--shadow-lift)]"
            >
              <LogoMark size={26} />
            </a>
          </div>

          <a href="#lokacija" className={item("lokacija")}>
            <IconPin className="h-[22px] w-[22px]" />
            {t.nav.location}
          </a>
          <button
            type="button"
            onClick={() => setSheet((v) => !v)}
            className={item("more")}
            aria-expanded={sheet}
          >
            <IconMore className="h-[22px] w-[22px]" />
            {t.nav.more}
          </button>
        </div>
      </nav>
    </>
  );
}
