import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Impact from "@/components/sections/Impact";
import OurClients from "@/components/sections/OurClients";
import Testimonials from "@/components/sections/Testimonials";
import OurTeam from "@/components/sections/OurTeam";
import Certifications from "@/components/sections/Certifications";
import ContactUs from "@/components/sections/ContactUs";

export default function Home() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <Hero />
        <Services />
        <Impact />
        <OurClients />
        <Testimonials />
        <OurTeam />
        <Certifications />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
