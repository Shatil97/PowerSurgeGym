import { Dumbbell, Users, DollarSign, Clock, MapPin, ShieldCheck } from "lucide-react";

export default function WhyUs() {
  const features = [
    {
      icon: <Dumbbell className="w-6 h-6 text-primary-volt" />,
      title: "Modern Equipment",
      description: "State-of-the-art strength and cardio machinery maintained for optimal workout safety and targeted performance.",
    },
    {
      icon: <Users className="w-6 h-6 text-primary-volt" />,
      title: "Experienced Trainers",
      description: "Certified, friendly fitness coaches providing personalized workout advice and form guidance for every level.",
    },
    {
      icon: <DollarSign className="w-6 h-6 text-primary-volt" />,
      title: "Budget Friendly",
      description: "The most affordable membership packages in Mirpur-2 with zero compromise on gym quality or hygiene.",
    },
    {
      icon: <Clock className="w-6 h-6 text-primary-volt" />,
      title: "Long Opening Hours",
      description: "Open daily from 7:00 AM to 11:00 PM (Fridays 5 PM - 10 PM) so you can train around your busy schedule.",
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary-volt" />,
      title: "Convenient Mirpur Location",
      description: "Prime 60 Feet Road location right at Barek Mollah Mor, making your daily workout routine easily accessible.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary-volt" />,
      title: "Friendly Community",
      description: "A non-intimidating, clean, and motivating space designed for beginners, regulars, men and women alike.",
    },
  ];

  return (
    <section id="why" className="py-24 relative z-10">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-14">
          <div className="section-tag">Why PowerSurge</div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide uppercase mb-4">
            Why Choose PowerSurge Gym?
          </h2>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            We provide everything you need to reach your peak performance in a welcoming and supportive community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-bg-card p-8 rounded-2xl border border-border-subtle hover:border-border-highlight hover:-translate-y-2 transition-all shadow-card group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-volt/10 border border-primary-volt/25 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-volt/20 transition-all">
                {feature.icon}
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-white">
                {feature.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
