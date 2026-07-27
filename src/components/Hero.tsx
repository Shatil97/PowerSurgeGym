import Link from "next/link";

interface HeroProps {
  onOpenModal: (planName?: string) => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Cinematic dark background image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent z-10" />
        <img
          className="w-full h-full object-cover filter brightness-[0.4] contrast-125"
          alt="PowerSurge Gym Interior"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1-esCE8xtoRQibrKexPutFWDP6iPbHsgkyMOBOTuwLuSXhLtZx3gkmBRpQtG0xCafUbVnrqZYbSZjjIvYgPyLpfwDqgz8LVHehWvppQRKeMu3uU-QSB22s3R_lTWHCYHgv1llUnpKFc0M3LDhvzGDFgvQMQonG6k4XAmsy9u9fhGlmCICdPjyclJ7vQBTzS5luk8XN1UVqQtjWzHv1CHX1G70onPJw6UTlCjpXs857blPASZ82aiCprOnZZBaSv4l9wAZnvT0gZGj"
        />
      </div>

      <div className="relative z-20 px-4 sm:px-10 max-w-container-max mx-auto w-full">
        <div className="max-w-2xl space-y-8">
          <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-bold text-white uppercase italic leading-[1.05] tracking-tight">
            Power Your Body.<br />
            <span className="text-primary">Strengthen Your Life.</span>
          </h1>

          <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-lg leading-relaxed">
            Affordable fitness training with modern equipment, experienced trainers and flexible memberships in Mirpur-2.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => onOpenModal("Hero Join")}
              className="px-8 py-4 bg-primary-container text-white font-body text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded-xl red-glow-hover transition-all active:scale-95"
            >
              Join Now
            </button>
            <Link
              href="#membership"
              className="px-8 py-4 border border-white text-white font-body text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl hover:bg-white hover:text-black transition-all active:scale-95"
            >
              View Membership
            </Link>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-outline-variant/30">
            <div>
              <p className="text-primary font-headline font-bold text-3xl">500+</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mt-1">Members</p>
            </div>
            <div>
              <p className="text-primary font-headline font-bold text-3xl">20+</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mt-1">Equipment</p>
            </div>
            <div>
              <p className="text-primary font-headline font-bold text-3xl">7AM-11PM</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mt-1">Hours</p>
            </div>
            <div>
              <p className="text-primary font-headline font-bold text-3xl">Affordable</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mt-1">Plans</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
