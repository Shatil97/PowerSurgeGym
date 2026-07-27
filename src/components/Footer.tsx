import Link from "next/link";
import { MapPin, Phone, Mail, QrCode, Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 px-4 sm:px-10 py-16 max-w-container-max mx-auto">
        {/* Col 1 */}
        <div className="space-y-6">
          <div className="font-headline text-2xl font-bold text-primary italic uppercase tracking-tighter">
            PowerSurge Gym
          </div>
          <p className="font-body text-on-surface-variant text-sm leading-relaxed">
            Engineered for Intensity. The premier training destination in Mirpur-2 for those who demand real progress.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 border border-outline-variant flex items-center justify-center rounded-xl hover:border-primary text-on-surface hover:text-primary transition-colors"
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <QrCode className="w-4 h-4" />
            </a>
            <a
              className="w-10 h-10 border border-outline-variant flex items-center justify-center rounded-xl hover:border-primary text-on-surface hover:text-primary transition-colors"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Camera className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="font-body font-bold uppercase text-xs tracking-widest text-primary mb-6">
            Quick Links
          </h4>
          <ul className="space-y-3 font-body text-sm text-on-surface-variant">
            <li><Link className="hover:text-primary transition-colors" href="#">Home</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#about">About Us</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#membership">Membership</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#trainers">Our Trainers</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#contact">Contact</Link></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 className="font-body font-bold uppercase text-xs tracking-widest text-primary mb-6">
            Operating Hours
          </h4>
          <ul className="space-y-3 font-body text-sm text-on-surface-variant">
            <li className="flex justify-between">
              <span>Mon - Sat:</span>
              <span className="font-semibold text-white">7AM - 11PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday:</span>
              <span className="font-semibold text-white">7AM - 11PM</span>
            </li>
            <li className="pt-4 text-xs italic text-on-surface-variant">
              Open during all public holidays.
            </li>
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h4 className="font-body font-bold uppercase text-xs tracking-widest text-primary mb-6">
            Contact Info
          </h4>
          <ul className="space-y-4 font-body text-sm text-on-surface-variant">
            <li className="flex gap-3">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>Road 4, Block C, Mirpur-2, Dhaka</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span>+880 1234-567890</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span>info@powersurgegym.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="px-4 sm:px-10 py-6 border-t border-outline-variant/30 text-center font-body text-xs text-on-surface-variant uppercase tracking-widest">
        © {new Date().getFullYear()} PowerSurge Gym. Engineered for Intensity.
      </div>
    </footer>
  );
}
