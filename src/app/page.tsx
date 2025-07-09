import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Values from "@/components/Values";
import Cardinals from "@/components/Cardinals";
import Events from "@/components/Events";
import QuoteOfTheDay from "@/components/QuoteOfTheDay";
import Footer from "@/components/Footer";
import JoinCommunity from "@/components/JoinCommunity";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <QuoteOfTheDay />
      <About />
      <Values />
      <Cardinals />
      <JoinCommunity />
      <Events />
      <Footer />
    </div>
  );
}
