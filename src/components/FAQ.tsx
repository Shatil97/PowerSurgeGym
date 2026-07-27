"use client";

import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      q: "Do beginners join?",
      a: "Absolutely. 60% of our new members are beginners. We provide an initial orientation to ensure you use the equipment safely and effectively.",
    },
    {
      q: "Are trainers available?",
      a: "Our floor trainers are always present to help with form. We also offer dedicated one-on-one personal training for high-performance results.",
    },
    {
      q: "Is there parking?",
      a: "Yes, we have designated secure bike and car parking spaces available for all members directly in front of the facility.",
    },
    {
      q: "Can women join?",
      a: "Yes, PowerSurge is a co-ed gym with a respectful, professional environment. We have dedicated female trainers and changing rooms.",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-10">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-headline text-3xl sm:text-5xl font-bold uppercase italic text-center mb-12 text-white">
          Frequently Asked
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="group bg-surface-container border border-outline-variant rounded-xl overflow-hidden"
              open={idx === 0}
            >
              <summary className="flex justify-between items-center p-6 cursor-pointer list-none select-none">
                <span className="font-headline font-bold uppercase italic tracking-tight text-white text-lg sm:text-xl">
                  {faq.q}
                </span>
                <ChevronDown className="w-5 h-5 text-primary group-open:rotate-180 transition-transform duration-300" />
              </summary>
              <div className="px-6 pb-6 font-body text-on-surface-variant text-sm sm:text-base leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
