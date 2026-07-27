"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Zap } from "lucide-react";

interface NavbarProps {
  onOpenModal: (planName?: string) => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Why Us", href: "#why" },
    { name: "Services", href: "#goals" },
    { name: "About", href: "#about" },
    { name: "Membership", href: "#membership" },
    { name: "Gallery", href: "#gallery" },
    { name: "Trainers", href: "#trainers" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-350 ${
        scrolled
          ? "py-3.5 bg-bg-dark/90 backdrop-blur-md border-b border-border-subtle shadow-lg"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-3 font-display text-3xl tracking-wide text-white">
          <div className="w-9.5 h-9.5 bg-primary-volt rounded-sm flex items-center justify-center text-bg-dark font-extrabold text-xl -skew-x-12 shadow-volt">
            <Zap className="w-5 h-5 fill-bg-dark text-bg-dark" />
          </div>
          <div className="leading-none">
            POWER<span className="text-primary-volt">SURGE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setActiveSection(link.href.replace("#", ""))}
              className={`text-sm font-bold transition-colors ${
                activeSection === link.href.replace("#", "")
                  ? "text-primary-volt"
                  : "text-text-muted hover:text-primary-volt"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions & Status Pill */}
        <div className="hidden lg:flex items-center gap-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-surface/80 border border-border-subtle text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10B981] pulse-green" />
            <span>Open Today • 7AM-11PM</span>
          </div>

          <a
            href="tel:+8801904485009"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md font-bold text-xs bg-white/5 text-white border border-border-subtle backdrop-blur-md hover:bg-white/10 hover:border-border-highlight transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-primary-volt" />
            Call Now
          </a>

          <button
            onClick={() => onOpenModal("General Inquiry")}
            className="px-5 py-2 rounded-md font-extrabold text-xs bg-primary-volt text-bg-dark shadow-volt hover:bg-[#d8ff26] hover:-translate-y-0.5 transition-all"
          >
            Join Today
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 bg-white/5 border border-border-subtle rounded-md text-white"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-bg-surface border-b border-border-subtle py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveSection(link.href.replace("#", ""));
                setMobileOpen(false);
              }}
              className="text-base font-bold text-text-muted hover:text-primary-volt"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4 border-t border-border-subtle">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenModal("Mobile Join");
              }}
              className="w-full py-3 rounded-md font-extrabold text-sm bg-primary-volt text-bg-dark text-center"
            >
              Join Today
            </button>
            <a
              href="tel:+8801904485009"
              className="w-full py-3 rounded-md font-bold text-sm bg-white/5 text-white border border-border-subtle text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-primary-volt" />
              +880 1904-485009
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
