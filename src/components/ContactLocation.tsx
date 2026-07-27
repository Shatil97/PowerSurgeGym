import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

export default function ContactLocation() {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-tag">Find Us</div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide uppercase mb-4">
            Gym Location & Hours
          </h2>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Conveniently located on 60 Feet Road in Mirpur-2, Dhaka.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Map iframe */}
          <div className="w-full min-h-[380px] lg:min-h-full rounded-3xl overflow-hidden border border-border-subtle shadow-card">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.5976527581177!2d90.36421!3d23.79731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c0c666666667%3A0x6666666666666666!2s60%20Feet%20Rd%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1600000000000!5m2!1sen!2sbd"
              className="w-full h-full border-0 filter invert-[0.9] hue-rotate-180 brightness-90 contrast-125"
              allowFullScreen={false}
              loading="lazy"
              title="PowerSurge Gym Location Map"
            />
          </div>

          {/* Details */}
          <div className="bg-bg-card p-8 sm:p-10 rounded-3xl border border-border-subtle flex flex-col justify-between shadow-card">
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary-volt/10 border border-primary-volt/25 flex items-center justify-center text-primary-volt shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-extrabold text-lg mb-1 uppercase tracking-wide">
                    Address
                  </h4>
                  <p className="text-text-muted text-sm leading-relaxed">
                    House-377/3, Barek Mollah Mor, Kamal Soroni, 60 Feet Road, Mirpur-2, Dhaka-1216, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary-volt/10 border border-primary-volt/25 flex items-center justify-center text-primary-volt shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-extrabold text-lg mb-1 uppercase tracking-wide">
                    Phone & Social
                  </h4>
                  <p className="text-text-muted text-sm">
                    <strong>Phone:</strong> +880 1904-485009
                  </p>
                  <p className="text-text-muted text-sm">
                    <strong>Facebook:</strong> PowerSurge Gym
                  </p>
                  <p className="text-text-muted text-sm">
                    <strong>Instagram:</strong> @powersurge_gym_01
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary-volt/10 border border-primary-volt/25 flex items-center justify-center text-primary-volt shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h4 className="text-white font-extrabold text-lg mb-2 uppercase tracking-wide">
                    Operating Hours
                  </h4>
                  <div className="space-y-2 text-sm text-text-muted">
                    <div className="flex justify-between border-b border-border-subtle pb-2">
                      <span>Saturday – Thursday</span>
                      <span className="text-white font-bold">7:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span>Friday</span>
                      <span className="text-white font-bold">5:00 PM – 10:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border-subtle">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider bg-primary-volt text-bg-dark flex items-center justify-center gap-2 shadow-volt hover:bg-[#d8ff26] transition-all"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
