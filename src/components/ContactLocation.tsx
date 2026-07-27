import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export default function ContactLocation() {
  return (
    <section className="py-20 px-4 sm:px-10 bg-surface-container-lowest" id="contact">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Map view */}
        <div className="h-[450px] bg-surface-container border border-outline-variant relative overflow-hidden rounded-xl">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA_UELBb-xyt3V5sXpWZfhKQytFkj3MmsfvCOubCNUOK4ujRsWEBy2e37ta1nNlE0MrgUqCpdHv-lcklDy2q0KDhyAk5Ki509M2ambqoCKupA65pVwT-aVcDivTsJjjWhT4LUiOF7TyYDgjKJWxg7TL51Y4k-rwBvuzIJJKCSqffPcQfQods_v-LBtwPcRceaTmvDXlBvDYCkRa3ApnB-v_Ao6tLulQnsOXYF8XucBXJ0FmbiGzaqZksxsQpcUW9wPnFD2yVlCTD8iY')",
            }}
          >
            <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
          </div>
          <div className="absolute bottom-6 left-6 p-4 bg-black/80 backdrop-blur-md border border-primary/50 rounded-lg">
            <p className="font-headline font-bold text-primary text-sm uppercase">PowerSurge Gym HQ</p>
            <p className="font-body text-xs text-on-surface-variant">Mirpur-2, Dhaka, Bangladesh</p>
          </div>
        </div>

        {/* Info list */}
        <div className="space-y-8 flex flex-col justify-center">
          <h2 className="font-headline text-3xl sm:text-5xl font-bold uppercase italic text-white mb-2">
            Locate Intensity
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <p className="font-body font-bold uppercase text-xs tracking-widest text-on-surface-variant mb-1">
                  Address
                </p>
                <p className="font-body text-base text-on-surface">
                  Road 4, Block C, Mirpur-2 (Near Stadium), Dhaka
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <p className="font-body font-bold uppercase text-xs tracking-widest text-on-surface-variant mb-1">
                  Operating Hours
                </p>
                <p className="font-body text-base text-on-surface">
                  Mon - Sun: 7:00 AM – 11:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <p className="font-body font-bold uppercase text-xs tracking-widest text-on-surface-variant mb-1">
                  Phone
                </p>
                <p className="font-body text-base text-on-surface">
                  +880 1234-567890
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-primary-container text-white font-body text-xs font-bold uppercase tracking-wider rounded-xl red-glow-hover inline-flex items-center gap-2 transition-all active:scale-95"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
