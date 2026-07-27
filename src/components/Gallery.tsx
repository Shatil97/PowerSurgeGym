interface GalleryProps {
  onOpenModal: (planName?: string) => void;
}

export default function Gallery({ onOpenModal }: GalleryProps) {
  const images = [
    {
      title: "Equipment Zone",
      src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Workout Area",
      src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Members Training",
      src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Cardio Zone",
      src: "https://images.unsplash.com/photo-1576678927484-cc909957088c?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Strength Zone",
      src: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Reception & Support",
      src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section id="gallery" className="py-24 relative z-10">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-tag">Take A Tour</div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide uppercase mb-4">
            Inside PowerSurge
          </h2>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Take a look at our clean, spacious workout zones and heavy duty fitness machinery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {images.map((item, idx) => (
            <div
              key={idx}
              className="group relative h-72 rounded-2xl overflow-hidden border border-border-subtle hover:border-border-highlight transition-all shadow-card cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-5 left-5 z-10">
                <h3 className="font-display text-2xl text-white uppercase tracking-wider group-hover:text-primary-volt transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onOpenModal("Full Gallery View")}
            className="px-8 py-4 rounded-xl font-bold text-sm bg-white/5 text-white border border-border-subtle hover:bg-white/10 hover:border-border-highlight transition-all"
          >
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
}
