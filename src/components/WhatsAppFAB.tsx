"use client";

import { HOTEL } from "@/lib/content";
import { useLang } from "./LanguageProvider";

export function WhatsAppFAB() {
  const { lang } = useLang();
  return (
    <a
      href={HOTEL.whatsapp}
      target="_blank"
      rel="noreferrer noopener"
      className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-40 group"
      aria-label="WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
      <span className="relative flex items-center gap-3 pl-4 pr-5 py-3 rounded-full bg-[#25D366] text-white shadow-[0_15px_40px_-10px_rgba(0,0,0,0.5)] hover:bg-[#1DA851] transition-colors">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.93 11.93 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.06 21.7h-.01a9.79 9.79 0 0 1-4.99-1.37l-.36-.21-3.76.98 1.01-3.66-.23-.38a9.78 9.78 0 0 1-1.5-5.16c0-5.4 4.4-9.8 9.83-9.8 2.62 0 5.08 1.02 6.93 2.87a9.74 9.74 0 0 1 2.87 6.94c0 5.4-4.4 9.79-9.79 9.79zm5.66-7.34c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.21.31-.8 1-.98 1.2-.18.21-.36.23-.67.08-.31-.16-1.32-.49-2.51-1.55-.93-.83-1.55-1.85-1.73-2.16-.18-.31-.02-.48.13-.63.14-.14.31-.36.46-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.7-1.69-.96-2.31-.25-.6-.51-.52-.7-.53-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.62s1.13 3.04 1.29 3.25c.16.21 2.22 3.4 5.39 4.76.75.32 1.34.51 1.79.66.75.24 1.43.21 1.97.13.6-.09 1.83-.74 2.09-1.46.26-.72.26-1.34.18-1.46-.08-.13-.28-.21-.59-.36z" />
        </svg>
        <span className="text-sm font-medium hidden md:inline">
          {lang === "tr" ? "WhatsApp" : "WhatsApp"}
        </span>
      </span>
    </a>
  );
}
