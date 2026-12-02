import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ClosingSection from "./sections/ClosingSection";
import Contact from "./sections/Contact";
import Features from "./sections/Features";
import HeroSection from "./sections/HeroSection";
import MetricsSection from "./sections/Metrics";
import Pricing from "./sections/Pricing";
import SalesNavigator from "./sections/SalesNavigator";

function App() {
  return (
    <>
      <Navbar />

      <main className=" relative z-10">
        {/* Hero */}
        <HeroSection />
        <MetricsSection />
        <Features />
        <Pricing />
        <SalesNavigator />
        {/* <FinalCTA /> */}
        <Contact />
        <ClosingSection
          background="/images/closing-bg.webp"
          foreground="/images/closing-mountain.webp"
          logo="/images/getyourleads-logo-white.png"
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
