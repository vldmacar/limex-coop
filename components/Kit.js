export default function Kit({ t }) {
  return (
    <section className="border-y border-line bg-surface">
      <div className="shell py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.kit.eyebrow}</p>
          <h2 className="display mt-3 text-[1.8rem] md:text-[2.3rem]">
            {t.kit.title}
          </h2>
          <p className="mt-4 text-muted">{t.kit.lead}</p>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {t.kit.items.map((item) => (
            <li key={item.name} className="bg-bg px-5 py-6">
              <p className="font-display text-[1.02rem]" style={{ fontWeight: 600 }}>
                {item.name}
              </p>
              <p className="mt-1.5 text-[0.88rem] leading-snug text-muted">
                {item.note}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-2xl border-l-2 border-accent pl-4 text-[0.9rem] text-muted">
          {t.kit.colorNote}
        </p>
      </div>
    </section>
  );
}
