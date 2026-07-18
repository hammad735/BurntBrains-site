import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RailsServices from "@/components/sections/services/RailsServices";

export const metadata: Metadata = {
  title: "Ruby on Rails Services | Burnt Brains",
  description: "Battle-tested backends for products that need to ship reliably and scale predictably.",
};

export default function RailsServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <RailsServices />
      </main>
      <Footer />
    </>
  );
}
