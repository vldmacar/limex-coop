export default function Facts({ t }) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="shell py-10 md:py-12">
        <h2 className="sr-only">{t.facts.title}</h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-5">
          {t.facts.items.map((f) => (
            <div key={f.label}>
              <dt className="display text-2xl text-brand md:text-[1.7rem]">
                {f.value}
              </dt>
              <dd className="mt-1.5 text-[0.82rem] leading-snug text-muted">
                {f.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
