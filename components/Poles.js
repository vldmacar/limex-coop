import PoleComparator from "./PoleComparator";
import { photos } from "@/lib/dictionaries";

export default function Poles({ t }) {
  return (
    <section id="jarboli" className="section">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <div>
            <p className="eyebrow">{t.poles.eyebrow}</p>
            <h2 className="display mt-3 text-[2rem] md:text-[2.6rem]">
              {t.poles.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{t.poles.lead}</p>
            <p className="mt-4 leading-relaxed text-muted">{t.poles.standard}</p>

            <figure className="mt-8 overflow-hidden rounded-[var(--radius)] border border-line">
              <img
                src={`${photos.poles}?auto=format&fit=crop&w=1200&q=70`}
                alt={t.poles.imageAlt}
                loading="lazy"
                className="h-56 w-full object-cover md:h-64"
              />
            </figure>
          </div>

          <PoleComparator t={t} />
        </div>
      </div>
    </section>
  );
}
