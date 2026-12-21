import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Rooms from "./components/Rooms";
import Amenities from "./components/Amenities";
import Beaches from "./components/Beaches";
import Nearby from "./components/Nearby";
import Footer from "./components/Footer";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import Reviews from "./components/Reviews";
export default function Home() {
  return (
    <main className="w-full bg-sand font-body text-navy">
      <div className="relative">
        <Navbar />
        <Hero />
      </div>
      <About />
      {/* <Gallery /> */}
      <Rooms />
      <Amenities />
      <Beaches />
      <Nearby />
      <Reviews />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
