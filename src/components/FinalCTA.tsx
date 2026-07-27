interface FinalCTAProps {
  onOpenModal: (planName?: string) => void;
}

export default function FinalCTA({ onOpenModal }: FinalCTAProps) {
  return (
    <section className="relative py-32 px-4 sm:px-10 overflow-hidden text-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-black/75 z-10" />
        <img
          className="w-full h-full object-cover grayscale brightness-50"
          alt="High-energy gym action shot"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuABW8QmoljhQN1-P4GDZP0Lhuu6YFsuTqq_69iuFfJ4kv95brO3_nA8tF3n9MQT-eB6D_IZxV_g-PLu4_Vkq2y4glX17cdkuQhCatnxsQdVoQvKV7eVFekEG1z76_NmTgZXJ2R-Azm29nvdMmF-B7NiAhLU2MSOWfM1xr2HVuMGucG0SbqaJo1lJdoVaOk6PXU9XGdopNnGISu4exy3GffEYtgJ3QpPz4fqZI_4rcT0eMgZtfla9Hdn358aLE1kvKjkr48_LvV2iFEL"
        />
      </div>

      <div className="relative z-20 max-w-2xl mx-auto space-y-8">
        <h2 className="font-headline text-4xl sm:text-6xl font-bold text-white uppercase italic leading-tight">
          Ready To Become Stronger?
        </h2>
        <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-lg mx-auto">
          Join PowerSurge Today and start your high-performance evolution in Mirpur-2.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <button
            onClick={() => onOpenModal("Final CTA Join")}
            className="px-10 py-4 bg-primary-container text-white font-body text-sm font-bold uppercase tracking-wider rounded-xl red-glow-hover transition-all active:scale-95 shadow-lg"
          >
            Join Now
          </button>
          <a
            href="tel:+8801234567890"
            className="px-10 py-4 border border-white text-white font-body text-sm font-bold uppercase tracking-wider rounded-xl hover:bg-white hover:text-black transition-all active:scale-95"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
