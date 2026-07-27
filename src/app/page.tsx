"use client";

import { useState, useEffect } from "react";
import JoinModal from "@/components/JoinModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenModal = (planName?: string) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* 1. HEADER */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 py-stack-md border-b border-outline-variant ${
          scrolled ? "bg-black/95 backdrop-blur-md" : "bg-surface/80 backdrop-blur-md"
        }`}
      >
        <div className="flex justify-between items-center px-4 sm:px-margin-desktop py-stack-md w-full max-w-container-max mx-auto">
          <a href="#" className="font-headline-lg text-2xl sm:text-headline-lg font-bold text-primary uppercase italic tracking-tighter">
            PowerSurge Gym
          </a>

          <nav className="hidden md:flex gap-8 items-center">
            <a className="font-body-md text-body-md text-primary energy-bar-active font-medium" href="#">
              Home
            </a>
            <a className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors" href="#about">
              About
            </a>
            <a className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors" href="#membership">
              Membership
            </a>
            <a className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors" href="#services">
              Services
            </a>
            <a className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors" href="#trainers">
              Trainers
            </a>
            <a className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors" href="#testimonials">
              Reviews
            </a>
            <a className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors" href="#contact">
              Contact
            </a>
          </nav>

          <div className="flex gap-4 items-center">
            <a
              href="tel:+8801234567890"
              className="hidden lg:block px-6 py-2 border border-on-surface text-on-surface font-label-sm uppercase rounded-xl hover:border-primary hover:text-primary transition-all active:scale-95 text-center"
            >
              Call Now
            </a>
            <button
              onClick={() => handleOpenModal("General Activation")}
              className="px-6 py-2 bg-primary-container text-white font-label-sm uppercase rounded-xl red-glow-hover active:scale-95 transition-all"
            >
              Join Today
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-on-surface border border-outline-variant rounded-xl"
              aria-label="Toggle navigation"
            >
              <span className="material-symbols-outlined">{mobileMenuOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-surface border-b border-outline-variant p-6 flex flex-col gap-4">
            <a onClick={() => setMobileMenuOpen(false)} className="font-body-md text-on-surface hover:text-primary" href="#">Home</a>
            <a onClick={() => setMobileMenuOpen(false)} className="font-body-md text-on-surface hover:text-primary" href="#about">About</a>
            <a onClick={() => setMobileMenuOpen(false)} className="font-body-md text-on-surface hover:text-primary" href="#membership">Membership</a>
            <a onClick={() => setMobileMenuOpen(false)} className="font-body-md text-on-surface hover:text-primary" href="#services">Services</a>
            <a onClick={() => setMobileMenuOpen(false)} className="font-body-md text-on-surface hover:text-primary" href="#trainers">Trainers</a>
            <a onClick={() => setMobileMenuOpen(false)} className="font-body-md text-on-surface hover:text-primary" href="#testimonials">Reviews</a>
            <a onClick={() => setMobileMenuOpen(false)} className="font-body-md text-on-surface hover:text-primary" href="#contact">Contact</a>
            <a href="tel:+8801234567890" className="w-full text-center px-6 py-3 border border-on-surface text-on-surface uppercase font-label-sm rounded-xl">Call Now</a>
          </nav>
        )}
      </header>

      <main className="pt-20">
        {/* 2. HERO */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent z-10" />
            <img
              className="w-full h-full object-cover"
              data-alt="A high-energy, cinematic shot of a modern industrial gym interior in Mirpur-2, featuring high-end chrome weight machines and red LED accent lighting."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1-esCE8xtoRQibrKexPutFWDP6iPbHsgkyMOBOTuwLuSXhLtZx3gkmBRpQtG0xCafUbVnrqZYbSZjjIvYgPyLpfwDqgz8LVHehWvppQRKeMu3uU-QSB22s3R_lTWHCYHgv1llUnpKFc0M3LDhvzGDFgvQMQonG6k4XAmsy9u9fhGlmCICdPjyclJ7vQBTzS5luk8XN1UVqQtjWzHv1CHX1G70onPJw6UTlCjpXs857blPASZ82aiCprOnZZBaSv4l9wAZnvT0gZGj"
              alt="PowerSurge Gym Atmosphere"
            />
          </div>

          <div className="relative z-20 px-4 sm:px-margin-desktop max-w-container-max mx-auto w-full">
            <div className="max-w-2xl space-y-stack-lg">
              <h1 className="font-headline-xl text-3xl sm:text-5xl md:text-headline-xl text-white uppercase italic">
                Power Your Body.<br />
                <span className="text-primary">Strengthen Your Life.</span>
              </h1>

              <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                Affordable fitness training with modern equipment, experienced trainers and flexible memberships in Mirpur-2.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => handleOpenModal("Hero Join Now")}
                  className="px-8 py-4 bg-primary-container text-white font-label-sm uppercase text-lg rounded-xl red-glow-hover transition-all"
                >
                  Join Now
                </button>
                <a
                  href="#membership"
                  className="px-8 py-4 border border-white text-white font-label-sm uppercase text-lg rounded-xl hover:bg-white hover:text-black transition-all text-center inline-block"
                >
                  View Membership
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter pt-12 border-t border-outline-variant/30">
                <div>
                  <p className="text-primary font-bold text-2xl">500+</p>
                  <p className="text-on-surface-variant text-xs uppercase tracking-widest">Members</p>
                </div>
                <div>
                  <p className="text-primary font-bold text-2xl">20+</p>
                  <p className="text-on-surface-variant text-xs uppercase tracking-widest">Equipment</p>
                </div>
                <div>
                  <p className="text-primary font-bold text-2xl">7AM-11PM</p>
                  <p className="text-on-surface-variant text-xs uppercase tracking-widest">Hours</p>
                </div>
                <div>
                  <p className="text-primary font-bold text-2xl">Affordable</p>
                  <p className="text-on-surface-variant text-xs uppercase tracking-widest">Plans</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHY POWERSURGE */}
        <section className="py-stack-lg bg-surface-container-lowest px-4 sm:px-margin-desktop" id="services">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <h2 className="font-headline-lg text-2xl sm:text-headline-lg uppercase italic border-l-4 border-primary pl-4 text-white">
                Why Choose PowerSurge Gym?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 bg-surface-container border border-outline-variant rounded-xl hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform block">
                  fitness_center
                </span>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-2 uppercase italic text-white">
                  Modern Equipment
                </h3>
                <p className="text-on-surface-variant text-sm">
                  State-of-the-art machinery sourced from global leaders in biomechanical fitness.
                </p>
              </div>

              <div className="p-8 bg-surface-container border border-outline-variant rounded-xl hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform block">
                  workspace_premium
                </span>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-2 uppercase italic text-white">
                  Experienced Trainers
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Certified professionals dedicated to optimizing your performance and safety.
                </p>
              </div>

              <div className="p-8 bg-surface-container border border-outline-variant rounded-xl hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform block">
                  payments
                </span>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-2 uppercase italic text-white">
                  Budget Friendly
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Premium fitness access at a fraction of the cost. No hidden fees, just pure iron.
                </p>
              </div>

              <div className="p-8 bg-surface-container border border-outline-variant rounded-xl hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform block">
                  schedule
                </span>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-2 uppercase italic text-white">
                  Long Opening Hours
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Open from 7AM to 11PM to fit into your high-velocity lifestyle and schedule.
                </p>
              </div>

              <div className="p-8 bg-surface-container border border-outline-variant rounded-xl hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform block">
                  location_on
                </span>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-2 uppercase italic text-white">
                  Convenient Location
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Heart of Mirpur-2, easily accessible from all major residential blocks.
                </p>
              </div>

              <div className="p-8 bg-surface-container border border-outline-variant rounded-xl hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform block">
                  groups
                </span>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-2 uppercase italic text-white">
                  Friendly Community
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Join a brotherhood of intensity. We grow stronger together every single day.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. ABOUT US */}
        <section className="py-stack-lg bg-surface-container-low px-4 sm:px-margin-desktop overflow-hidden" id="about">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary" />
              <img
                className="w-full aspect-square object-cover border border-outline-variant grayscale hover:grayscale-0 transition-all duration-500 rounded-xl"
                data-alt="A wide-angle, symmetrical shot of the PowerSurge Gym interior in Mirpur-2."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfp0cBtYYajjkhuvTqf3mpq9UXThfllWmJPC_KzDayOS5TfVZ6kzB3nximdZvgNsds1NorClK41uImm6w0IZXu9sJWBi32vVUYPM-t8rYoLNYpXVxTmV5m_xpRzJ3ZE92C9Tmnc6uF1Rfa_5eV1DrRJwn7ndXan_KYTSm07rvzh8FOah76d3EjYblFD_g_2taeY_Ei_l7GQ5AVpYXLrLMattzIKj-PMvlbwiba2Vtciy6pnzYz13SGBtPCbhvxbmmwVWK4F5zxmkIJ"
                alt="Inside PowerSurge Gym"
              />
            </div>
            <div className="space-y-stack-md">
              <h2 className="font-headline-lg text-2xl sm:text-headline-lg uppercase italic text-white">
                About PowerSurge
              </h2>
              <p className="font-body-md text-on-surface-variant leading-relaxed">
                Born from the need for a no-nonsense, high-performance training ground in Mirpur-2, PowerSurge Gym is more than just a fitness center. We are a dedicated ecosystem for physical transformation, blending modern technical expertise with a gritty commitment to results.
              </p>
              <ul className="space-y-4 py-4">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  <span className="font-body-md">Affordable Membership tiers for everyone</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  <span className="font-body-md">Spacious 4000+ sq ft Gym Floor</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  <span className="font-body-md">Surgically Clean Training Environment</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  <span className="font-body-md">Professional High-Performance Support</span>
                </li>
              </ul>
              <button
                onClick={() => handleOpenModal("About Learn More")}
                className="px-8 py-3 bg-surface border border-outline-variant text-on-surface font-label-sm uppercase rounded-xl hover:border-primary transition-all"
              >
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* 4. TRANSFORMATION STORIES */}
        <section className="py-stack-lg px-4 sm:px-margin-desktop bg-background" id="testimonials">
          <div className="max-w-container-max mx-auto">
            <h2 className="font-headline-lg text-2xl sm:text-headline-lg text-primary uppercase italic mb-12 text-center">
              Transformation Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {/* Card 1: Alex Rivera */}
              <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden hover:border-primary transition-all group">
                <div className="aspect-video overflow-hidden">
                  <img
                    alt="Alex Rivera Transformation"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida/AP1WRLthjAVbBWdMR_E-SNELIqX-S7HgAIKCgcHUwfISC_5mvB4ea2oq6xZeC2wrcqfEwrKPiYwMuSPA_drwa8mgRQtD5KLu-mdF9B2-XbgQYerIkgjsBKMJp7J91-joAgbWvmUt6pxGUhaMjxQndxGn4na3zqEvyGyt9JD7hhj8-AOdUxODFf8bolAxi3X8aj_KPDEsBZrgnWVZQexocRc8D0CXThJBO1Y7hc1qztV_35zxmtS3Ij9PR33EBNFT"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-white uppercase italic">
                    Alex Rivera
                  </h3>
                  <p className="text-primary font-bold text-xs uppercase tracking-widest">
                    Muscle Definition
                  </p>
                  <p className="text-on-surface-variant text-sm">
                    Lost 12kg and gained significant muscle definition in 4 months.
                  </p>
                </div>
              </div>

              {/* Card 2: Sarah Jenkins */}
              <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden hover:border-primary transition-all group">
                <div className="aspect-video overflow-hidden">
                  <img
                    alt="Sarah Jenkins Transformation"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida/AP1WRLt_qJLMG3Y7Ed13lnQCJsRsZaOgSj_IRuq2JV0vIvbkoQW1y5u5Y88JQOoAJlBMmjIg__u9343Q-OlPuT30sq-XNlDLfHfMzRJMRjqS6TDsgeeeP7kE_wzYxfMYCX0XeQ3d-5rorcbooUIzHRRAjm5rMeNFONeTURDtCExztTBi6bH5w2XAuUR9REsRhfLJqYz0AarUyeXsRp0tuSF2IVQzs1i324OOAcxbvM7iS8lHarCpMLoXou-hHBSn"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-white uppercase italic">
                    Sarah Jenkins
                  </h3>
                  <p className="text-primary font-bold text-xs uppercase tracking-widest">
                    Toned Physique
                  </p>
                  <p className="text-on-surface-variant text-sm">
                    Achieved a toned physique and increased core strength by 40%.
                  </p>
                </div>
              </div>

              {/* Card 3: Michael Chen */}
              <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden hover:border-primary transition-all group">
                <div className="aspect-video overflow-hidden">
                  <img
                    alt="Michael Chen Transformation"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida/AP1WRLvG-GgFyw7V09lGDQ4ocY2njIjT7TEeIoMGtH7fzXfAwjHQnx5QIPj6MRKYpbR8CywUnkbVD-Sv3F7V1j7BceCEfB6HNZLNgZw1nEpiyFn8SY1bZ0ggwV1zd8lxahnqcmtBqnniyPVsUOj6Slke-72R8lhJxHq0GqF2UlVqmHSaRX7bEIqZnVsMr7kFF_LHLQ0QPYbT-h5Lu6LAd2Q9ISor8PGCNGqkRaca3gn_mjKpQcs9of5YhsJ037M"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-white uppercase italic">
                    Michael Chen
                  </h3>
                  <p className="text-primary font-bold text-xs uppercase tracking-widest">
                    Weight Loss
                  </p>
                  <p className="text-on-surface-variant text-sm">
                    Dramatic weight loss of 25kg through consistent functional training.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. MEMBERSHIP PLANS */}
        <section className="py-stack-lg px-4 sm:px-margin-desktop bg-surface" id="membership">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-headline-lg text-2xl sm:text-headline-lg uppercase italic mb-4 text-white">
                Choose Your Membership
              </h2>
              <p className="text-on-surface-variant">Simple, transparent pricing. No contracts, no shortcuts.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* 2 Months */}
              <div className="p-10 bg-surface-container border border-outline-variant rounded-xl flex flex-col items-center text-center transition-all hover:scale-[1.02]">
                <p className="font-label-sm text-on-surface-variant uppercase mb-6">Standard Access</p>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-4 text-white italic">2 Months</h3>
                <div className="flex items-baseline mb-8">
                  <span className="text-2xl font-bold">৳</span>
                  <span className="text-6xl font-black text-white italic">1000</span>
                </div>
                <ul className="space-y-3 mb-10 text-on-surface-variant text-sm w-full">
                  <li className="border-b border-outline-variant/30 pb-2">Full Gym Access</li>
                  <li className="border-b border-outline-variant/30 pb-2">Locker Facilities</li>
                  <li className="pb-2">Orientation Session</li>
                </ul>
                <button
                  onClick={() => handleOpenModal("2 Months Plan")}
                  className="w-full py-4 border border-on-surface text-on-surface uppercase font-label-sm rounded-xl hover:bg-on-surface hover:text-black transition-all"
                >
                  Join Now
                </button>
              </div>

              {/* 4 Months (Popular) */}
              <div className="p-10 bg-surface-container border-2 border-primary rounded-xl flex flex-col items-center text-center relative transition-all hover:scale-[1.05] red-glow-hover">
                <div className="absolute -top-4 bg-primary text-black font-bold px-4 py-1 uppercase text-xs tracking-tighter rounded-full">
                  Popular Choice
                </div>
                <p className="font-label-sm text-primary uppercase mb-6">Extended Progress</p>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-4 text-white italic">4 Months</h3>
                <div className="flex items-baseline mb-8">
                  <span className="text-2xl font-bold">৳</span>
                  <span className="text-6xl font-black text-white italic">1500</span>
                </div>
                <ul className="space-y-3 mb-10 text-on-surface-variant text-sm w-full">
                  <li className="border-b border-outline-variant/30 pb-2">Full Gym Access</li>
                  <li className="border-b border-outline-variant/30 pb-2">Locker & Showers</li>
                  <li className="border-b border-outline-variant/30 pb-2">1 Personal Session</li>
                  <li className="pb-2">Diet Consultation</li>
                </ul>
                <button
                  onClick={() => handleOpenModal("4 Months Plan")}
                  className="w-full py-4 bg-primary-container text-white uppercase font-label-sm rounded-xl transition-all active:scale-95"
                >
                  Join Now
                </button>
              </div>

              {/* 12 Months (Best Value) */}
              <div className="p-10 bg-surface-container border border-outline-variant rounded-xl flex flex-col items-center text-center transition-all hover:scale-[1.02]">
                <p className="font-label-sm text-on-surface-variant uppercase mb-6">Elite Commitment</p>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile mb-4 text-white italic">12 Months</h3>
                <div className="flex items-baseline mb-8">
                  <span className="text-2xl font-bold">৳</span>
                  <span className="text-6xl font-black text-white italic">2500</span>
                </div>
                <p className="text-xs text-primary font-bold uppercase mb-8">Best Value</p>
                <ul className="space-y-3 mb-10 text-on-surface-variant text-sm w-full">
                  <li className="border-b border-outline-variant/30 pb-2">24/7 Support Entry</li>
                  <li className="border-b border-outline-variant/30 pb-2">Full Locker Service</li>
                  <li className="border-b border-outline-variant/30 pb-2">Free Guest Passes</li>
                  <li className="pb-2">Advanced Transformation Plan</li>
                </ul>
                <button
                  onClick={() => handleOpenModal("12 Months Plan")}
                  className="w-full py-4 border border-on-surface text-on-surface uppercase font-label-sm rounded-xl hover:bg-on-surface hover:text-black transition-all"
                >
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. GYM GALLERY */}
        <section className="py-stack-lg bg-surface-container-lowest px-4 sm:px-margin-desktop" id="gallery">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
              <h2 className="font-headline-lg text-2xl sm:text-headline-lg uppercase italic text-white">
                Inside PowerSurge
              </h2>
              <button
                onClick={() => handleOpenModal("Full Gallery View")}
                className="px-8 py-3 border border-outline-variant text-on-surface uppercase font-label-sm rounded-xl hover:border-primary transition-all"
              >
                View Full Gallery
              </button>
            </div>
            <div className="bento-grid">
              <div className="col-span-12 md:col-span-8 h-80 overflow-hidden border border-outline-variant rounded-xl">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  data-alt="Panoramic shot of the main weightlifting arena at PowerSurge Gym."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPmx48U-9tem7bAsnkcliiRdKazKiXecih3dem_9XMKxOlY2W-NJBPt2HsqB7kThH855vzTdUH1br-xqS1wqkXZXzZ3qWHLHZbY9c-WxuJhHm4kItbA0wtVPD6fchInk0xB140r7eY2t-tYZtii7tHif55_URAOSjcXSOvbiD2iAiZ0QgN1gmEaRdljE7bpgr9URtDkVgz_A7OuF6zwB_nU71K1gtn_BwPZrYGxVAjmBpS8hDTuEy0GUuOcExnaRaKlsRJaMgo-79b"
                  alt="Weightlifting arena"
                />
              </div>
              <div className="col-span-12 md:col-span-4 h-80 overflow-hidden border border-outline-variant rounded-xl">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  data-alt="Close up of high-end cardio machines."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6t84MH1MUWnyDOUVUfwfDZDjacX9rp6GIAayF8KswA6TdO8FOLpvXZ2G83PlpiE9s8g6XCpXTpOlhk8uQbrjGm7v2aZ40r8GbIkZgQsluF49FAX2Ho7dxPBFJDVuuQDa6MqGW6XkAY-p0fJdRSmQXooJL5HQL_v3me0mcckSbduJYR0Q0dkjVcHFyioOotlpqvOttM1rN_CcSc2DEAFWrhD4kgC5ztBfz2ezAl5-BxfRCAqXuAJwghvVpRG7DO6-V3RNVPt1qEt48"
                  alt="Cardio machines"
                />
              </div>
              <div className="col-span-12 md:col-span-4 h-64 overflow-hidden border border-outline-variant rounded-xl">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  data-alt="A focused gym member training with heavy iron dumbbells."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTBDKvbj3IeT-W4Wd11laEtlBkN9SQqNNPmgjIFWRsq0ORf8Nle6tGri5_xqDc1iwpGX4A_Q75-DIgQwAjlJc7W3XaxnEQV7Bq5NsYx3_XFl9No2gddnduQFd3U34fyJijHTmJHdHMBX-ZK-CjUQFDW_0u1FwYytaCajEWr67ZLbANglGX9RX7dUAnoK7fKXb8zurfKQlFhteBP6VAoM4YLYBtUOy5yEziuIyN6UToI7U1kNopolAEmgIXznyJGnSmDt4VspTeDKRh"
                  alt="Dumbbell training"
                />
              </div>
              <div className="col-span-12 md:col-span-4 h-64 overflow-hidden border border-outline-variant rounded-xl">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  data-alt="The reception area of PowerSurge Gym."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMz2L8kklwjMHrKM4nfo3nTO8jiPxWlj-vncfMtrntaRzr3thwD_A6wCDJdirBvC0NW4XhwyaNYn6x259foJjZBYYtp8_ha4zvtMu5Q8bLKjfN1UnpzTxOu-gwOU5Esc20NiCg2hTkic97DGvBEivviV1FycBXRHp5kvCScyntL5LXQmrBPuDbBrPNYUN5D4r0k1WyQqC6qFiu-ltSWK0aEdAlFQPJBuEEnELQK31ggXcFn1Vm7ZVqBPaZT6XMMaOfadfkJ5r9mdOl"
                  alt="Reception area"
                />
              </div>
              <div className="col-span-12 md:col-span-4 h-64 overflow-hidden border border-outline-variant rounded-xl">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  data-alt="Heavy squat racks and olympic barbells in a dedicated strength zone."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGfbtt8TiTuAQilhGGa7MWYYpMo6zL9FlibIlUzYPLvwgVvRfev4Jy9PQWw-IwI-uq2Zm1SWtylVHYTI0EROcEKaBVp4RV3lKjvy5ycCMF1efEgazahYUvvgJ8XX0DCrvkOeO-I0Vm9imQsx9qywqWlQfEXmqs7q0vwtPCm5Bh6oZZmMXRPHl0Tkg4Lef1cUNhkhIgM8TUt9xJj6vPyH9kr26LC15UjPC1otFOgATAZFtfuYw01AtU50z7eBZ_fE0N_Xn5we2GW0Kv"
                  alt="Squat racks and olympic barbells"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 8. TRAINERS */}
        <section className="py-stack-lg px-4 sm:px-margin-desktop" id="trainers">
          <div className="max-w-container-max mx-auto text-center">
            <h2 className="font-headline-lg text-2xl sm:text-headline-lg uppercase italic mb-16 text-white">
              Meet Our Trainers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter">
              <div className="space-y-4 group">
                <div className="aspect-[3/4] bg-surface-container overflow-hidden border border-outline-variant rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    data-alt="Rifat Ahmed - Strength Coach"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkOWghDelTuAiRiEiDfcNnlALX9_V146_z-9KKk1nwT_0omYBmaGBuk3lv6WDJxE6KLTeSAxrmKWWdII7iZhx2toDxSyTqr6u_82mKKeZds45oKMRYLkXFGaorrXfj_Rf3LxGYYmzvfk_sPpl_hHVWGpKN2L2MGOY307mIJhmP3VgqvkIQ4drydN2DCJvWOd79LKXUZki8owHfpgkJ2pDxkwStwUFSYzU-PHJ18Fu3C6cCX7XtFqGabqTqJlnXAcVPXSbchJI3BkhF"
                    alt="Rifat Ahmed"
                  />
                </div>
                <div>
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile uppercase italic text-white">
                    Rifat Ahmed
                  </h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">Strength Coach</p>
                  <p className="text-on-surface-variant text-xs mt-1">8+ Years Experience</p>
                </div>
                <div className="flex justify-center gap-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">qr_code_2</span>
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">photo_camera</span>
                </div>
              </div>

              <div className="space-y-4 group">
                <div className="aspect-[3/4] bg-surface-container overflow-hidden border border-outline-variant rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    data-alt="Sultana Kamal - Fat Loss Expert"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqs6L_zEpOrXtWfMseR1wpO0wiWPvLdLTjY0eOcJixLO1HlKyxDUUqd7EyLkJ5wkjdKlXeWDG6q4pn0Sb7kqyNRZJB_KiByNex2u0LMzJIbXTXYZn2Wn17IifsS6JQJDuuNHObTZgCfMnElP4eDD9ttlgMzxDOqKDOPlnZxbFasj5KvZTMKNLfVTKXrnZJnjVQOljSqcENSif1lUsqRNpcowDJ352qlBuW_Dri5nG0ZNkCUlJ6W4GzXbOI9Cb55xdL7y7M5Dh2ur5P"
                    alt="Sultana Kamal"
                  />
                </div>
                <div>
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile uppercase italic text-white">
                    Sultana Kamal
                  </h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">Fat Loss Expert</p>
                  <p className="text-on-surface-variant text-xs mt-1">5+ Years Experience</p>
                </div>
                <div className="flex justify-center gap-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">qr_code_2</span>
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">photo_camera</span>
                </div>
              </div>

              <div className="space-y-4 group">
                <div className="aspect-[3/4] bg-surface-container overflow-hidden border border-outline-variant rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    data-alt="Asif Khan - Hypertrophy Specialist"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVqbRyeRQfSHjhIFl0EwNNyl0T3a0ytZ0zMyB4DiNqq8kgkki06oil6nT8SXWBz26YRck0C5-CZgS8w68BOE7BToAvZ7K0PF9jfWBVn-Vs9P06w6DWJgagk2qNzXiMyAr_LcK82eJm2DjBAQWbys3Fxb5EsvdnIMo3snFYj7Y8mRaqFs_ubcW19wnNAr4LZWx615WQ1GPwel6ixPII-JqDAcmPfeUTDXrMKmbeJA5Wh9CXEsnpmlEaE3XPLeUU2x8G6iLkthrD3b3V"
                    alt="Asif Khan"
                  />
                </div>
                <div>
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile uppercase italic text-white">
                    Asif Khan
                  </h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">Hypertrophy Specialist</p>
                  <p className="text-on-surface-variant text-xs mt-1">10+ Years Experience</p>
                </div>
                <div className="flex justify-center gap-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">qr_code_2</span>
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">photo_camera</span>
                </div>
              </div>

              <div className="space-y-4 group">
                <div className="aspect-[3/4] bg-surface-container overflow-hidden border border-outline-variant rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    data-alt="Tanvir Hossain - HIIT Coach"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCm_ZE6SmZYkEbSfFZUFr6hmPNkm6FSbujlkYG8NhBlpVY5hnMDcB7R5V9hMo4Gu5OFsUzVawak0-U5dW2VW-DFiXRioipYeNSfwIMGqAj54oQM_0DnEw7hqnGU3wZVlstSg1HvoTfzpaD4BqG5N4XC3H2tWp5KuUDAbrEc8DUfAsT5cUozhwObgWufugXa0cUq3Q9KGI0OAl6t-81khpnYtrEPFA9l8zNHLMLp8kJwytgM0pjeHH1qhTNKTSi0BCbd-lRcHC-fDQnf"
                    alt="Tanvir Hossain"
                  />
                </div>
                <div>
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile uppercase italic text-white">
                    Tanvir Hossain
                  </h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">HIIT Coach</p>
                  <p className="text-on-surface-variant text-xs mt-1">6+ Years Experience</p>
                </div>
                <div className="flex justify-center gap-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">qr_code_2</span>
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-primary">photo_camera</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. HOW IT WORKS */}
        <section className="py-stack-lg bg-surface-container-lowest px-4 sm:px-margin-desktop">
          <div className="max-w-container-max mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant -z-0" />

              <div className="relative z-10 bg-surface-container-lowest p-6 text-center rounded-xl border border-outline-variant/30">
                <div className="w-16 h-16 bg-primary-container text-white flex items-center justify-center font-bold text-2xl mb-6 mx-auto italic rounded-xl">
                  01
                </div>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile uppercase mb-2 text-white italic">
                  Choose Plan
                </h3>
                <p className="text-on-surface-variant text-sm">Select the membership that fits your mission.</p>
              </div>

              <div className="relative z-10 bg-surface-container-lowest p-6 text-center rounded-xl border border-outline-variant/30">
                <div className="w-16 h-16 bg-primary-container text-white flex items-center justify-center font-bold text-2xl mb-6 mx-auto italic rounded-xl">
                  02
                </div>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile uppercase mb-2 text-white italic">
                  Visit Gym
                </h3>
                <p className="text-on-surface-variant text-sm">Come to Mirpur-2 for your activation.</p>
              </div>

              <div className="relative z-10 bg-surface-container-lowest p-6 text-center rounded-xl border border-outline-variant/30">
                <div className="w-16 h-16 bg-primary-container text-white flex items-center justify-center font-bold text-2xl mb-6 mx-auto italic rounded-xl">
                  03
                </div>
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile uppercase mb-2 text-white italic">
                  Start Training
                </h3>
                <p className="text-on-surface-variant text-sm">Execute your routine and see results.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 11. LOCATION */}
        <section className="py-stack-lg px-4 sm:px-margin-desktop bg-surface-container-lowest" id="contact">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="h-[450px] bg-surface-container border border-outline-variant relative overflow-hidden rounded-xl">
              <div
                className="w-full h-full bg-cover bg-center"
                data-location="Mirpur-2, Dhaka"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA_UELBb-xyt3V5sXpWZfhKQytFkj3MmsfvCOubCNUOK4ujRsWEBy2e37ta1nNlE0MrgUqCpdHv-lcklDy2q0KDhyAk5Ki509M2ambqoCKupA65pVwT-aVcDivTsJjjWhT4LUiOF7TyYDgjKJWxg7TL51Y4k-rwBvuzIJJKCSqffPcQfQods_v-LBtwPcRceaTmvDXlBvDYCkRa3ApnB-v_Ao6tLulQnsOXYF8XucBXJ0FmbiGzaqZksxsQpcUW9wPnFD2yVlCTD8iY')",
                }}
              >
                <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
              </div>
              <div className="absolute bottom-6 left-6 p-4 bg-black/80 backdrop-blur-md border border-primary/50 rounded-lg">
                <p className="font-bold text-primary">PowerSurge Gym HQ</p>
                <p className="text-xs text-on-surface-variant">Mirpur-2, Dhaka, Bangladesh</p>
              </div>
            </div>

            <div className="space-y-stack-md flex flex-col justify-center">
              <h2 className="font-headline-lg text-2xl sm:text-headline-lg uppercase italic mb-6 text-white">
                Locate Intensity
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                  <div>
                    <p className="font-bold uppercase text-xs tracking-widest text-on-surface-variant">Address</p>
                    <p className="font-body-md">Road 4, Block C, Mirpur-2 (Near Stadium), Dhaka</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary">schedule</span>
                  <div>
                    <p className="font-bold uppercase text-xs tracking-widest text-on-surface-variant">Operating Hours</p>
                    <p className="font-body-md">Mon - Sun: 7:00 AM – 11:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary">call</span>
                  <div>
                    <p className="font-bold uppercase text-xs tracking-widest text-on-surface-variant">Phone</p>
                    <p className="font-body-md">+880 1234-567890</p>
                  </div>
                </div>
              </div>
              <div className="pt-8">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 bg-primary-container text-white font-label-sm uppercase rounded-xl red-glow-hover inline-flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">directions</span> Get Directions
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 12. FAQ */}
        <section className="py-stack-lg px-4 sm:px-margin-desktop">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-headline-lg text-2xl sm:text-headline-lg uppercase italic text-center mb-12 text-white">
              Frequently Asked
            </h2>
            <div className="space-y-4">
              <details className="group bg-surface-container border border-outline-variant rounded-xl" open>
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                  <span className="font-bold uppercase italic tracking-tighter text-white">Do beginners join?</span>
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-on-surface-variant text-sm leading-relaxed">
                  Absolutely. 60% of our new members are beginners. We provide an initial orientation to ensure you use the equipment safely and effectively.
                </div>
              </details>

              <details className="group bg-surface-container border border-outline-variant rounded-xl">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                  <span className="font-bold uppercase italic tracking-tighter text-white">Are trainers available?</span>
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-on-surface-variant text-sm leading-relaxed">
                  Our floor trainers are always present to help with form. We also offer dedicated one-on-one personal training for high-performance results.
                </div>
              </details>

              <details className="group bg-surface-container border border-outline-variant rounded-xl">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                  <span className="font-bold uppercase italic tracking-tighter text-white">Is there parking?</span>
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-on-surface-variant text-sm leading-relaxed">
                  Yes, we have designated secure bike and car parking spaces available for all members directly in front of the facility.
                </div>
              </details>

              <details className="group bg-surface-container border border-outline-variant rounded-xl">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                  <span className="font-bold uppercase italic tracking-tighter text-white">Can women join?</span>
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="px-6 pb-6 text-on-surface-variant text-sm leading-relaxed">
                  Yes, PowerSurge is a co-ed gym with a respectful, professional environment. We have dedicated female trainers and changing rooms.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* 13. FINAL CTA */}
        <section className="relative py-32 px-4 sm:px-margin-desktop overflow-hidden text-center">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-black/70 z-10" />
            <img
              className="w-full h-full object-cover grayscale brightness-50"
              data-alt="High-energy gym action shot."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuABW8QmoljhQN1-P4GDZP0Lhuu6YFsuTqq_69iuFfJ4kv95brO3_nA8tF3n9MQT-eB6D_IZxV_g-PLu4_Vkq2y4glX17cdkuQhCatnxsQdVoQvKV7eVFekEG1z76_NmTgZXJ2R-Azm29nvdMmF-B7NiAhLU2MSOWfM1xr2HVuMGucG0SbqaJo1lJdoVaOk6PXU9XGdopNnGISu4exy3GffEYtgJ3QpPz4fqZI_4rcT0eMgZtfla9Hdn358aLE1kvKjkr48_LvV2iFEL"
              alt="High-energy gym action shot"
            />
          </div>
          <div className="relative z-20 max-w-2xl mx-auto space-y-8">
            <h2 className="font-headline-xl text-3xl sm:text-headline-xl text-white uppercase italic">
              Ready To Become Stronger?
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Join PowerSurge Today and start your high-performance evolution in Mirpur-2.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-8">
              <button
                onClick={() => handleOpenModal("Final CTA Join")}
                className="px-12 py-5 bg-primary-container text-white font-label-sm uppercase text-xl rounded-xl red-glow-hover transition-all active:scale-95"
              >
                Join Now
              </button>
              <a
                href="tel:+8801234567890"
                className="px-12 py-5 border border-white text-white font-label-sm uppercase text-xl rounded-xl hover:bg-white hover:text-black transition-all text-center inline-block"
              >
                Call Us
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 14. FOOTER */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-4 sm:px-margin-desktop py-stack-lg max-w-container-max mx-auto">
          <div className="space-y-6">
            <div className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary italic uppercase">
              PowerSurge Gym
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Engineered for Intensity. The premier training destination in Mirpur-2 for those who demand real progress.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 border border-outline-variant flex items-center justify-center rounded-xl hover:border-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-sm">qr_code_2</span>
              </a>
              <a className="w-10 h-10 border border-outline-variant flex items-center justify-center rounded-xl hover:border-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-sm">photo_camera</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest text-primary mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-on-surface-variant">
              <li><a className="hover:text-primary transition-colors" href="#">Home</a></li>
              <li><a className="hover:text-primary transition-colors" href="#about">About Us</a></li>
              <li><a className="hover:text-primary transition-colors" href="#membership">Membership</a></li>
              <li><a className="hover:text-primary transition-colors" href="#trainers">Our Trainers</a></li>
              <li><a className="hover:text-primary transition-colors" href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest text-primary mb-6">Operating Hours</h4>
            <ul className="space-y-3 text-sm text-on-surface-variant">
              <li className="flex justify-between"><span>Mon - Sat:</span> <span>7AM - 11PM</span></li>
              <li className="flex justify-between"><span>Sunday:</span> <span>7AM - 11PM</span></li>
              <li className="pt-4 text-xs italic">Open during all public holidays.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest text-primary mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-on-surface-variant">
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                <span>Road 4, Block C, Mirpur-2, Dhaka</span>
              </li>
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-primary text-sm">call</span>
                <span>+880 1234-567890</span>
              </li>
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-primary text-sm">mail</span>
                <span>info@powersurgegym.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="px-4 sm:px-margin-desktop py-6 border-t border-outline-variant/30 text-center text-xs text-on-surface-variant uppercase tracking-widest">
          © 2024 PowerSurge Gym. Engineered for Intensity.
        </div>
      </footer>

      {/* Interactivity Modals */}
      <JoinModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPlan={selectedPlan}
      />
      <FloatingWhatsApp />
    </div>
  );
}
