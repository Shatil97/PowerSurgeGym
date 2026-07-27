import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Affordable Membership",
    "Spacious Gym Area",
    "Clean & Hygienic",
    "Professional Support",
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Wrapper */}
          <div className="relative group">
            <div className="relative h-[420px] sm:h-[500px] rounded-3xl overflow-hidden border border-border-subtle shadow-card">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=80"
                alt="Inside PowerSurge Gym"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
            </div>

            {/* Badge overlay */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-bg-surface border border-border-highlight p-5 rounded-2xl shadow-volt backdrop-blur-md">
              <h4 className="font-display text-2xl text-primary-volt tracking-wide leading-none">
                MIRPUR-2
              </h4>
              <p className="text-xs font-bold text-text-muted uppercase tracking-wider">
                Fitness Hub
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="section-tag">About Us</div>
            <h2 className="font-display text-4xl sm:text-6xl tracking-wide uppercase mb-6 leading-tight">
              About PowerSurge
            </h2>
            <p className="text-text-muted text-base sm:text-lg mb-8 leading-relaxed">
              PowerSurge Gym & Health Club provides a welcoming environment where anyone—from complete beginners to experienced athletes—can train confidently with modern equipment and professional guidance.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-volt shrink-0" />
                  <span className="text-sm font-bold text-white">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-extrabold text-sm bg-primary-volt text-bg-dark shadow-volt hover:bg-[#d8ff26] hover:-translate-y-1 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
