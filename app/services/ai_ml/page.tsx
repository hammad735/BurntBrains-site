import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiMlServices from "@/components/sections/services/AiMlServices";

export const metadata: Metadata = {
  title: "AI & ML Services | Burnt Brains",
  description: "Applied machine learning and LLM tooling built around a real workflow, not a demo.",
};

export default function AiMlServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <AiMlServices />
      </main>
      <Footer />
    </>
  );
}
