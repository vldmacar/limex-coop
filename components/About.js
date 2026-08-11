export default function About({ t }) {
  return (
    <section className="border-y border-line bg-surface">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-14">
          <div>
            <p className="eyebrow">{t.about.eyebrow}</p>
            <h2 className="display mt-3 text-[1.8rem] md:text-[2.2rem]">
              {t.about.title}
            </h2>
          </div>
          <div className="max-w-2xl space-y-4 text-[1.02rem] leading-relaxed text-muted">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
