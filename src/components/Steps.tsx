export default function Steps() {
  const steps = [
    {
      num: "01",
      title: "Choose Plan",
      description: "Select the membership that fits your mission.",
    },
    {
      num: "02",
      title: "Visit Gym",
      description: "Visit our location for your activation.",
    },
    {
      num: "03",
      title: "Start Training",
      description: "Execute your routine and see results.",
    },
  ];

  return (
    <section className="py-20 bg-surface-container-lowest px-4 sm:px-10">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant -z-0" />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative z-10 bg-surface-container-lowest p-6 text-center rounded-xl border border-outline-variant/30"
            >
              <div className="w-16 h-16 bg-primary-container text-white flex items-center justify-center font-headline font-bold text-2xl mb-6 mx-auto italic rounded-xl shadow-lg">
                {step.num}
              </div>
              <h3 className="font-headline text-xl font-bold uppercase italic text-white mb-2">
                {step.title}
              </h3>
              <p className="font-body text-on-surface-variant text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
