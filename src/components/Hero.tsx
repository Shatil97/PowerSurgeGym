import Link from "next/link";
import { MapPin, ArrowDown } from "lucide-react";

interface HeroProps {
  onOpenModal: (planName?: string) => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  const stats = [
    { value: "500+", label: "Active Members" },
    { value: "20+", label: "Modern Equipment" },
    { value: "7AM–11PM", label: "Flexible Hours" },
    { value: "৳1,000", label: "Starting Plan" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-36 pb-24 overflow-hidden">
      {/* Background Image & Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=80"
          alt="PowerSurge Gym Atmosphere"
          className="w-full h-full object-cover brightness-[0.28] contrast-[1.15] saturate-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/70 via-bg-dark/95 to-bg-dark" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary-volt/10 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 relative z-10 w-full">
        <div className="max-w-[840px]">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-volt/10 border border-primary-volt/30 rounded-full text-primary-volt font-bold text-xs md:text-sm mb-7 backdrop-blur-md">
            <MapPin className="w-4 h-4 text-primary-volt" />
            <span>House-377/3, Barek Mollah Mor, 60 Feet Road, Mirpur-2</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.92] tracking-wider uppercase mb-7">
            POWER YOUR BODY.
            <br />
            <span className="text-gradient">STRENGTHEN YOUR LIFE.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-text-muted mb-10 leading-relaxed max-w-[720px]">
            Affordable fitness training with modern equipment, experienced trainers and flexible memberships in Mirpur-2.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-16">
            <button
              onClick={() => onOpenModal("Hero Join")}
              className="px-8 py-4 rounded-xl font-extrabold text-base bg-primary-volt text-bg-dark shadow-volt hover:bg-[#d8ff26] hover:-translate-y-1 transition-all"
            >
              Join Now
            </button>
            <Link
              href="#membership"
              className="px-8 py-4 rounded-xl font-bold text-base bg-white/5 text-white border border-border-subtle backdrop-blur-md hover:bg-white/10 hover:border-border-highlight hover:-translate-y-1 transition-all"
            >
              View Membership
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-9 border-t border-border-subtle">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-bg-card/40 p-4 rounded-xl border border-border-subtle backdrop-blur-md hover:border-border-highlight transition-all"
              >
                <h3 className="font-display text-3xl md:text-4xl text-primary-volt leading-none mb-1">
                  {stat.value}
                </h3>
                <p className="text-xs text-text-muted font-bold uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-text-muted text-[11px] font-bold tracking-widest uppercase animate-bounce z-10">
        <span>Scroll Down</span>
        <ArrowDown className="w-4 h-4 text-primary-volt" />
      </div>
    </section>
  );
}
