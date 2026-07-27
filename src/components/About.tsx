import { CheckCircle } from "lucide-react";

interface AboutProps {
  onOpenModal: (planName?: string) => void;
}

export default function About({ onOpenModal }: AboutProps) {
  const points = [
    "Affordable Membership tiers for everyone",
    "Spacious 4000+ sq ft Gym Floor",
    "Surgically Clean Training Environment",
    "Professional High-Performance Support",
  ];

  return (
    <section className="py-20 bg-surface-container-low px-4 sm:px-10 overflow-hidden" id="about">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        {/* Image Frame with Corner Brackets */}
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary pointer-events-none z-10" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary pointer-events-none z-10" />
          <img
            className="w-full aspect-square object-cover border border-outline-variant grayscale hover:grayscale-0 transition-all duration-500 rounded-xl"
            alt="PowerSurge Gym Floor Mirpur-2"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfp0cBtYYajjkhuvTqf3mpq9UXThfllWmJPC_KzDayOS5TfVZ6kzB3nximdZvgNsds1NorClK41uImm6w0IZXu9sJWBi32vVUYPM-t8rYoLNYpXVxTmV5m_xpRzJ3ZE92C9Tmnc6uF1Rfa_5eV1DrRJwn7ndXan_KYTSm07rvzh8FOah76d3EjYblFD_g_2taeY_Ei_l7GQ5AVpYXLrLMattzIKj-PMvlbwiba2Vtciy6pnzYz13SGBtPCbhvxbmmwVWK4F5zxmkIJ"
          />
        </div>

        {/* Content */}
        <div className="space-y-6">
          <h2 className="font-headline text-3xl sm:text-5xl font-bold uppercase italic text-white leading-tight">
            About PowerSurge
          </h2>
          <p className="font-body text-base text-on-surface-variant leading-relaxed">
            Born from the need for a no-nonsense, high-performance training ground in Mirpur-2, PowerSurge Gym is more than just a fitness center. We are a dedicated ecosystem for physical transformation, blending modern technical expertise with a gritty commitment to results.
          </p>

          <ul className="space-y-4 py-2">
            {points.map((point, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body text-sm sm:text-base text-on-surface">{point}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => onOpenModal("About Learn More")}
            className="px-8 py-3 bg-surface border border-outline-variant text-on-surface font-body text-xs font-bold uppercase tracking-wider rounded-xl hover:border-primary transition-all"
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
