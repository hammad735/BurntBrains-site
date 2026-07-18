import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SalesforceServices from "@/components/sections/services/SalesforceServices";

export const metadata: Metadata = {
  title: "Salesforce Services | Burnt Brains",
  description: "CRM builds, org migrations, and Lightning implementations tailored to how your teams actually sell.",
};

export default function SalesforceServicePage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <SalesforceServices />
      </main>
      <Footer />
    </>
  );
}
