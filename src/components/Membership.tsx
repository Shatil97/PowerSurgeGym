import { Check } from "lucide-react";

interface MembershipProps {
  onOpenModal: (planName: string) => void;
}

export default function Membership({ onOpenModal }: MembershipProps) {
  const plans = [
    {
      name: "2 Months Plan",
      badge: null,
      price: "1,000",
      perMonth: "৳500 / mo",
      popular: false,
      features: [
        "Full Strength & Cardio Access",
        "Locker & Shower Facilities",
        "General Trainer Assistance",
      ],
    },
    {
      name: "4 Months Plan",
      badge: "Popular Choice",
      price: "1,500",
      perMonth: "৳375 / mo",
      popular: true,
      features: [
        "All 2-Month Features",
        "Free Workout Orientation",
        "Progress Tracking Support",
      ],
    },
    {
      name: "12 Months Plan",
      badge: "Best Value",
      price: "2,500",
      perMonth: "৳208 / mo",
      popular: false,
      features: [
        "Save ~৳3,500 Yearly!",
        "Full Year VIP Access",
        "Priority Trainer Guidance",
      ],
    },
  ];

  return (
    <section id="membership" className="py-24 relative z-10 bg-bg-surface/30">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-tag">Unbeatable Pricing</div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide uppercase mb-4">
            Choose Your Membership
          </h2>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            No hidden fees, no complicated contracts. Straightforward pricing designed for Mirpur residents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-bg-card rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 shadow-card ${
                plan.popular
                  ? "border-primary-volt shadow-volt lg:-translate-y-4 bg-bg-card/90"
                  : "border-border-subtle hover:border-border-highlight"
              }`}
            >
              {plan.badge && (
                <div
                  className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest ${
                    plan.popular
                      ? "bg-primary-volt text-bg-dark"
                      : "bg-white text-bg-dark"
                  }`}
                >
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 className="text-xl font-extrabold text-white text-center mb-6">
                  {plan.name}
                </h3>

                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-display text-2xl text-primary-volt">৳</span>
                    <span className="font-display text-6xl text-white tracking-tight">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-text-muted mt-1 uppercase tracking-wider">
                    {plan.perMonth}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-text-muted">
                      <div className="w-5 h-5 rounded-full bg-primary-volt/10 border border-primary-volt/30 flex items-center justify-center text-primary-volt shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  onClick={() => onOpenModal(plan.name)}
                  className={`w-full py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all ${
                    plan.popular
                      ? "bg-primary-volt text-bg-dark shadow-volt hover:bg-[#d8ff26]"
                      : "bg-white/5 border border-border-subtle text-white hover:bg-white/10 hover:border-border-highlight"
                  }`}
                >
                  Join Now
                </button>
                <p className="text-center text-[11px] text-text-dim mt-3 font-semibold uppercase tracking-wider">
                  No Hidden Charges
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
