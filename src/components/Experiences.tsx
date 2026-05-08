"use client";

import Image from "next/image";
import { useLang } from "./LanguageProvider";
import { EXPERIENCES_IMAGES, t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

export function Experiences() {
  const { lang } = useLang();

  return (
    <section id="experiences" className="relative bg-bone text-espresso overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <span className="eyebrow flex items-center gap-3">
                <span className="w-8 h-px bg-terracotta inline-block" />
                {t.experiences.eyebrow[lang]}
              </span>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="display text-5xl md:text-6xl lg:text-7xl mt-6 whitespace-pre-line">
                {t.experiences.title[lang].split("\n").map((line, i) => (
                  <span key={i} className={i === 1 ? "display-italic text-clay block" : "block"}>
                    {line}
                  </span>
                ))}
              </h2>
            </RevealOnScroll>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <RevealOnScroll delay={180}>
              <p className="text-base md:text-lg text-espresso/75 leading-relaxed">
                {t.experiences.sub[lang]}
              </p>
            </RevealOnScroll>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {t.experiences.items.map((exp, i) => (
            <RevealOnScroll
              key={exp.title.tr}
              delay={(i % 2) * 120}
              className="group relative overflow-hidden rounded-sm bg-paper border border-line"
            >
              <div className="grid grid-cols-12 min-h-[260px]">
                <div className="col-span-5 relative overflow-hidden">
                  <Image
                    src={EXPERIENCES_IMAGES[i] || EXPERIENCES_IMAGES[0]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="col-span-7 p-6 md:p-8 flex flex-col">
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="num text-clay text-sm">
                      {String(i + 1).padStart(2, "0")} / 04
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-espresso/55">
                      {exp.time[lang]}
                    </span>
                  </div>
                  <h3 className="display text-2xl md:text-3xl leading-tight">
                    {exp.title[lang]}
                  </h3>
                  <p className="mt-3 text-espresso/75 text-sm md:text-base leading-relaxed">
                    {exp.desc[lang]}
                  </p>
                  <div className="mt-auto pt-6 flex items-center gap-2 text-terracotta text-[11px] uppercase tracking-[0.22em]">
                    <span>{lang === "tr" ? "Konumu gör" : "View on map"}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-1">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
