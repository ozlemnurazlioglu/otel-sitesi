"use client";

import { useMemo, useState } from "react";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/content";

function todayISO(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function BookingBar() {
  const { lang } = useLang();
  const [checkin, setCheckin] = useState(todayISO(1));
  const [checkout, setCheckout] = useState(todayISO(3));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  const nights = useMemo(() => {
    const a = new Date(checkin);
    const b = new Date(checkout);
    const ms = b.getTime() - a.getTime();
    return Math.max(1, Math.round(ms / 86400000));
  }, [checkin, checkout]);

  return (
    <form
      action="#book"
      className="bg-paper/95 backdrop-blur-md border border-line shadow-[0_30px_80px_-30px_rgba(28,16,8,0.45)] rounded-2xl md:rounded-full px-5 md:px-3 md:pl-8 py-4 md:py-3 grid grid-cols-2 md:flex md:items-center gap-4 md:gap-2"
    >
      <Field label={t.booking.checkin[lang]}>
        <input
          type="date"
          value={checkin}
          min={todayISO(0)}
          onChange={(e) => setCheckin(e.target.value)}
          className="bg-transparent text-espresso text-base font-medium focus:outline-none w-full"
        />
      </Field>

      <span className="hidden md:block w-px h-10 bg-line" aria-hidden />

      <Field label={`${t.booking.checkout[lang]} · ${nights} ${lang === "tr" ? "gece" : "nights"}`}>
        <input
          type="date"
          value={checkout}
          min={checkin}
          onChange={(e) => setCheckout(e.target.value)}
          className="bg-transparent text-espresso text-base font-medium focus:outline-none w-full"
        />
      </Field>

      <span className="hidden md:block w-px h-10 bg-line" aria-hidden />

      <Field label={t.booking.guests[lang]}>
        <select
          value={`${adults}-${children}`}
          onChange={(e) => {
            const [a, c] = e.target.value.split("-").map(Number);
            setAdults(a);
            setChildren(c);
          }}
          className="bg-transparent text-espresso text-base font-medium focus:outline-none cursor-pointer w-full"
        >
          {[1, 2, 3, 4].flatMap((a) =>
            [0, 1, 2].map((c) => (
              <option key={`${a}-${c}`} value={`${a}-${c}`}>
                {a} {t.booking.adults[lang].toLowerCase()}
                {c > 0 ? `, ${c} ${t.booking.children[lang].toLowerCase()}` : ""}
              </option>
            )),
          )}
        </select>
      </Field>

      <span className="hidden md:block w-px h-10 bg-line" aria-hidden />

      <Field label={t.booking.rooms[lang]}>
        <select
          value={rooms}
          onChange={(e) => setRooms(Number(e.target.value))}
          className="bg-transparent text-espresso text-base font-medium focus:outline-none cursor-pointer w-full"
        >
          {[1, 2, 3].map((r) => (
            <option key={r} value={r}>
              {r} {t.booking.rooms[lang].toLowerCase()}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        className="col-span-2 md:col-span-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-espresso text-paper text-[13px] uppercase tracking-[0.2em] hover:bg-terracotta transition-colors md:ml-auto"
      >
        {t.booking.search[lang]}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>

      <div className="col-span-2 md:hidden flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-espresso/60 pt-1">
        <span>· {t.booking.bestRate[lang]}</span>
        <span>· {t.booking.noFees[lang]}</span>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex-1 px-2 md:px-4 py-2 cursor-text block min-w-0">
      <div className="text-[10px] uppercase tracking-[0.22em] text-espresso/60 mb-1">{label}</div>
      <div className="min-w-0">{children}</div>
    </label>
  );
}
