import About from "@/components/home/About";
import Amenities from "@/components/home/Amenities";
import Contact from "@/components/home/Contact";
import Footer from "@/components/home/Footer";
import Hero from "@/components/home/Hero";
import HouseModels from "@/components/home/HouseModels";
import Navbar from "@/components/home/Navbar";
import NearbyFacilities from "@/components/home/NearbyFacilities";
import SiteLocation from "@/components/home/SiteLocation";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-[var(--color-cream-100)] text-[var(--color-forest-900)]">
        <Hero />
        <About />
        <HouseModels />
        <Amenities />
        <SiteLocation />
        <NearbyFacilities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
