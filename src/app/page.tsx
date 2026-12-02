import About from "~/components/About";
import Footer from "~/components/Footer";
import Hero from "~/components/Hero";
import ServicesBoard from "~/components/ServicesBoard";
import StackMarquee from "~/components/StackMarquee";
import WorkCarousel from "~/components/WorkCarousel";

export default function Home() {
  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <StackMarquee />
        <ServicesBoard />
        <WorkCarousel />
        <About />
      </main>
      <Footer />
    </>
  );
}
