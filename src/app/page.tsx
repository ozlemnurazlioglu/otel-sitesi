import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Marquee } from "@/components/Marquee";
import { Rooms } from "@/components/Rooms";
import { Amenities } from "@/components/Amenities";
import { Gallery } from "@/components/Gallery";
import { Experiences } from "@/components/Experiences";
import { Location } from "@/components/Location";
import { BookingForm } from "@/components/BookingForm";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Marquee />
        <Rooms />
        <Amenities />
        <Gallery />
        <Experiences />
        <Location />
        <BookingForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
