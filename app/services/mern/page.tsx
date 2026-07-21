import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MernServices from "@/components/sections/services/MernServices";

export const metadata: Metadata = {
  title: "MERN Stack Services | Burnt Brains",
  description: "Custom web apps built on Mongo, Express, React, and Node for teams who need to move fast.",
};

export default function MernServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <MernServices />
      </main>
      <Footer />
    </>
  );
}
