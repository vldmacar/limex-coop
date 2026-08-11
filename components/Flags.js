import { photos } from "@/lib/dictionaries";

export default function Flags({ t }) {
  return (
    <section id="zastave" className="section">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.flags.eyebrow}</p>
          <h2 className="display mt-3 text-[2rem] md:text-[2.6rem]">
            {t.flags.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
          <figure className="overflow-hidden rounded-[var(--radius)] border border-line">
            <img
              src={`${photos.flags}?auto=format&fit=crop&w=1200&q=70`}
              alt={t.flags.imageAlt}
              loading="lazy"
              className="h-72 w-full object-cover md:h-full"
            />
          </figure>

          <div className="flex flex-col gap-8">
            <div>
              <h3 className="display text-xl">{t.flags.exteriorTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted">{t.flags.exterior}</p>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="display text-xl">{t.flags.interiorTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted">{t.flags.interior}</p>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="display text-xl">{t.flags.gTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted">{t.flags.g}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
