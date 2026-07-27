import type { Metadata } from "next";
import { Bebas_Neue, Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "PowerSurge Gym & Health Club | Mirpur-2, Dhaka",
  description:
    "PowerSurge Gym & Health Club in Mirpur-2, Dhaka. Premium raw-industrial fitness center with modern strength equipment, certified coaches, and affordable memberships starting from ৳1,000.",
  keywords: [
    "Gym Mirpur 2",
    "Fitness Club Dhaka",
    "PowerSurge Gym",
    "Bodybuilding Bangladesh",
    "Personal Training Mirpur",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${syne.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-bg-dark text-text-main font-body antialiased selection:bg-primary-volt selection:text-bg-dark">
        <div className="grid-overlay" />
        {children}
      </body>
    </html>
  );
}
