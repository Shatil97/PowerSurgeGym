import { Facebook, Instagram } from "lucide-react";

export default function Trainers() {
  const trainers = [
    {
      name: "Tanvir Ahmed",
      specialty: "Bodybuilding & Strength",
      experience: "6+ Years Experience",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Nusrat Jahan",
      specialty: "Weight Loss & Toning",
      experience: "4+ Years Experience",
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Rahat Chowdhury",
      specialty: "Functional & Cardio",
      experience: "5+ Years Experience",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section id="trainers" className="py-24 relative z-10 bg-bg-surface/50 border-t border-border-subtle">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-tag">Expert Coaches</div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide uppercase mb-4">
            Meet Our Trainers
          </h2>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Dedicated fitness professionals passionate about helping you achieve your personal best safely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, idx) => (
            <div
              key={idx}
              className="bg-bg-card rounded-3xl overflow-hidden border border-border-subtle hover:border-border-highlight hover:-translate-y-2 transition-all shadow-card group"
            >
              <div className="h-80 overflow-hidden relative">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent opacity-80" />
              </div>

              <div className="p-7">
                <h3 className="font-display text-3xl text-white tracking-wide mb-1">
                  {trainer.name}
                </h3>
                <p className="text-primary-volt text-xs font-extrabold uppercase tracking-wider mb-2">
                  {trainer.specialty}
                </p>
                <p className="text-text-muted text-sm mb-6">
                  {trainer.experience}
                </p>

                <div className="flex gap-3 pt-4 border-t border-border-subtle">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:bg-primary-volt hover:text-bg-dark transition-all"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:bg-primary-volt hover:text-bg-dark transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
