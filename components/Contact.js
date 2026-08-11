"use client";

import { useState } from "react";
import { company } from "@/lib/dictionaries";

export default function Contact({ t, locale }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const f = t.contact.form;

  const mapSrc = `https://www.google.com/maps?q=${company.lat},${company.lng}&hl=${locale}&z=16&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${company.lat},${company.lng}`;

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const first = String(data.get("first") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!first || !email || !message) {
      setError(f.required);
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <section id="kontakt" className="section">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 className="display mt-3 text-[2rem] md:text-[2.6rem]">
            {t.contact.title}
          </h2>
          <p className="mt-5 leading-relaxed text-muted">{t.contact.lead}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Details */}
          <div className="space-y-8">
            <div>
              <p className="field-label">{t.contact.addressTitle}</p>
              <p className="font-display text-[1.05rem]" style={{ fontWeight: 600 }}>
                {company.name} {company.city}
              </p>
              <p className="mt-1 text-muted">{company.street}</p>
              <p className="text-muted">{company.postal}</p>
            </div>

            <div>
              <p className="field-label">{t.contact.phoneTitle}</p>
              <ul className="space-y-1">
                {company.phones.map((p) => (
                  <li key={p}>
                    <a
                      href={`tel:${p.replace(/\s/g, "")}`}
                      className="transition-colors hover:text-brand"
                    >
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="field-label">{t.contact.emailTitle}</p>
              <ul className="space-y-1">
                {company.emails.map((e) => (
                  <li key={e}>
                    <a
                      href={`mailto:${e}`}
                      className="break-all transition-colors hover:text-brand"
                    >
                      {e}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="field-label">{t.contact.hoursTitle}</p>
              <p>{t.contact.hours}</p>
              <p className="text-muted">{t.contact.weekend}</p>
            </div>
          </div>

          {/* Form */}
          <div className="card p-6 md:p-8">
            {sent ? (
              <div className="flex min-h-[380px] flex-col items-start justify-center">
                <p className="eyebrow">{f.demoTitle}</p>
                <p className="mt-4 max-w-md leading-relaxed text-muted">
                  {f.demoText}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="btn btn-ghost mt-7"
                >
                  {f.reset}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="first">
                      {f.first}
                    </label>
                    <input id="first" name="first" className="field" autoComplete="given-name" />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="last">
                      {f.last}
                    </label>
                    <input id="last" name="last" className="field" autoComplete="family-name" />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="email">
                      {f.email}
                    </label>
                    <input id="email" name="email" type="email" className="field" autoComplete="email" />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="phone">
                      {f.phone}
                    </label>
                    <input id="phone" name="phone" type="tel" className="field" autoComplete="tel" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="company">
                      {f.company}
                    </label>
                    <input id="company" name="company" className="field" autoComplete="organization" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="message">
                      {f.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="field resize-y"
                      placeholder={f.messagePlaceholder}
                    />
                  </div>
                </div>

                {error ? (
                  <p className="mt-4 text-[0.88rem] text-accent">{error}</p>
                ) : null}

                <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto">
                  {f.submit}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div id="lokacija" className="mt-14 scroll-mt-24">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="display text-xl">{t.contact.mapTitle}</h3>
            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="text-[0.88rem] font-medium text-brand hover:underline"
            >
              {t.contact.directions}
            </a>
          </div>
          <div className="overflow-hidden rounded-[var(--radius)] border border-line">
            <iframe
              src={mapSrc}
              title={t.contact.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[340px] w-full md:h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
