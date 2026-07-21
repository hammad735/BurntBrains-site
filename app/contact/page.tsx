import type { Metadata } from "next";
import CosmicDustScene from "@/components/cosmic-dust/CosmicDustSceneLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactUs from "@/components/sections/ContactUs";

export const metadata: Metadata = {
  title: "Contact Us | Burnt Brains",
  description: "Tell us about your project and we'll get back to you.",
};

export default function ContactPage() {
  return (
    <>
      <CosmicDustScene />
      <Navbar />
      <main id="content">
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
