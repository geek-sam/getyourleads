import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Contact from "./sections/Contact";
import Features from "./sections/Features";
import FinalCTA from "./sections/FinalCTA";
import Hero from "./sections/Hero";
import MetricsSection from "./sections/Metrics";
import Pricing from "./sections/Pricing";
import SalesNavigator from "./sections/SalesNavigator";

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <Hero />
        {/* Metrics */}
        <MetricsSection />
        {/* Features */}
        <Features />
        {/* Pricing */}
        <Pricing />
        <SalesNavigator />
        {/* CTA */}
        <FinalCTA />
        {/* Contact */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
