import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
// import IntroQuote from "@/components/IntroQuote";
import About from "@/components/About";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      {/* <IntroQuote /> */}
      <About />
      <Services/>
    </main>
  );
}