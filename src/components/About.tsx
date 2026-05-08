"use client";

import { useLang } from "./LanguageProvider";
import { HOTEL, t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

export function About() {
  const { lang } = useLang();
  const yearsOfHospitality = new Date().getFullYear() - HOTEL.established;
  return (
    <section id="about" className="relative bg-paper text-espresso overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
          <RevealOnScroll>
            <span className="eyebrow flex items-center gap-3">
              <span className="w-8 h-px bg-terracotta inline-block" />
              {t.about.eyebrow[lang]}
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={120}>
            <h2 className="display text-5xl md:text-6xl lg:text-7xl mt-6 whitespace-pre-line">
              {t.about.title[lang].split("\n").map((line, i) => (
                <span key={i} className={i === 1 ? "display-italic text-clay block" : "block"}>
                  {line}
                </span>
              ))}
            </h2>
          </RevealOnScroll>
        </div>

        <div className="lg:col-span-7">
          <RevealOnScroll delay={180}>
            <p className="text-lg md:text-xl leading-relaxed text-espresso/85 first-letter:display first-letter:text-7xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-terracotta first-letter:leading-none">
              {t.about.p1[lang]}
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={260}>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-espresso/75">
              {t.about.p2[lang]}
            </p>
          </RevealOnScroll>

          {/* Signature */}
          <RevealOnScroll delay={340}>
            <div className="mt-12 flex items-end gap-4 text-espresso/70">
              <svg viewBox="0 0 200 60" className="h-12 w-auto" fill="none">
                <path
                  d="M5 40 Q20 10 35 35 T70 30 Q90 20 100 40 T140 30 Q160 18 195 38"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className="text-terracotta"
                />
              </svg>
              <div>
                <div className="display-italic text-2xl text-espresso">Aslı & Mehmet</div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-espresso/50 mt-1">
                  {lang === "tr" ? "Ev Sahipleriniz" : "Your Hosts"}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Stats */}
          <RevealOnScroll delay={420}>
            <div className="mt-16 grid grid-cols-3 gap-4 md:gap-6 border-t border-line pt-10">
              <Stat num={`${HOTEL.ratings.score}/10`} label={t.about.stat1Label[lang]} />
              <Stat num={`${HOTEL.ratings.reviews}+`} label={t.about.stat2Label[lang]} />
              <Stat num={`${yearsOfHospitality}`} label={t.about.stat3Label[lang]} />
            </div>
          </RevealOnScroll>
        </div>
      </div>

      {/* decorative arch */}
      <svg
        viewBox="0 0 600 300"
        className="absolute -right-20 -bottom-10 w-[420px] text-terracotta/10 hidden md:block"
        aria-hidden
      >
        <path
          d="M0 300 V 150 a150 150 0 0 1 300 0 V300"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M50 300 V 175 a100 100 0 0 1 200 0 V 300"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </section>
  );
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div>
      <div className="num text-4xl md:text-5xl text-espresso">{num}</div>
      <div className="text-[11px] uppercase tracking-[0.22em] text-espresso/55 mt-2">
        {label}
      </div>
    </div>
  );
}
