import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import About from "./components/About";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import OptionalServices from "./components/OptionalServices";
import HowWeWork from "./components/HowWeWork";
import WhyChoose from "./components/WhyChoose";
import Portfolio from "./components/Portfolio";
import Included from "./components/Included";
import Pricing from "./components/Pricing";
import AddOns from "./components/AddOns";
import CostEstimator from "./components/CostEstimator";
import Maintenance from "./components/Maintenance";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/ui/AnimatedBackground";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <div className="relative min-h-screen font-sans text-slate-200">
      <AnimatedBackground />
      <Navbar />

      <main>
        <Hero />
        <TrustedBy />
        <About />
        <Services />
        <OptionalServices />
        <TechStack />
        <HowWeWork />
        <WhyChoose />
        <Portfolio />
        <Stats />
        <Included />
        <Pricing />
        <AddOns />
        <CostEstimator />
        <Maintenance />
        <Testimonials />
        <FAQ />
        <Contact />
        <CTA />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
