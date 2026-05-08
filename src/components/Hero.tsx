"use client";

import { useLang } from "./LanguageProvider";
import { HERO_IMAGE, HOTEL, t } from "@/lib/content";
import { BookingBar } from "./BookingBar";

export function Hero() {
  const { lang } = useLang();
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-espresso text-paper">
      {/* Backdrop */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-center bg-cover scale-105"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(26,20,16,0.55) 0%, rgba(26,20,16,0.2) 35%, rgba(26,20,16,0.4) 70%, rgba(26,20,16,0.85) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-grain opacity-60" aria-hidden="true" />
      </div>

      {/* Decorative numerals top corner */}
      <div className="absolute top-28 right-6 md:right-10 hidden md:flex flex-col items-end gap-2 z-10 reveal in">
        <span className="num text-paper/40 text-[11px] tracking-[0.4em] uppercase">EST.</span>
        <span className="num text-paper/80 text-5xl">2018</span>
        <span className="block w-10 h-px bg-paper/40 mt-1" />
        <span className="text-[11px] tracking-[0.32em] uppercase text-paper/60">
          Kadıköy / IST
        </span>
      </div>

      {/* Side label */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-left hidden xl:block z-10">
        <span className="text-[11px] uppercase tracking-[0.5em] text-paper/50">
          {HOTEL.coords.lat.toFixed(4)}° N · {HOTEL.coords.lng.toFixed(4)}° E
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10 pt-36 md:pt-44 pb-24 min-h-[100svh] flex flex-col">
        <div className="flex-1 flex flex-col justify-center max-w-5xl">
          <span
            className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold-soft mb-8 reveal in"
            style={{ animationDelay: "0ms" }}
          >
            <span className="block w-10 h-px bg-gold-soft/70" />
            {t.hero.eyebrow[lang]}
          </span>

          <h1 className="display text-[15vw] md:text-[10vw] lg:text-[8.6vw] leading-[0.92] text-paper reveal in">
            <span className="block">{t.hero.title1[lang]}</span>
            <span className="block display-italic text-clay">{t.hero.title2[lang]}</span>
            <span className="block">{t.hero.title3[lang]}</span>
          </h1>

          <p className="mt-10 max-w-xl text-paper/85 text-base md:text-lg leading-relaxed reveal in">
            {t.hero.sub[lang]}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 reveal in">
            <a
              href="#book"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-terracotta text-paper text-[13px] uppercase tracking-[0.22em] hover:bg-clay transition-colors"
            >
              {t.hero.cta[lang]}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#rooms"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-paper/30 text-paper text-[13px] uppercase tracking-[0.22em] hover:bg-paper/10 transition-colors"
            >
              {t.hero.cta2[lang]}
            </a>
          </div>
        </div>

        {/* Footer ribbon */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 text-paper/80 reveal in">
          <Stat
            num="9.2"
            label={lang === "tr" ? "Misafir Puanı / 10" : "Guest Score / 10"}
          />
          <Stat
            num="12"
            label={lang === "tr" ? "Özel Tasarım Oda" : "Curated Rooms"}
          />
          <Stat
            num="6′"
            label={lang === "tr" ? "Vapur İskelesine Yürüme" : "Walk to Ferry"}
          />
          <Stat
            num="24/7"
            label={lang === "tr" ? "Resepsiyon" : "Reception"}
          />
        </div>
      </div>

      {/* Booking bar */}
      <div className="relative z-20 -mt-10 md:-mt-12 mx-auto max-w-[1400px] px-5 md:px-10 pb-16">
        <BookingBar />
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute left-1/2 -translate-x-1/2 bottom-6 hidden md:flex flex-col items-center gap-2 text-paper/50 hover:text-paper transition-colors z-10"
        aria-label="Scroll"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <span className="block w-px h-10 bg-paper/40 float-slow" />
      </a>
    </section>
  );
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div className="border-l border-paper/20 pl-4">
      <div className="num text-3xl md:text-4xl text-paper">{num}</div>
      <div className="text-[11px] uppercase tracking-[0.22em] text-paper/60 mt-1.5">
        {label}
      </div>
    </div>
  );
}
