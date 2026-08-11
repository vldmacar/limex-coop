import { LogoMark, Wordmark } from "./Logo";
import { company } from "@/lib/dictionaries";

export default function SiteFooter({ t }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface pb-28 pt-14 md:pb-14">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-ink">
              <LogoMark size={24} />
              <Wordmark />
            </div>
            <p className="mt-3 max-w-xs text-[0.9rem] text-muted">
              {t.footer.tagline}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:gap-14">
            <div>
              <p className="field-label">{t.contact.addressTitle}</p>
              <p className="text-[0.9rem] text-muted">{company.street}</p>
              <p className="text-[0.9rem] text-muted">{company.postal}</p>
            </div>
            <div>
              <p className="field-label">{t.contact.phoneTitle}</p>
              <a
                href={`tel:${company.phones[0].replace(/\s/g, "")}`}
                className="block text-[0.9rem] text-muted transition-colors hover:text-brand"
              >
                {company.phones[0]}
              </a>
              <a
                href={`mailto:${company.emails[0]}`}
                className="block break-all text-[0.9rem] text-muted transition-colors hover:text-brand"
              >
                {company.emails[0]}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[0.8rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name} {company.city}. {t.footer.rights}
          </p>
          <p>
            {t.footer.demo} {t.footer.photos}.
          </p>
        </div>
      </div>
    </footer>
  );
}
