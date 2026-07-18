import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HubspotServices from "@/components/sections/services/HubspotServices";

export const metadata: Metadata = {
  title: "HubSpot Services | Burnt Brains",
  description: "HubSpot integrations, CRM optimization, reporting, and ongoing support built around your funnel.",
};

export default function HubspotServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <HubspotServices />
      </main>
      <Footer />
    </>
  );
}
