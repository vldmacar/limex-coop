"use client";

// TEMPORARY — this whole file goes away once the design is signed off.
// Removal: delete this file, delete its import and <ClientPreviewSwitcher />
// line in app/[locale]/page.js, and move the winning theme's tokens into the
// :root block of app/globals.css.
//
// It sits bottom-LEFT on purpose: the visitor-facing assistant owns the
// bottom-right corner.

import { useEffect, useState } from "react";
import { themes, defaultTheme, themeIds, STORAGE_KEY } from "@/lib/themes";

export default function ClientPreviewSwitcher({ t }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(defaultTheme);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && themeIds.includes(saved)) setCurrent(saved);
    } catch (e) {
      /* storage unavailable — stay on the default */
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  function choose(id) {
    setCurrent(id);
    document.documentElement.setAttribute("data-theme", id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch (e) {
      /* nothing to do — the theme still applies for this visit */
    }
  }

  function confirm() {
    const payload = JSON.stringify({ theme: current }, null, 2);
    try {
      navigator.clipboard.writeText(payload);
    } catch (e) {
      /* clipboard blocked — the message below still tells them what to say */
    }
    setToast(t.preview.confirmed);
  }

  return (
    <>
      {toast ? (
        <div className="fixed bottom-[150px] left-4 z-[60] max-w-[260px] rounded-[var(--radius)] border border-line bg-ink px-4 py-3 text-[0.82rem] leading-snug text-bg shadow-[var(--shadow-lift)] md:bottom-[92px] md:left-6">
          {t.preview.confirmed}
        </div>
      ) : null}

      <div
        className={`fixed z-50 transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        } inset-x-3 bottom-[150px] md:inset-x-auto md:bottom-[92px] md:left-6 md:w-[300px]`}
        aria-hidden={!open}
      >
        <div className="card overflow-hidden shadow-[var(--shadow-lift)]">
          <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3.5">
            <div>
              <p className="font-display text-[0.98rem]" style={{ fontWeight: 600 }}>
                {t.preview.title}
              </p>
              <p className="mt-0.5 text-[0.76rem] leading-snug text-muted">
                {t.preview.lead}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.nav.close}
              className="-mr-1 -mt-1 p-1.5 text-muted transition-colors hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="space-y-2 p-3">
            {themes.map((theme) => {
              const meta = t.preview.themes[theme.id];
              const isActive = current === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => choose(theme.id)}
                  className={`flex w-full items-center gap-3 rounded-[var(--radius)] border-2 px-3 py-2.5 text-left transition-colors ${
                    isActive
                      ? "border-brand bg-brand/5"
                      : "border-line hover:border-muted"
                  }`}
                >
                  <span className="flex shrink-0 overflow-hidden rounded-[var(--radius)] border border-line">
                    {theme.swatches.map((c) => (
                      <span
                        key={c}
                        className="block h-8 w-4"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.9rem]" style={{ fontWeight: 600 }}>
                      {meta.name}
                    </span>
                    <span className="block text-[0.76rem] leading-snug text-muted">
                      {meta.desc}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-line px-3 pb-3 pt-3">
            <button type="button" onClick={confirm} className="btn btn-primary w-full !py-2.5 !text-[0.85rem]">
              {t.preview.confirm}
            </button>
            <p className="mt-2.5 text-center text-[0.7rem] italic leading-snug text-muted">
              {t.preview.note}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t.preview.fabLabel}
        aria-expanded={open}
        className="fixed bottom-[86px] left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-[var(--shadow-lift)] transition-transform hover:scale-105 active:scale-95 md:bottom-6 md:left-6"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 3.5v17" />
          <path d="M12 3.5a8.5 8.5 0 0 1 0 17" fill="currentColor" stroke="none" opacity="0.35" />
        </svg>
      </button>
    </>
  );
}
