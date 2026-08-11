"use client";

import { useState } from "react";

const MAX = 12; // the tallest pole in the standard range sets the scale
const PERSON = 1.8;

export default function PoleComparator({ t }) {
  const heights = t.poles.heights;
  const [active, setActive] = useState(heights.length - 1);
  const selected = heights[active];

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-4 sm:px-7">
        <h3 className="display text-lg">{t.poles.comparatorTitle}</h3>
        <p className="text-[0.8rem] text-muted">{t.poles.comparatorHint}</p>
      </div>

      {/* The drawing. Everything is a percentage of the tallest pole, so the
          proportions stay honest at any screen width. */}
      <div className="px-5 pt-8 sm:px-7">
        <div className="relative mb-14 flex h-[260px] items-end gap-3 sm:h-[360px] sm:gap-6">
          {/* 1.8 m figure, for scale */}
          <div
            className="relative w-6 shrink-0 sm:w-8"
            style={{ height: `${(PERSON / MAX) * 100}%` }}
            aria-hidden="true"
          >
            <div className="absolute bottom-0 left-1/2 h-[62%] w-[70%] -translate-x-1/2 rounded-t-full bg-ink/25" />
            <div className="absolute bottom-[58%] left-1/2 aspect-square w-[62%] -translate-x-1/2 rounded-full bg-ink/25" />
          </div>

          {heights.map((h, i) => {
            const isActive = i === active;
            return (
              <button
                key={h.m}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className="group relative h-full flex-1"
              >
                <span
                  className="absolute inset-x-0 bottom-0 block"
                  style={{ height: `${(h.m / MAX) * 100}%` }}
                >
                  {/* cloth */}
                  <span
                    className={`absolute left-1/2 top-0 h-[13%] w-[46%] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-45 group-hover:opacity-75"
                    }`}
                    style={{ background: "rgb(var(--brand))" }}
                  />
                  {/* ball finial */}
                  <span
                    className={`absolute left-1/2 top-0 h-[9px] w-[9px] -translate-x-1/2 -translate-y-full rounded-full transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-45"
                    }`}
                    style={{ background: "rgb(var(--accent))" }}
                  />
                  {/* the pole */}
                  <span
                    className={`absolute bottom-0 left-1/2 w-[3px] -translate-x-1/2 transition-colors duration-200 sm:w-[4px] ${
                      isActive ? "bg-ink" : "bg-ink/30 group-hover:bg-ink/55"
                    }`}
                    style={{ height: "100%" }}
                  />
                </span>

                <span className="absolute inset-x-0 top-full pt-3">
                  <span
                    className={`block font-display text-sm transition-colors sm:text-base ${
                      isActive ? "text-ink" : "text-muted"
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    {h.m} m
                  </span>
                  <span
                    className={`mt-1.5 block h-[2px] w-full transition-colors ${
                      isActive ? "bg-brand" : "bg-line"
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-[0.76rem] text-muted">{t.poles.scaleNote}</p>
      </div>

      <div className="mt-6 border-t border-line bg-bg px-5 py-6 sm:px-7">
        <p className="eyebrow">{t.poles.useLabel}</p>
        <p className="display mt-2 text-2xl">
          {selected.m} m
          <span className="ml-3 align-middle text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand">
            {t.poles.selected}
          </span>
        </p>
        <p className="mt-2 max-w-lg text-muted">{selected.use}</p>
      </div>
    </div>
  );
}
