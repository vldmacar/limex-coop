export default function Extras({ t }) {
  return (
    <section className="border-y border-line bg-surface">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <div>
            <p className="eyebrow">{t.extras.eyebrow}</p>
            <h2 className="display mt-3 text-[1.8rem] md:text-[2.3rem]">
              {t.extras.title}
            </h2>
            <p className="mt-4 text-muted">{t.extras.lead}</p>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {t.extras.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-line py-3.5 text-[0.95rem]"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.55em] h-[6px] w-[6px] shrink-0 bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
