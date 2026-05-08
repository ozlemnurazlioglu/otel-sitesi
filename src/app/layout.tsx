import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Viva Rooms Hotel — Kadıköy, İstanbul",
  description:
    "Kadıköy'ün kalbinde butik konaklama. Osmanağa Mahallesi'nde, Boğaz'a yürüme mesafesinde sıcak ve modern bir ev.",
  metadataBase: new URL("https://www.vivaroomshotel.com"),
  openGraph: {
    title: "Viva Rooms Hotel — Kadıköy",
    description:
      "Boutique stay in the heart of Kadıköy. Walk to the Bosphorus, ferries, tea gardens and the city's best food.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
