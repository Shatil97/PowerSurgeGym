import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/8801234567890?text=Hi%20PowerSurge%20Gym!%20I'm%20interested%20in%20joining."
      target="_blank"
      rel="noreferrer"
      aria-label="Contact on WhatsApp"
      className="fixed bottom-7 right-7 z-[999] flex items-center gap-2.5 bg-[#ef4444] text-white px-5 py-3 rounded-full font-body font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(239,68,68,0.5)] hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5 fill-white text-primary" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
