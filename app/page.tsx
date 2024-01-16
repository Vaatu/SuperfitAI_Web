import Nav from "@/components/ui/Nav";
import Hero from "@/components/landing/Hero";
import Hero2 from "@/components/landing/Hero2";
import Features from "@/components/landing/Features";
import Steps from "@/components/landing/Steps";
import Ratings from "@/components/landing/Ratings";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <>
      <div className="mx-auto max-w-7xl rounded-3xl px-3 sm:px-6">
        <Nav />
        <Hero />
        <Hero2 />
        <Features />
        <Steps />
        <Ratings />
        <Pricing />
        <FAQ />
      </div>
      <Footer />
    </>
  );
}
