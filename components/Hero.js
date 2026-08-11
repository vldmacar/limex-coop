import FlagMark from "./FlagMark";
import { photos } from "@/lib/dictionaries";

export default function Hero({ t }) {
  return (
    <section id="pocetna" className="relative overflow-hidden border-b border-line">
      {/* Photograph sits behind everything at low contrast: it sets the sky,
          the drawn pole carries the message. */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={`${photos.hero}?auto=format&fit=crop&w=1900&q=70`}
          alt=""
          className="h-full w-full object-cover opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/85 to-bg" />
      </div>

      <div className="shell relative grid items-center gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-8 md:py-24">
        <div>
          <p className="eyebrow rise">{t.hero.eyebrow}</p>

          <h1
            className="display rise mt-5 text-[2.5rem] sm:text-[3.25rem] lg:text-[3.9rem]"
            style={{ animationDelay: "0.08s" }}
          >
            {t.hero.title}
          </h1>

          <p
            className="rise mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted"
            style={{ animationDelay: "0.16s" }}
          >
            {t.hero.lead}
          </p>

          <div
            className="rise mt-9 flex flex-wrap gap-3"
            style={{ animationDelay: "0.24s" }}
          >
            <a href="#kontakt" className="btn btn-primary">
              {t.hero.primary}
            </a>
            <a href="#jarboli" className="btn btn-ghost">
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] md:max-w-none">
          <FlagMark className="h-auto w-full drop-shadow-sm" />
        </div>
      </div>
    </section>
  );
}
