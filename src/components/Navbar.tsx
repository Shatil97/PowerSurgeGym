"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenModal: (planName?: string) => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Membership", href: "#membership" },
    { name: "Services", href: "#services" },
    { name: "Trainers", href: "#trainers" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-surface/90 backdrop-blur-md shadow-lg border-b border-outline-variant py-4" : "bg-surface/80 backdrop-blur-md border-b border-outline-variant py-4"
      }`}
    >
      <div className="flex justify-between items-center px-4 sm:px-10 max-w-container-max mx-auto w-full">
        {/* Brand Logo */}
        <Link href="#" className="font-headline text-2xl sm:text-3xl font-bold text-primary uppercase italic tracking-tighter">
          PowerSurge Gym
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "") || "home";
            const isActive = activeSection === sectionId;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(sectionId)}
                className={`font-body text-sm transition-colors ${
                  isActive
                    ? "text-primary energy-bar-active font-semibold"
                    : "text-on-surface hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex gap-4 items-center">
          <a
            href="tel:+8801234567890"
            className="px-6 py-2 border border-on-surface text-on-surface font-body text-xs uppercase tracking-wider font-semibold rounded-xl hover:border-primary hover:text-primary transition-all active:scale-95 flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Now
          </a>
          <button
            onClick={() => onOpenModal("General Inquiry")}
            className="px-6 py-2 bg-primary-container text-white font-body text-xs uppercase tracking-wider font-bold rounded-xl red-glow-hover active:scale-95 transition-all"
          >
            Join Today
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 border border-outline-variant rounded-xl text-on-surface"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-6 h-6 text-primary" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-outline-variant p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveSection(link.href.replace("#", "") || "home");
                setMobileOpen(false);
              }}
              className="font-body text-base text-on-surface hover:text-primary font-semibold"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenModal("Mobile Join");
              }}
              className="w-full py-3 bg-primary-container text-white font-body text-xs uppercase font-bold rounded-xl text-center red-glow-hover"
            >
              Join Today
            </button>
            <a
              href="tel:+8801234567890"
              className="w-full py-3 border border-on-surface text-on-surface font-body text-xs uppercase font-semibold rounded-xl text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-primary" />
              +880 1234-567890
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
