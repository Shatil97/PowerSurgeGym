import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["100", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "PowerSurge Gym | Mirpur-2 High Performance Fitness",
  description:
    "PowerSurge Gym in Mirpur-2, Dhaka. High performance fitness center with modern strength equipment, certified coaches, and affordable memberships starting from ৳1,000.",
  keywords: [
    "Gym Mirpur 2",
    "Fitness Club Dhaka",
    "PowerSurge Gym",
    "Bodybuilding Bangladesh",
    "High Performance Fitness",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-background text-on-surface font-body antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
