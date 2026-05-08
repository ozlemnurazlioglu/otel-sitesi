"use client";

import { useState } from "react";
import { useLang } from "./LanguageProvider";
import { HOTEL, t } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

export function BookingForm() {
  const { lang } = useLang();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  return (
    <section
      id="book"
      className="relative bg-espresso text-paper overflow-hidden bg-grain"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <RevealOnScroll>
            <span className="eyebrow flex items-center gap-3 !text-gold-soft">
              <span className="w-8 h-px bg-gold-soft inline-block" />
              {t.bookingForm.eyebrow[lang]}
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <h2 className="display text-5xl md:text-6xl lg:text-7xl mt-6 whitespace-pre-line">
              {t.bookingForm.title[lang].split("\n").map((line, i) => (
                <span key={i} className={i === 1 ? "display-italic text-clay block" : "block"}>
                  {line}
                </span>
              ))}
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={180}>
            <p className="mt-6 text-paper/75 text-base md:text-lg leading-relaxed">
              {t.bookingForm.sub[lang]}
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={260}>
            <a
              href={HOTEL.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-8 inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-paper/30 text-paper text-[12px] uppercase tracking-[0.22em] hover:bg-paper hover:text-ink transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.52 3.48A11.93 11.93 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.06 21.7h-.01a9.79 9.79 0 0 1-4.99-1.37l-.36-.21-3.76.98 1.01-3.66-.23-.38a9.78 9.78 0 0 1-1.5-5.16c0-5.4 4.4-9.8 9.83-9.8 2.62 0 5.08 1.02 6.93 2.87a9.74 9.74 0 0 1 2.87 6.94c0 5.4-4.4 9.79-9.79 9.79zm5.66-7.34c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.21.31-.8 1-.98 1.2-.18.21-.36.23-.67.08-.31-.16-1.32-.49-2.51-1.55-.93-.83-1.55-1.85-1.73-2.16-.18-.31-.02-.48.13-.63.14-.14.31-.36.46-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.7-1.69-.96-2.31-.25-.6-.51-.52-.7-.53-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.62s1.13 3.04 1.29 3.25c.16.21 2.22 3.4 5.39 4.76.75.32 1.34.51 1.79.66.75.24 1.43.21 1.97.13.6-.09 1.83-.74 2.09-1.46.26-.72.26-1.34.18-1.46-.08-.13-.28-.21-.59-.36z" />
              </svg>
              {t.bookingForm.whatsapp[lang]}
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={320}>
            <div className="mt-12 border-t border-paper/15 pt-8 text-paper/60 text-sm space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-paper/40">
                  {t.contact.callUs[lang]}
                </span>
                <a href={HOTEL.phoneHref} className="num text-paper hover:text-terracotta">
                  {HOTEL.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-paper/40">
                  {t.contact.writeUs[lang]}
                </span>
                <a
                  href={HOTEL.emailHref}
                  className="text-paper hover:text-terracotta lowercase"
                >
                  {HOTEL.email}
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        <RevealOnScroll className="lg:col-span-7" delay={140}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSending(true);
              setTimeout(() => {
                setSending(false);
                setSent(true);
              }, 900);
            }}
            className="bg-paper text-espresso p-6 md:p-10 rounded-sm relative"
          >
            <div className="grid md:grid-cols-2 gap-x-6 gap-y-6">
              <FormField label={t.bookingForm.name[lang]} required>
                <input
                  type="text"
                  required
                  className="w-full bg-transparent border-b border-line py-3 focus:outline-none focus:border-terracotta transition-colors text-base"
                />
              </FormField>
              <FormField label={t.bookingForm.email[lang]} required>
                <input
                  type="email"
                  required
                  className="w-full bg-transparent border-b border-line py-3 focus:outline-none focus:border-terracotta transition-colors text-base"
                />
              </FormField>
              <FormField label={t.bookingForm.phone[lang]}>
                <input
                  type="tel"
                  className="w-full bg-transparent border-b border-line py-3 focus:outline-none focus:border-terracotta transition-colors text-base"
                />
              </FormField>
              <FormField label={t.bookingForm.room[lang]}>
                <select
                  defaultValue=""
                  className="w-full bg-transparent border-b border-line py-3 focus:outline-none focus:border-terracotta transition-colors text-base cursor-pointer"
                >
                  <option value="" disabled>
                    {lang === "tr" ? "Seçiniz" : "Choose"}
                  </option>
                  {t.roomsList.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name[lang]}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label={t.booking.checkin[lang]}>
                <input
                  type="date"
                  className="w-full bg-transparent border-b border-line py-3 focus:outline-none focus:border-terracotta transition-colors text-base"
                />
              </FormField>
              <FormField label={t.booking.checkout[lang]}>
                <input
                  type="date"
                  className="w-full bg-transparent border-b border-line py-3 focus:outline-none focus:border-terracotta transition-colors text-base"
                />
              </FormField>
              <div className="md:col-span-2">
                <FormField label={t.bookingForm.notes[lang]}>
                  <textarea
                    rows={3}
                    placeholder={t.bookingForm.notesPh[lang]}
                    className="w-full bg-transparent border-b border-line py-3 focus:outline-none focus:border-terracotta transition-colors text-base resize-none placeholder:text-espresso/30"
                  />
                </FormField>
              </div>
            </div>

            <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-espresso/55">
                · {t.booking.bestRate[lang]} · {t.booking.noFees[lang]}
              </p>
              <button
                type="submit"
                disabled={sending || sent}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-espresso text-paper text-[13px] uppercase tracking-[0.22em] hover:bg-terracotta transition-colors disabled:opacity-60"
              >
                {sent
                  ? t.bookingForm.success[lang].slice(0, 30) + "…"
                  : sending
                    ? t.bookingForm.sending[lang]
                    : t.bookingForm.submit[lang]}
                {!sent && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </button>
            </div>

            {sent && (
              <div className="mt-6 p-4 bg-cream border border-line rounded-sm flex items-start gap-3">
                <span className="text-terracotta mt-0.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="text-espresso text-sm">{t.bookingForm.success[lang]}</p>
              </div>
            )}
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.22em] text-espresso/55">
        {label}
        {required && <span className="text-terracotta ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}
