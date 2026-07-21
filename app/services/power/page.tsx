import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PowerServices from "@/components/sections/services/PowerServices";

export const metadata: Metadata = {
  title: "Power Platform Services | Burnt Brains",
  description: "Low-code apps, flows, and dashboards that give internal teams real leverage.",
};

export default function PowerServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <PowerServices />
      </main>
      <Footer />
    </>
  );
}
