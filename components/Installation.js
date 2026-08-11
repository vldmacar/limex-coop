import { photos } from "@/lib/dictionaries";

export default function Installation({ t }) {
  return (
    <section id="montaza" className="section">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.install.eyebrow}</p>
          <h2 className="display mt-3 text-[2rem] md:text-[2.6rem]">
            {t.install.title}
          </h2>
          <p className="mt-5 leading-relaxed text-muted">{t.install.lead}</p>
        </div>

        {/* Numbered because the work genuinely happens in this order — you
            cannot raise the pole before the concrete has the anchors in it. */}
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line md:grid-cols-4">
          {t.install.steps.map((step, i) => (
            <li key={step.title} className="bg-bg px-5 py-7">
              <span className="display block text-[0.95rem] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="mt-3 font-display text-[1.05rem] leading-snug"
                style={{ fontWeight: 600 }}
              >
                {step.title}
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1fr] md:gap-12">
          <div className="card p-6 md:p-8">
            <h3 className="display text-lg">{t.install.certTitle}</h3>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
              {t.install.cert}
            </p>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
              {t.install.warranty}
            </p>
          </div>

          <figure className="overflow-hidden rounded-[var(--radius)] border border-line">
            <img
              src={`${photos.band}?auto=format&fit=crop&w=1200&q=70`}
              alt=""
              loading="lazy"
              className="h-56 w-full object-cover md:h-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
