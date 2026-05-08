"use client";

import { useLang } from "./LanguageProvider";

export function Marquee() {
  const { lang } = useLang();
  const items =
    lang === "tr"
      ? [
          "Boğaz manzarası",
          "El yapımı kahvaltı",
          "Misafir memnuniyeti 9.2",
          "Vapur iskelesine 6 dakika",
          "Butik 12 oda",
          "Ev sahibi sıcaklığı",
          "Çay her zaman taze",
          "Kadıköy'ün kalbinde",
        ]
      : [
          "Bosphorus views",
          "Handmade breakfast",
          "Guest score 9.2",
          "6 minutes to ferries",
          "12 boutique rooms",
          "Hosts who care",
          "Tea always fresh",
          "Heart of Kadıköy",
        ];

  const dup = [...items, ...items, ...items];

  return (
    <section
      aria-hidden
      className="bg-espresso text-paper border-y border-paper/10 overflow-hidden"
    >
      <div className="flex marquee-track py-5 whitespace-nowrap">
        {dup.map((it, i) => (
          <span
            key={i}
            className="display-italic text-3xl md:text-5xl px-8 flex items-center gap-8 text-paper/85"
          >
            {it}
            <span className="text-terracotta text-2xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
