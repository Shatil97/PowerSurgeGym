"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Transformations from "@/components/Transformations";
import Membership from "@/components/Membership";
import Gallery from "@/components/Gallery";
import Trainers from "@/components/Trainers";
import Steps from "@/components/Steps";
import ContactLocation from "@/components/ContactLocation";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import JoinModal from "@/components/JoinModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>();

  const handleOpenModal = (planName?: string) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-background text-on-surface relative overflow-x-hidden">
      <Navbar onOpenModal={handleOpenModal} />
      <Hero onOpenModal={handleOpenModal} />
      <WhyUs />
      <About onOpenModal={handleOpenModal} />
      <Transformations />
      <Membership onOpenModal={handleOpenModal} />
      <Gallery onOpenModal={handleOpenModal} />
      <Trainers />
      <Steps />
      <ContactLocation />
      <FAQ />
      <FinalCTA onOpenModal={handleOpenModal} />
      <Footer />

      <JoinModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPlan={selectedPlan}
      />
      <FloatingWhatsApp />
    </main>
  );
}
