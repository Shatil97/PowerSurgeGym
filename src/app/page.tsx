"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import Programs from "@/components/Programs";
import About from "@/components/About";
import Membership from "@/components/Membership";
import Gallery from "@/components/Gallery";
import Trainers from "@/components/Trainers";
import ContactLocation from "@/components/ContactLocation";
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
    <main className="min-h-screen bg-bg-dark text-text-main relative overflow-x-hidden">
      <Navbar onOpenModal={handleOpenModal} />
      <Hero onOpenModal={handleOpenModal} />
      <WhyUs />
      <Programs onOpenModal={handleOpenModal} />
      <About />
      <Membership onOpenModal={handleOpenModal} />
      <Gallery onOpenModal={handleOpenModal} />
      <Trainers />
      <ContactLocation />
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
