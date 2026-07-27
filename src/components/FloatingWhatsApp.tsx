import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/8801904485009?text=Hi%20PowerSurge%20Gym!%20I'm%20interested%20in%20membership."
      target="_blank"
      rel="noreferrer"
      aria-label="Contact on WhatsApp"
      className="fixed bottom-7 right-7 z-[999] flex items-center gap-2.5 bg-[#25D366] text-white px-5 py-3 rounded-full font-extrabold text-sm shadow-[0_10px_25px_rgba(37,211,102,0.4)] hover:scale-105 hover:shadow-[0_15px_35px_rgba(37,211,102,0.6)] transition-all"
    >
      <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
