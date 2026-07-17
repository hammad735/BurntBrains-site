import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import OurClients from "@/components/sections/OurClients";
import Testimonials from "@/components/sections/Testimonials";
import OurTeam from "@/components/sections/OurTeam";
import ContactUs from "@/components/sections/ContactUs";

export default function Home() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <Hero />
        <Services />
        <OurClients />
        <Testimonials />
        <OurTeam />
        <ContactUs />
      </main>
    </>
  );
}
