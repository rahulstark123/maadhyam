import Link from "next/link";
import { FOOTER } from "@/data/content";
import { Logo, RasimLabsCredit } from "@/components/logo";

/* The footer is dark in both themes, so it uses fixed colours instead of theme tokens. */
const linkClass =
  "rounded-sm text-sm text-white/75 outline-none transition-colors hover:text-sun focus-visible:ring-[3px] focus-visible:ring-sun/60";
const headingClass = "text-sm font-bold text-white";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-[#1d1640] text-white">
      <span className="blob -top-20 right-0 size-80 bg-primary" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <span className="inline-flex rounded-2xl border border-white/15 bg-card px-3 py-2 text-foreground">
            <Logo />
          </span>
          <p className="max-w-xs text-base leading-relaxed text-white/75">{FOOTER.about}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className={headingClass}>Quick links</h2>
          <ul className="mt-5 space-y-3">
            {FOOTER.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categories">
          <h2 className={headingClass}>Categories</h2>
          <ul className="mt-5 space-y-3">
            {FOOTER.categories.map((label) => (
              <li key={label}>
                <Link href="/tasks" className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`mailto:${FOOTER.contact.email}`} className={linkClass}>
                {FOOTER.contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${FOOTER.contact.phoneHref}`} className={linkClass}>
                {FOOTER.contact.phone}
              </a>
            </li>
            <li className="text-sm text-white/75">Built in India</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{FOOTER.copyright}</p>
          <RasimLabsCredit inverted className="-mx-2 self-start sm:self-auto" />
        </div>
      </div>
    </footer>
  );
}
