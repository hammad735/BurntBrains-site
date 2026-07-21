import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Portfolio from "@/components/sections/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Burnt Brains",
  description: "Selected work and case studies from Burnt Brains — Salesforce dashboards, integrations, and analytics builds.",
};

export default function PortfolioPage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <Portfolio />
      </main>
      <Footer />
    </>
  );
}
