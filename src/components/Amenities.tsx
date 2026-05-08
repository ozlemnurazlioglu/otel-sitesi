"use client";

import { useLang } from "./LanguageProvider";
import { t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

const ICONS = [
  // 24/7 reception – clock
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  ),
  // wifi
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 9c5.7-5.5 14.3-5.5 20 0" strokeLinecap="round" />
      <path d="M5 12.5c4.3-4 9.7-4 14 0" strokeLinecap="round" />
      <path d="M8.5 16c2.3-2 4.7-2 7 0" strokeLinecap="round" />
      <circle cx="12" cy="19.5" r="1.2" fill="currentColor" />
    </svg>
  ),
  // breakfast / mug
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4 8h12v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z" />
      <path d="M16 11h2a3 3 0 0 1 0 6h-2" />
      <path d="M7 4c0 1.5 1 1.5 1 3M11 4c0 1.5 1 1.5 1 3" strokeLinecap="round" />
    </svg>
  ),
  // shower
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M12 4v6" strokeLinecap="round" />
      <path d="M5 11h14" strokeLinecap="round" />
      <circle cx="8" cy="14" r=".8" fill="currentColor" />
      <circle cx="12" cy="15" r=".8" fill="currentColor" />
      <circle cx="16" cy="14" r=".8" fill="currentColor" />
      <circle cx="9.5" cy="18" r=".8" fill="currentColor" />
      <circle cx="14" cy="19" r=".8" fill="currentColor" />
    </svg>
  ),
  // map / guide
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z" strokeLinejoin="round" />
      <path d="M9 4v14M15 6v14" />
    </svg>
  ),
  // luggage
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="6" y="7" width="12" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M10 11v6M14 11v6" strokeLinecap="round" />
    </svg>
  ),
  // early check-in / key
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="8" cy="14" r="3" />
      <path d="M11 14h10M18 14v3M21 14v2" strokeLinecap="round" />
    </svg>
  ),
  // family
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="9" cy="8" r="2.4" />
      <circle cx="16" cy="9" r="2" />
      <path d="M5 18c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5" />
      <path d="M13 18c0-2 1.4-3.5 3-3.5s3 1.5 3 3.5" />
    </svg>
  ),
  // airport / plane
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 14l20-7-7 13-2-7-7-2-2-1z" strokeLinejoin="round" />
    </svg>
  ),
  // laundry
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <circle cx="12" cy="13" r="5" />
      <circle cx="8" cy="6" r=".7" fill="currentColor" />
      <circle cx="11" cy="6" r=".7" fill="currentColor" />
    </svg>
  ),
  // coffee
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9z" />
      <path d="M16 11h2a3 3 0 0 1 0 6h-2" />
      <path d="M8 4c0 1.2.8 1.2.8 2.4M11.5 4c0 1.2.8 1.2.8 2.4" strokeLinecap="round" />
    </svg>
  ),
  // pet
  () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="6" cy="9" r="1.6" />
      <circle cx="10" cy="6" r="1.6" />
      <circle cx="14" cy="6" r="1.6" />
      <circle cx="18" cy="9" r="1.6" />
      <path d="M8 18c0-3 2-5 4-5s4 2 4 5c0 1.6-1.4 2.5-2.7 2-1-.4-1.6-.4-2.6 0C9.4 20.5 8 19.6 8 18z" />
    </svg>
  ),
];

export function Amenities() {
  const { lang } = useLang();
  const items = t.amenities.items[lang];
  return (
    <section
      id="amenities"
      className="relative bg-espresso text-paper overflow-hidden bg-grain"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36 relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <span className="eyebrow flex items-center gap-3 !text-gold-soft">
                <span className="w-8 h-px bg-gold-soft inline-block" />
                {t.amenities.eyebrow[lang]}
              </span>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="display text-5xl md:text-6xl lg:text-7xl mt-6 whitespace-pre-line">
                {t.amenities.title[lang].split("\n").map((line, i) => (
                  <span key={i} className={i === 1 ? "display-italic text-clay block" : "block"}>
                    {line}
                  </span>
                ))}
              </h2>
            </RevealOnScroll>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-paper/10 border border-paper/10">
          {items.map((label, i) => {
            const Icon = ICONS[i] || ICONS[0];
            return (
              <RevealOnScroll
                key={label}
                delay={(i % 4) * 80}
                className="bg-espresso group p-6 md:p-8 flex flex-col gap-6 min-h-[180px] hover:bg-terracotta-deep transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 text-gold-soft group-hover:text-paper transition-colors">
                    <Icon />
                  </div>
                  <span className="num text-paper/30 group-hover:text-paper/60 text-sm transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="display text-xl md:text-2xl leading-tight mt-auto">{label}</div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
