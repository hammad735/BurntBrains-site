import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TeamPage from "@/components/sections/TeamPage";

export const metadata: Metadata = {
  title: "Our Team | Burnt Brains",
  description: "The people behind Burnt Brains.",
};

export default function TeamRoutePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <TeamPage />
      </main>
      <Footer />
    </>
  );
}
