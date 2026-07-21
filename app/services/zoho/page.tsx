import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ZohoServices from "@/components/sections/services/ZohoServices";

export const metadata: Metadata = {
  title: "Zoho Services | Burnt Brains",
  description: "End-to-end Zoho suite configuration for lean teams that need everything connected.",
};

export default function ZohoServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <ZohoServices />
      </main>
      <Footer />
    </>
  );
}
