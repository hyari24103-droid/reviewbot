"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Star, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: { monthly: 29, annual: 23 },
    description: "Perfect for single-location businesses getting started with review management.",
    highlight: false,
    badge: null,
    features: [
      "1 business location",
      "Google Business Profile",
      "AI-powered response drafts",
      "Daily email digest",
      "One-click publish",
      "Basic analytics dashboard",
      "Email support",
    ],
    cta: "Start Free Trial",
    ctaStyle: "border border-white/10 bg-white/5 hover:bg-white/10 text-white",
  },
  {
    name: "Pro",
    price: { monthly: 49, annual: 39 },
    description: "For established businesses that want full platform coverage and auto-replies.",
    highlight: true,
    badge: "Most Popular",
    features: [
      "1 business location",
      "Google + Yelp + Facebook",
      "AI-powered response drafts",
      "Daily email digest",
      "One-click publish",
      "Auto-reply for 4–5 star reviews",
      "Advanced analytics & SEO tracking",
      "Tone & voice customization",
      "Priority email support",
    ],
    cta: "Start Free Trial",
    ctaStyle: "bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white glow-button",
  },
  {
    name: "Agency",
    price: { monthly: 149, annual: 119 },
    description: "Manage reviews for multiple locations or client businesses from one dashboard.",
    highlight: false,
    badge: null,
    features: [
      "Up to 5 locations",
      "Google + Yelp + Facebook",
      "AI-powered response drafts",
      "Daily email digest",
      "One-click publish",
      "Auto-reply for 4–5 star reviews",
      "Full analytics suite",
      "White-label reports",
      "Multi-location dashboard",
      "Dedicated account manager",
      "API access",
    ],
    cta: "Start Free Trial",
    ctaStyle: "border border-white/10 bg-white/5 hover:bg-white/10 text-white",
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-violet-900/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-violet-400 border border-violet-500/30 rounded-full bg-violet-500/10">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Simple, transparent pricing.{" "}
            <span className="gradient-text">Cancel anytime.</span>
          </h2>
          <p className="text-slate-400 text-lg">
            14-day free trial on all plans. No credit card required.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className={`text-sm ${!annual ? "text-white" : "text-slate-500"}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${annual ? "bg-violet-600" : "bg-white/10"}`}
            >
              <motion.div
                animate={{ x: annual ? 24 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
              />
            </button>
            <span className={`text-sm ${annual ? "text-white" : "text-slate-500"}`}>
              Annual
              <span className="ml-2 text-xs font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </span>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={inView ? { opacity: 1, y: 0, scale: plan.highlight ? 1.03 : 1 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`relative rounded-2xl p-6 flex flex-col gap-6 transition-all duration-300 ${
                plan.highlight
                  ? "bg-gradient-to-b from-violet-900/50 to-purple-950/30 border border-violet-500/40 shadow-2xl shadow-violet-900/20"
                  : "glass-card hover:border-white/10"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold shadow-lg shadow-violet-900/40">
                    <Star className="w-3 h-3 fill-white" />
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="space-y-1 pt-2">
                <div className="flex items-center gap-2">
                  {plan.highlight && <Zap className="w-4 h-4 text-violet-400" />}
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-slate-500 text-sm">/month</span>
                </div>
                {annual && (
                  <p className="text-xs text-emerald-400">
                    Billed annually (save ${(plan.price.monthly - plan.price.annual) * 12}/year)
                  </p>
                )}
                <p className="text-sm text-slate-400">{plan.description}</p>
              </div>

              {/* CTA */}
              <motion.a
                href="#cta"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`block text-center py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </motion.a>

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.highlight ? "bg-violet-500/20" : "bg-white/5"}`}>
                      <Check className={`w-3 h-3 ${plan.highlight ? "text-violet-400" : "text-slate-400"}`} />
                    </div>
                    <span className="text-sm text-slate-400">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-10 text-center"
        >
          <p className="text-slate-500 text-sm">
            🔒 All plans include 14-day free trial · SSL encryption · GDPR compliant · Cancel with 1 click
          </p>
        </motion.div>
      </div>
    </section>
  );
}
