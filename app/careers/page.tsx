import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CareersOverview from "@/components/sections/CareersOverview";

export const metadata: Metadata = {
  title: "Careers | Burnt Brains",
  description: "Join Burnt Brains — a small team shipping Salesforce, custom software, and integrations for real clients.",
};

export default function CareersPage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <CareersOverview />
      </main>
      <Footer />
    </>
  );
}
