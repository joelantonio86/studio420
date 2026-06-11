import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Contact } from "@/components/Contact";
import { Courses } from "@/components/Courses";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Starfield } from "@/components/Starfield";
import { Videos } from "@/components/Videos";

export default function Home() {
  return (
    <>
      <Starfield />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Videos />
        <Courses />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
