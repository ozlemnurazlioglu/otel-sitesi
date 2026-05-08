"use client";

import { useLang } from "./LanguageProvider";
import { HOTEL, t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

export function Contact() {
  const { lang } = useLang();
  return (
    <section id="contact" className="relative bg-cream text-espresso overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <span className="eyebrow flex items-center gap-3">
                <span className="w-8 h-px bg-terracotta inline-block" />
                {t.contact.eyebrow[lang]}
              </span>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <h2 className="display text-5xl md:text-6xl lg:text-8xl mt-6 whitespace-pre-line leading-[0.9]">
                {t.contact.title[lang].split("\n").map((line, i) => (
                  <span key={i} className={i === 1 ? "display-italic text-clay block" : "block"}>
                    {line}
                  </span>
                ))}
              </h2>
            </RevealOnScroll>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-line border border-line">
          <Card
            label={t.contact.callUs[lang]}
            value={HOTEL.phone}
            href={HOTEL.phoneHref}
            note={t.contact.hours[lang]}
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" strokeLinejoin="round" />
              </svg>
            }
          />
          <Card
            label={t.contact.writeUs[lang]}
            value={HOTEL.email}
            href={HOTEL.emailHref}
            note={lang === "tr" ? "1 saat içinde dönüş" : "Reply within 1 hour"}
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="3" y="5" width="18" height="14" rx="1.5" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            }
          />
          <Card
            label={t.contact.findUs[lang]}
            value={HOTEL.address[lang]}
            href={`https://www.google.com/maps?q=${HOTEL.coords.lat},${HOTEL.coords.lng}`}
            note={lang === "tr" ? "Kadıköy, İstanbul" : "Kadıköy, Istanbul"}
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}

function Card({
  label,
  value,
  href,
  note,
  icon,
}: {
  label: string;
  value: string;
  href: string;
  note: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
      className="bg-cream group p-8 md:p-10 flex flex-col gap-6 hover:bg-paper transition-colors min-h-[260px]"
    >
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 text-terracotta">{icon}</div>
        <span className="text-terracotta opacity-0 group-hover:opacity-100 transition-opacity">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="mt-auto">
        <div className="text-[11px] uppercase tracking-[0.22em] text-espresso/55 mb-3">
          {label}
        </div>
        <div className="display text-2xl md:text-3xl leading-tight break-words">
          {value}
        </div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-espresso/55 mt-3">
          {note}
        </div>
      </div>
    </a>
  );
}
