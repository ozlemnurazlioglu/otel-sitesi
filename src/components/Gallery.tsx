"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLang } from "./LanguageProvider";
import { GALLERY, t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

export function Gallery() {
  const { lang } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight")
        setOpen((i) => (i === null ? null : (i + 1) % GALLERY.length));
      if (e.key === "ArrowLeft")
        setOpen((i) =>
          i === null ? null : (i - 1 + GALLERY.length) % GALLERY.length,
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="gallery" className="relative bg-paper text-espresso overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-36">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <RevealOnScroll>
              <span className="eyebrow flex items-center gap-3">
                <span className="w-8 h-px bg-terracotta inline-block" />
                {t.gallery.eyebrow[lang]}
              </span>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="display text-5xl md:text-6xl lg:text-7xl mt-6 max-w-2xl">
                <span className="display-italic text-clay">A</span>
                {t.gallery.title[lang].slice(1)}
              </h2>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={180}>
            <div className="text-[11px] uppercase tracking-[0.32em] text-espresso/55">
              <span className="num text-espresso text-base mr-2">{GALLERY.length}</span>
              {lang === "tr" ? "Kadraj" : "Frames"}
            </div>
          </RevealOnScroll>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-12 gap-3 md:gap-4 auto-rows-[120px] md:auto-rows-[160px]">
          {GALLERY.map((src, i) => (
            <RevealOnScroll
              key={i}
              delay={(i % 4) * 80}
              className={tilePosition(i)}
            >
              <button
                onClick={() => setOpen(i)}
                className="group relative w-full h-full overflow-hidden rounded-sm bg-bone block"
              >
                <Image
                  src={src}
                  alt={`Viva Rooms Gallery ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 ring-1 ring-inset ring-espresso/0 group-hover:ring-paper/30 transition-all" />
                <span className="absolute bottom-2 left-3 num text-paper text-xs opacity-0 group-hover:opacity-100 transition">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute inset-0 bg-gradient-to-t from-espresso/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open !== null && (
        <div className="fixed inset-0 z-[80] bg-ink/95 flex items-center justify-center p-6 animate-[fade_0.3s_ease]">
          <button
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full border border-paper/40 text-paper hover:bg-paper hover:text-ink transition-colors flex items-center justify-center"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
          </button>
          <button
            onClick={() => setOpen((i) => (i! - 1 + GALLERY.length) % GALLERY.length)}
            className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-paper/40 text-paper hover:bg-paper hover:text-ink transition-colors flex items-center justify-center"
            aria-label="Previous"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" />
            </svg>
          </button>
          <button
            onClick={() => setOpen((i) => (i! + 1) % GALLERY.length)}
            className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-paper/40 text-paper hover:bg-paper hover:text-ink transition-colors flex items-center justify-center"
            aria-label="Next"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" />
            </svg>
          </button>
          <div className="relative w-full max-w-5xl aspect-[4/3]">
            <Image
              src={GALLERY[open]}
              alt=""
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-paper/70 text-[11px] uppercase tracking-[0.32em]">
            <span className="num text-paper text-base mr-2">
              {String(open + 1).padStart(2, "0")}
            </span>
            / {String(GALLERY.length).padStart(2, "0")}
          </div>
        </div>
      )}
    </section>
  );
}

function tilePosition(i: number) {
  // 8 images mapped to a varied grid
  const map = [
    "col-span-7 row-span-3",
    "col-span-5 row-span-2",
    "col-span-3 row-span-2",
    "col-span-2 row-span-2",
    "col-span-5 row-span-3",
    "col-span-7 row-span-2",
    "col-span-4 row-span-2",
    "col-span-8 row-span-2",
  ];
  return map[i % map.length];
}
