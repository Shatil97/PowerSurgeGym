"use client";

import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: string;
}

export default function JoinModal({ isOpen, onClose, selectedPlan }: JoinModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    plan: selectedPlan || "4 Months Plan",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-bg-dark/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="bg-bg-surface border border-border-highlight rounded-3xl p-8 sm:p-10 max-w-md w-full relative shadow-volt">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-text-muted hover:text-primary-volt transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-16 h-16 text-primary-volt mx-auto mb-4" />
            <h3 className="font-display text-3xl text-white uppercase mb-2">
              Registration Received!
            </h3>
            <p className="text-text-muted text-sm mb-6">
              Thank you, {formData.name}! Our team at Barek Mollah Mor, Mirpur-2 will contact you shortly on {formData.phone} to confirm your membership.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-3 bg-primary-volt text-bg-dark font-extrabold rounded-xl text-xs uppercase tracking-wider"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <h3 className="font-display text-3xl text-white uppercase tracking-wide mb-1">
              Join PowerSurge Gym
            </h3>
            <p className="text-text-muted text-xs mb-6">
              Fill out your contact details below to claim your spot or get a free orientation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-border-subtle rounded-xl text-white placeholder:text-text-dim text-sm focus:outline-none focus:border-primary-volt focus:bg-primary-volt/5 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="017XXXXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-border-subtle rounded-xl text-white placeholder:text-text-dim text-sm focus:outline-none focus:border-primary-volt focus:bg-primary-volt/5 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  Selected Package
                </label>
                <select
                  value={formData.plan}
                  onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                  className="w-full px-4 py-3 bg-bg-card border border-border-subtle rounded-xl text-white text-sm focus:outline-none focus:border-primary-volt transition-all"
                >
                  <option value="2 Months Plan">2 Months Plan (৳1,000)</option>
                  <option value="4 Months Plan">4 Months Plan (৳1,500 - Popular)</option>
                  <option value="12 Months Plan">12 Months Plan (৳2,500 - Best Value)</option>
                  <option value="General Inquiry">General Inquiry / Orientation</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 mt-2 rounded-xl font-extrabold text-sm uppercase tracking-wider bg-primary-volt text-bg-dark shadow-volt hover:bg-[#d8ff26] transition-all"
              >
                Submit & Claim Spot
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
