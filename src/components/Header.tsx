"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/content";
import { Logo } from "./Logo";

export function Header() {
  const { lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#about", label: t.nav.about[lang] },
    { href: "#rooms", label: t.nav.rooms[lang] },
    { href: "#amenities", label: t.nav.amenities[lang] },
    { href: "#gallery", label: t.nav.gallery[lang] },
    { href: "#experiences", label: t.nav.experiences[lang] },
    { href: "#location", label: t.nav.location[lang] },
    { href: "#contact", label: t.nav.contact[lang] },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-line/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 flex items-center justify-between h-[68px] md:h-[84px]">
        <a href="#top" className="flex items-center gap-3 group" aria-label="Viva Rooms Hotel">
          <Logo className="h-8 md:h-9 w-auto text-espresso" />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] uppercase tracking-[0.18em] text-espresso/80 hover:text-terracotta transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <div
            className="hidden md:flex items-center text-[12px] uppercase tracking-[0.2em] font-medium border border-line rounded-full overflow-hidden"
            role="group"
            aria-label="Language"
          >
            <button
              onClick={() => setLang("tr")}
              className={`px-3 py-1.5 transition ${
                lang === "tr" ? "bg-espresso text-paper" : "text-espresso/70 hover:text-espresso"
              }`}
              aria-pressed={lang === "tr"}
            >
              TR
            </button>
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 transition ${
                lang === "en" ? "bg-espresso text-paper" : "text-espresso/70 hover:text-espresso"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>

          <a
            href="#book"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta text-paper text-[13px] uppercase tracking-[0.18em] hover:bg-terracotta-deep transition-colors"
          >
            {t.nav.book[lang]}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-line text-espresso"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="relative w-4 h-3 block">
              <span
                className={`absolute left-0 right-0 h-px bg-current transition-transform ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-px bg-current transition-opacity top-1/2 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-px bg-current transition-transform ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-paper transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="px-6 pt-10 pb-12 h-full flex flex-col gap-8 overflow-y-auto">
          <nav className="flex flex-col gap-1">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="display text-3xl py-3 border-b border-line text-espresso flex items-baseline gap-3"
              >
                <span className="num text-clay text-base">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center text-[12px] uppercase tracking-[0.2em] font-medium border border-line rounded-full overflow-hidden">
              <button
                onClick={() => setLang("tr")}
                className={`px-4 py-2 ${lang === "tr" ? "bg-espresso text-paper" : "text-espresso/70"}`}
              >
                TR
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-4 py-2 ${lang === "en" ? "bg-espresso text-paper" : "text-espresso/70"}`}
              >
                EN
              </button>
            </div>
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta text-paper text-[13px] uppercase tracking-[0.18em]"
            >
              {t.nav.book[lang]}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
