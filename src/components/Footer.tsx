import Link from "next/link";
import { Zap, Facebook, Instagram, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bg-surface border-t border-border-subtle pt-16 pb-10 relative z-10">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Col 1 */}
          <div>
            <Link href="#hero" className="flex items-center gap-3 font-display text-3xl tracking-wide text-white mb-4">
              <div className="w-9 h-9 bg-primary-volt rounded-sm flex items-center justify-center text-bg-dark font-extrabold text-xl -skew-x-12">
                <Zap className="w-5 h-5 fill-bg-dark text-bg-dark" />
              </div>
              <div>
                POWER<span className="text-primary-volt">SURGE</span>
              </div>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Mirpur-2's premier raw-industrial gym providing top strength machinery, certified coaching, and flexible memberships.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-md bg-white/5 flex items-center justify-center text-white hover:bg-primary-volt hover:text-bg-dark transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-md bg-white/5 flex items-center justify-center text-white hover:bg-primary-volt hover:text-bg-dark transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-extrabold text-base mb-5 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-text-muted">
              <li>
                <Link href="#hero" className="hover:text-primary-volt transition-colors">Home</Link>
              </li>
              <li>
                <Link href="#why" className="hover:text-primary-volt transition-colors">Why PowerSurge</Link>
              </li>
              <li>
                <Link href="#goals" className="hover:text-primary-volt transition-colors">Programs & Goals</Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-primary-volt transition-colors">About Gym</Link>
              </li>
              <li>
                <Link href="#gallery" className="hover:text-primary-volt transition-colors">Facility Tour</Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-extrabold text-base mb-5 uppercase tracking-wide">
              Memberships
            </h4>
            <ul className="space-y-3 text-sm text-text-muted">
              <li>
                <Link href="#membership" className="hover:text-primary-volt transition-colors">2 Months Package (৳1,000)</Link>
              </li>
              <li>
                <Link href="#membership" className="hover:text-primary-volt transition-colors">4 Months Package (৳1,500)</Link>
              </li>
              <li>
                <Link href="#membership" className="hover:text-primary-volt transition-colors">12 Months Package (৳2,500)</Link>
              </li>
              <li>
                <Link href="#trainers" className="hover:text-primary-volt transition-colors">Personal Training</Link>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-white font-extrabold text-base mb-5 uppercase tracking-wide">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary-volt shrink-0 mt-0.5" />
                <span>House-377/3, Barek Mollah Mor, 60 Feet Road, Mirpur-2, Dhaka</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-primary-volt shrink-0" />
                <span>+880 1904-485009</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border-subtle text-center text-xs text-text-dim font-bold">
          © {new Date().getFullYear()} PowerSurge Gym & Health Club. All Rights Reserved. Built with Next.js, React & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
