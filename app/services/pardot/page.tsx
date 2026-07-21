import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PardotServices from "@/components/sections/services/PardotServices";

export const metadata: Metadata = {
  title: "Pardot Services | Burnt Brains",
  description: "Lifecycle automation and lead scoring tuned to your funnel, not a generic template.",
};

export default function PardotServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <PardotServices />
      </main>
      <Footer />
    </>
  );
}
