"use client";

import { useState } from "react";
import { X, CheckCircle } from "lucide-react";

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
    <div className="fixed inset-0 z-[2000] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-surface border border-outline-variant rounded-2xl p-6 sm:p-8 max-w-md w-full relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-on-surface-variant hover:text-primary transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="font-headline text-3xl text-white uppercase italic mb-2">
              Registration Received!
            </h3>
            <p className="font-body text-on-surface-variant text-sm mb-6">
              Thank you, {formData.name}! Our team in Mirpur-2 will contact you shortly on {formData.phone} to confirm your high-performance activation.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-8 py-3 bg-primary-container text-white font-body font-bold text-xs uppercase tracking-wider rounded-xl red-glow-hover"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <h3 className="font-headline text-2xl sm:text-3xl font-bold text-white uppercase italic mb-1">
              Join PowerSurge Gym
            </h3>
            <p className="font-body text-on-surface-variant text-xs mb-6">
              Enter your details below to activate your membership in Mirpur-2.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 font-body">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-surface-container border border-outline-variant rounded-xl text-white placeholder:text-on-surface-variant/50 text-sm focus:outline-none focus:border-primary transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="017XXXXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-surface-container border border-outline-variant rounded-xl text-white placeholder:text-on-surface-variant/50 text-sm focus:outline-none focus:border-primary transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                  Selected Package
                </label>
                <select
                  value={formData.plan}
                  onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                  className="w-full px-4 py-3 bg-surface-container border border-outline-variant rounded-xl text-white text-sm focus:outline-none focus:border-primary transition-all"
                >
                  <option value="2 Months Plan">2 Months Plan (৳1000)</option>
                  <option value="4 Months Plan">4 Months Plan (৳1500 - Popular Choice)</option>
                  <option value="12 Months Plan">12 Months Plan (৳2500 - Best Value)</option>
                  <option value="General Inquiry">General Inquiry / Activation</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 mt-2 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary-container text-white red-glow-hover active:scale-95 transition-all"
              >
                Submit & Activate
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
