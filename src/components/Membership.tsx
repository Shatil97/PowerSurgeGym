interface MembershipProps {
  onOpenModal: (planName: string) => void;
}

export default function Membership({ onOpenModal }: MembershipProps) {
  return (
    <section className="py-20 px-4 sm:px-10 bg-surface" id="membership">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-5xl font-bold uppercase italic mb-4 text-white">
            Choose Your Membership
          </h2>
          <p className="font-body text-on-surface-variant text-base">
            Simple, transparent pricing. No contracts, no shortcuts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* 2 Months */}
          <div className="p-10 bg-surface-container border border-outline-variant rounded-xl flex flex-col items-center text-center transition-all hover:scale-[1.02]">
            <p className="font-body text-xs font-semibold text-on-surface-variant uppercase tracking-widest mb-6">
              Standard Access
            </p>
            <h3 className="font-headline text-2xl font-bold uppercase italic text-white mb-4">
              2 Months
            </h3>
            <div className="flex items-baseline mb-8">
              <span className="text-2xl font-bold text-white">৳</span>
              <span className="text-6xl font-black text-white italic font-headline">1000</span>
            </div>
            <ul className="space-y-3 mb-10 text-on-surface-variant text-sm w-full font-body">
              <li className="border-b border-outline-variant/30 pb-2">Full Gym Access</li>
              <li className="border-b border-outline-variant/30 pb-2">Locker Facilities</li>
              <li className="pb-2">Orientation Session</li>
            </ul>
            <button
              onClick={() => onOpenModal("2 Months Plan")}
              className="w-full py-4 border border-on-surface text-on-surface uppercase font-body text-xs font-bold tracking-wider rounded-xl hover:bg-on-surface hover:text-black transition-all"
            >
              Join Now
            </button>
          </div>

          {/* 4 Months (Popular Choice) */}
          <div className="p-10 bg-surface-container border-2 border-primary rounded-xl flex flex-col items-center text-center relative transition-all hover:scale-[1.05] red-glow-hover">
            <div className="absolute -top-4 bg-primary text-black font-bold px-4 py-1 uppercase text-xs tracking-tighter rounded-full">
              Popular Choice
            </div>
            <p className="font-body text-xs font-semibold text-primary uppercase tracking-widest mb-6">
              Extended Progress
            </p>
            <h3 className="font-headline text-2xl font-bold uppercase italic text-white mb-4">
              4 Months
            </h3>
            <div className="flex items-baseline mb-8">
              <span className="text-2xl font-bold text-white">৳</span>
              <span className="text-6xl font-black text-white italic font-headline">1500</span>
            </div>
            <ul className="space-y-3 mb-10 text-on-surface-variant text-sm w-full font-body">
              <li className="border-b border-outline-variant/30 pb-2">Full Gym Access</li>
              <li className="border-b border-outline-variant/30 pb-2">Locker & Showers</li>
              <li className="border-b border-outline-variant/30 pb-2">1 Personal Session</li>
              <li className="pb-2">Diet Consultation</li>
            </ul>
            <button
              onClick={() => onOpenModal("4 Months Plan")}
              className="w-full py-4 bg-primary-container text-white uppercase font-body text-xs font-bold tracking-wider rounded-xl transition-all active:scale-95 shadow-lg"
            >
              Join Now
            </button>
          </div>

          {/* 12 Months (Best Value) */}
          <div className="p-10 bg-surface-container border border-outline-variant rounded-xl flex flex-col items-center text-center transition-all hover:scale-[1.02]">
            <p className="font-body text-xs font-semibold text-on-surface-variant uppercase tracking-widest mb-6">
              Elite Commitment
            </p>
            <h3 className="font-headline text-2xl font-bold uppercase italic text-white mb-4">
              12 Months
            </h3>
            <div className="flex items-baseline mb-4">
              <span className="text-2xl font-bold text-white">৳</span>
              <span className="text-6xl font-black text-white italic font-headline">2500</span>
            </div>
            <p className="text-xs text-primary font-bold uppercase mb-8 tracking-widest">
              Best Value
            </p>
            <ul className="space-y-3 mb-10 text-on-surface-variant text-sm w-full font-body">
              <li className="border-b border-outline-variant/30 pb-2">24/7 Support Entry</li>
              <li className="border-b border-outline-variant/30 pb-2">Full Locker Service</li>
              <li className="border-b border-outline-variant/30 pb-2">Free Guest Passes</li>
              <li className="pb-2">Advanced Transformation Plan</li>
            </ul>
            <button
              onClick={() => onOpenModal("12 Months Plan")}
              className="w-full py-4 border border-on-surface text-on-surface uppercase font-body text-xs font-bold tracking-wider rounded-xl hover:bg-on-surface hover:text-black transition-all"
            >
              Join Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
