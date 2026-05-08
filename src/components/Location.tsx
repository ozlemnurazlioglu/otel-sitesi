"use client";

import { useLang } from "./LanguageProvider";
import { HOTEL, t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

export function Location() {
  const { lang } = useLang();
  const mapsUrl = `https://www.google.com/maps?q=${HOTEL.coords.lat},${HOTEL.coords.lng}`;
  const embedUrl = `https://www.google.com/maps?q=${HOTEL.coords.lat},${HOTEL.coords.lng}&z=15&output=embed`;

  return (
    <section id="location" className="relative bg-paper text-espresso overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <span className="eyebrow flex items-center gap-3">
                <span className="w-8 h-px bg-terracotta inline-block" />
                {t.location.eyebrow[lang]}
              </span>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="display text-5xl md:text-6xl lg:text-7xl mt-6 whitespace-pre-line">
                {t.location.title[lang].split("\n").map((line, i) => (
                  <span key={i} className={i === 1 ? "display-italic text-clay block" : "block"}>
                    {line}
                  </span>
                ))}
              </h2>
            </RevealOnScroll>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <RevealOnScroll className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden rounded-sm border border-line">
            <iframe
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Map"
              style={{ filter: "grayscale(0.6) sepia(0.15) contrast(0.95)" }}
            />
            <div className="absolute top-4 left-4 bg-paper border border-line rounded-sm px-4 py-3 text-xs">
              <div className="text-[10px] uppercase tracking-[0.22em] text-espresso/55 mb-1">
                {HOTEL.shortName}
              </div>
              <div className="text-espresso">{HOTEL.address[lang]}</div>
            </div>
          </RevealOnScroll>

          <div className="lg:col-span-5">
            <RevealOnScroll delay={120}>
              <div className="border border-line rounded-sm p-6 md:p-8 bg-paper">
                <div className="text-[11px] uppercase tracking-[0.22em] text-espresso/55 mb-4">
                  {lang === "tr" ? "Çevredeki Buluşma Noktaları" : "Nearby Highlights"}
                </div>
                <ul className="divide-y divide-line">
                  {t.location.nearby.map((n, i) => (
                    <li
                      key={i}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="num text-clay text-sm">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-espresso text-base md:text-lg">
                          {(n as { tr: string; en: string })[lang]}
                        </span>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.22em] text-espresso/55 whitespace-nowrap">
                        <span className="num text-espresso text-base mr-1">
                          {(n as { min: number }).min}′
                        </span>
                        {(n as { by?: string }).by === "car"
                          ? lang === "tr"
                            ? "araç"
                            : "by car"
                          : t.location.walking[lang]}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-espresso text-paper text-[12px] uppercase tracking-[0.22em] hover:bg-terracotta transition-colors"
                >
                  {lang === "tr" ? "Yol Tarifi Al" : "Get Directions"}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
