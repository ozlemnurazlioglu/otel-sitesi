"use client";

import { useLang } from "./LanguageProvider";
import { HOTEL, t } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="bg-ink text-paper relative">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5">
            <Logo className="h-9 w-auto text-paper" />
            <p className="mt-6 max-w-sm text-paper/70 text-base md:text-lg display-italic">
              {t.footer.tagline[lang]}
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[11px] uppercase tracking-[0.22em] text-paper/40 mb-4">
              {t.footer.links[lang]}
            </div>
            <ul className="space-y-2.5">
              {[
                { href: "#about", label: t.nav.about[lang] },
                { href: "#rooms", label: t.nav.rooms[lang] },
                { href: "#gallery", label: t.nav.gallery[lang] },
                { href: "#experiences", label: t.nav.experiences[lang] },
                { href: "#location", label: t.nav.location[lang] },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-paper/85 hover:text-terracotta transition-colors text-sm"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[11px] uppercase tracking-[0.22em] text-paper/40 mb-4">
              {t.footer.legal[lang]}
            </div>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-paper/85 hover:text-terracotta text-sm">
                  {t.footer.privacy[lang]}
                </a>
              </li>
              <li>
                <a href="#" className="text-paper/85 hover:text-terracotta text-sm">
                  {t.footer.terms[lang]}
                </a>
              </li>
              <li>
                <a href="#" className="text-paper/85 hover:text-terracotta text-sm">
                  {t.footer.accessibility[lang]}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="text-[11px] uppercase tracking-[0.22em] text-paper/40 mb-4">
              {t.contact.eyebrow[lang]}
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={HOTEL.phoneHref} className="text-paper hover:text-terracotta num">
                  {HOTEL.phone}
                </a>
              </li>
              <li>
                <a
                  href={HOTEL.emailHref}
                  className="text-paper hover:text-terracotta lowercase"
                >
                  {HOTEL.email}
                </a>
              </li>
              <li className="text-paper/70 mt-2 max-w-xs">{HOTEL.address[lang]}</li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <SocialLink label="Instagram" href="#">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </SocialLink>
              <SocialLink label="WhatsApp" href={HOTEL.whatsapp}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.52 3.48A11.93 11.93 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42z" />
                </svg>
              </SocialLink>
              <SocialLink label="Booking" href="#">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 17V8h4a2.5 2.5 0 0 1 0 5H9" />
                  <path d="M9 13h4a2 2 0 0 1 0 4H9" />
                </svg>
              </SocialLink>
            </div>
          </div>
        </div>

        {/* Big wordmark */}
        <div
          className="display text-[20vw] md:text-[16vw] leading-[0.85] text-paper/[0.06] tracking-tight select-none -mb-10 md:-mb-16 overflow-hidden"
          aria-hidden
        >
          VIVA <span className="display-italic text-paper/[0.08]">Rooms</span>
        </div>

        <div className="rule mt-2 bg-paper/15" />

        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-paper/55 text-xs">
          <p>{t.footer.rights[lang]}</p>
          <p className="display-italic text-paper/70">{t.footer.designed[lang]}</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer noopener"
      className="w-9 h-9 rounded-full border border-paper/25 text-paper/80 flex items-center justify-center hover:border-terracotta hover:text-terracotta transition-colors"
    >
      <span className="w-4 h-4 block">{children}</span>
    </a>
  );
}
