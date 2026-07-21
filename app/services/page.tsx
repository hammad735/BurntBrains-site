import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicesOverview from "@/components/sections/ServicesOverview";

export const metadata: Metadata = {
  title: "Services | Burnt Brains",
  description: "CRM systems, custom software, and the integrations that hold it together — Salesforce, HubSpot, Rails, MERN, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <ServicesOverview />
      </main>
      <Footer />
    </>
  );
}
