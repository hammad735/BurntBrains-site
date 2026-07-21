import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MulesoftServices from "@/components/sections/services/MulesoftServices";

export const metadata: Metadata = {
  title: "MuleSoft Services | Burnt Brains",
  description: "Integration layers that connect the systems of record without turning into another system to babysit.",
};

export default function MulesoftServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <MulesoftServices />
      </main>
      <Footer />
    </>
  );
}
