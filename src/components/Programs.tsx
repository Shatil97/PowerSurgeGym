"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface ProgramsProps {
  onOpenModal: (planName?: string) => void;
}

export default function Programs({ onOpenModal }: ProgramsProps) {
  const [activeTab, setActiveTab] = useState<"all" | "strength" | "fatloss" | "beginner">("all");

  const programs = [
    {
      id: 1,
      category: "strength",
      tag: "Hypertrophy",
      title: "Muscle Building",
      description: "Hypertrophy-focused training using heavy free weights & precision machines.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      category: "fatloss",
      tag: "Calorie Burn",
      title: "Weight Loss",
      description: "High-calorie burn cardio and circuit workouts designed for fat loss.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      category: "fatloss",
      tag: "Sculpt",
      title: "Body Toning",
      description: "Sculpt and define lean muscle tissue with resistance and core exercises.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      category: "strength",
      tag: "Powerlifting",
      title: "Strength Training",
      description: "Powerlifting movements to maximize raw power, joint mobility, and stamina.",
      image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      category: "beginner",
      tag: "Wellness",
      title: "General Fitness",
      description: "Balanced functional exercise for overall health, longevity, and high energy.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 6,
      category: "beginner",
      tag: "Foundation",
      title: "Beginner Transformation",
      description: "Step-by-step foundational training with full trainer oversight.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const filteredPrograms = activeTab === "all" ? programs : programs.filter((p) => p.category === activeTab);

  return (
    <section id="goals" className="py-24 relative z-10 bg-bg-surface/50 border-y border-border-subtle">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-tag">Tailored Programs</div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide uppercase mb-4">
            What Are Your Goals?
          </h2>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Select your fitness objective and let our trainers customize the perfect workout plan for you.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { id: "all", label: "All Programs" },
            { id: "strength", label: "Strength & Muscle" },
            { id: "fatloss", label: "Weight & Fat Loss" },
            { id: "beginner", label: "Beginners" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-extrabold uppercase tracking-wider transition-all ${
                activeTab === tab.id
                  ? "bg-primary-volt text-bg-dark shadow-volt scale-105"
                  : "bg-bg-card border border-border-subtle text-text-muted hover:text-white hover:border-border-highlight"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              onClick={() => onOpenModal(`Program: ${program.title}`)}
              className="group relative h-96 rounded-2xl overflow-hidden border border-border-subtle hover:border-primary-volt transition-all cursor-pointer shadow-card"
            >
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />
              
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-primary-volt text-bg-dark font-extrabold text-[11px] uppercase tracking-wider rounded-md">
                  {program.tag}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10">
                <h3 className="font-display text-3xl text-white uppercase tracking-wide mb-2 group-hover:text-primary-volt transition-colors">
                  {program.title}
                </h3>
                <p className="text-text-muted text-xs sm:text-sm leading-relaxed mb-4">
                  {program.description}
                </p>
                <div className="inline-flex items-center gap-2 text-primary-volt text-xs font-extrabold uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
