import { Dumbbell, Award, CreditCard, Clock, MapPin, Users } from "lucide-react";

export default function WhyUs() {
  const features = [
    {
      icon: <Dumbbell className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />,
      title: "Modern Equipment",
      description: "State-of-the-art machinery sourced from global leaders in biomechanical fitness.",
    },
    {
      icon: <Award className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />,
      title: "Experienced Trainers",
      description: "Certified professionals dedicated to optimizing your performance and safety.",
    },
    {
      icon: <CreditCard className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />,
      title: "Budget Friendly",
      description: "Premium fitness access at a fraction of the cost. No hidden fees, just pure iron.",
    },
    {
      icon: <Clock className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />,
      title: "Long Opening Hours",
      description: "Open from 7AM to 11PM to fit into your high-velocity lifestyle and schedule.",
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />,
      title: "Convenient Location",
      description: "Heart of Mirpur-2, easily accessible from all major residential blocks.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />,
      title: "Friendly Community",
      description: "Join a brotherhood of intensity. We grow stronger together every single day.",
    },
  ];

  return (
    <section className="py-20 bg-surface-container-lowest px-4 sm:px-10" id="services">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold uppercase italic border-l-4 border-primary pl-4 text-white">
            Why Choose PowerSurge Gym?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 bg-surface-container border border-outline-variant rounded-xl hover:border-primary transition-all group"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="font-headline text-xl font-bold mb-2 text-white uppercase italic">
                {feature.title}
              </h3>
              <p className="font-body text-on-surface-variant text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
