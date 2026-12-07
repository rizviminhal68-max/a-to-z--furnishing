import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import BeforeAfterGallery from "./components/BeforeAfterGallery";
import WorkProcess from "./components/WorkProcess";
import ServiceAreas from "./components/ServiceAreas";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import ContactForm from "./components/ContactForm";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-20 rounded-lg bg-orange px-4 py-2 text-sm font-bold text-navy-900 shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <BeforeAfterGallery />
        <WorkProcess />
        <ServiceAreas />
        <Testimonials />
        <FAQ />
        <ContactForm />
        <FinalCTA />
      </main>

      <Footer />
      <FloatingCTA />
    </>
  );
}
