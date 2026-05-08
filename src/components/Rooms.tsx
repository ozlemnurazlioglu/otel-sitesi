"use client";

import { useState } from "react";
import Image from "next/image";
import { useLang } from "./LanguageProvider";
import { ROOM_IMAGES, t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

export function Rooms() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const rooms = t.roomsList;

  return (
    <section id="rooms" className="relative bg-cream text-espresso overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <span className="eyebrow flex items-center gap-3">
                <span className="w-8 h-px bg-terracotta inline-block" />
                {t.rooms.eyebrow[lang]}
              </span>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="display text-5xl md:text-6xl lg:text-7xl mt-6 whitespace-pre-line">
                {t.rooms.title[lang].split("\n").map((line, i) => (
                  <span key={i} className={i === 1 ? "display-italic text-clay block" : "block"}>
                    {line}
                  </span>
                ))}
              </h2>
            </RevealOnScroll>
          </div>
          <div className="lg:col-span-5 lg:pb-4 hidden lg:flex justify-end gap-1">
            {rooms.map((r, i) => (
              <button
                key={r.id}
                onClick={() => setActive(i)}
                className={`num text-sm transition-colors px-3 py-1 ${
                  active === i ? "text-terracotta" : "text-espresso/40 hover:text-espresso"
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Selected room (large) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14">
          <RevealOnScroll className="lg:col-span-7 relative aspect-[4/5] md:aspect-[5/4] lg:aspect-[7/8] overflow-hidden rounded-sm">
            {rooms.map((r, i) => (
              <div
                key={r.id}
                className={`absolute inset-0 transition-all duration-700 ${
                  active === i ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
                }`}
              >
                <Image
                  src={ROOM_IMAGES[r.img as keyof typeof ROOM_IMAGES]}
                  alt={r.name[lang]}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-paper">
                  <div className="num text-7xl md:text-8xl leading-none">0{i + 1}</div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-paper/80">
                    {r.sqm} {t.rooms.sqm[lang]} · {r.guests} {t.rooms.guests[lang]}
                  </span>
                </div>
              </div>
            ))}
          </RevealOnScroll>

          <div className="lg:col-span-5 flex flex-col justify-center">
            {rooms.map((r, i) => (
              <div
                key={r.id}
                className={`transition-all duration-500 ${
                  active === i ? "opacity-100" : "opacity-0 absolute pointer-events-none"
                }`}
              >
                {active === i && (
                  <RevealOnScroll>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.32em] text-terracotta mb-3">
                        {t.rooms.from[lang]}
                        {" · "}
                        <span className="num text-espresso text-base">
                          ₺{r.price.toLocaleString("tr-TR")}
                        </span>{" "}
                        <span className="text-espresso/60 normal-case tracking-normal">
                          {t.rooms.night[lang]}
                        </span>
                      </div>
                      <h3 className="display text-4xl md:text-5xl leading-tight">
                        {r.name[lang]}
                      </h3>
                      <p className="mt-5 text-espresso/75 text-base leading-relaxed">
                        {r.desc[lang]}
                      </p>

                      <ul className="mt-8 grid grid-cols-3 gap-3 text-[11px] uppercase tracking-[0.2em] text-espresso/70">
                        <Spec label={t.rooms.sqm[lang]} value={`${r.sqm}`} />
                        <Spec label={t.rooms.guests[lang]} value={`${r.guests}`} />
                        <Spec label={t.rooms.bed[lang]} value={r.bed[lang]} compact />
                      </ul>

                      <a
                        href="#book"
                        className="mt-10 inline-flex items-center gap-3 px-7 py-4 rounded-full bg-espresso text-paper text-[12px] uppercase tracking-[0.22em] hover:bg-terracotta transition-colors"
                      >
                        {t.rooms.book[lang]}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                    </div>
                  </RevealOnScroll>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile thumbnails */}
        <div className="mt-10 lg:hidden grid grid-cols-4 gap-3">
          {rooms.map((r, i) => (
            <button
              key={r.id}
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden rounded-sm transition ${
                active === i ? "ring-2 ring-terracotta ring-offset-2 ring-offset-cream" : "opacity-70"
              }`}
            >
              <Image
                src={ROOM_IMAGES[r.img as keyof typeof ROOM_IMAGES]}
                alt=""
                fill
                sizes="25vw"
                className="object-cover"
              />
              <span className="absolute bottom-1 left-1 num text-paper text-xs">0{i + 1}</span>
            </button>
          ))}
        </div>

        {/* Desktop alternate selector */}
        <div className="mt-14 grid lg:grid-cols-4 gap-4 hidden lg:grid">
          {rooms.map((r, i) => (
            <button
              key={r.id}
              onClick={() => setActive(i)}
              className={`group relative text-left p-5 rounded-sm border transition ${
                active === i
                  ? "bg-paper border-terracotta"
                  : "border-line hover:border-espresso/40 bg-paper/40"
              }`}
            >
              <div className="flex items-baseline justify-between mb-3">
                <span className="num text-clay">0{i + 1}</span>
                <span className="num text-espresso text-sm">
                  ₺{r.price.toLocaleString("tr-TR")}
                </span>
              </div>
              <div className="display text-2xl">{r.name[lang]}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-espresso/55">
                {r.sqm} {t.rooms.sqm[lang]} · {r.guests} {t.rooms.guests[lang]} · {r.bed[lang]}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Spec({ label, value, compact }: { label: string; value: string; compact?: boolean }) {
  return (
    <li className="border-t border-line pt-3">
      <div className="text-espresso/50">{label}</div>
      <div className={`text-espresso mt-1 normal-case tracking-normal ${compact ? "text-sm" : "text-lg num"}`}>
        {value}
      </div>
    </li>
  );
}
