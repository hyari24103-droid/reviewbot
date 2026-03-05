"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Zap,
  Brain,
  Bell,
  BarChart3,
  Repeat2,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Replies",
    description:
      "Claude AI reads each review and crafts a personalized, on-brand response. It considers the rating, tone, and content — never a generic template.",
    gradient: "from-violet-500 to-purple-700",
    glow: "group-hover:shadow-violet-900/30",
  },
  {
    icon: Zap,
    title: "One-Click Publish",
    description:
      "Review the AI draft, make any edits you want, and publish directly to Google — all without leaving ReviewBot. Zero friction.",
    gradient: "from-amber-500 to-orange-600",
    glow: "group-hover:shadow-amber-900/30",
  },
  {
    icon: Bell,
    title: "Daily Email Digest",
    description:
      "Get a morning summary of every new review with draft replies ready. Spend 2 minutes on reputation management instead of 2 hours.",
    gradient: "from-blue-500 to-indigo-600",
    glow: "group-hover:shadow-blue-900/30",
  },
  {
    icon: BarChart3,
    title: "Reputation Analytics",
    description:
      "Track your average rating over time, response rate, review volume, and how you compare to local competitors.",
    gradient: "from-emerald-500 to-teal-600",
    glow: "group-hover:shadow-emerald-900/30",
  },
  {
    icon: Repeat2,
    title: "Learns Your Voice",
    description:
      "The more you use it, the better it gets. ReviewBot learns your tone and style from approved replies, making each draft more accurate.",
    gradient: "from-pink-500 to-rose-600",
    glow: "group-hover:shadow-pink-900/30",
  },
  {
    icon: Shield,
    title: "Auto-Reply Mode",
    description:
      "Set ReviewBot to automatically publish responses to 4 and 5-star reviews. Your reputation runs on autopilot.",
    gradient: "from-cyan-500 to-blue-600",
    glow: "group-hover:shadow-cyan-900/30",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="py-28 relative">
      {/* Glow blob */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-violet-400 border border-violet-500/30 rounded-full bg-violet-500/10">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Everything you need to{" "}
            <span className="gradient-text">own your reputation</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            ReviewBot handles your entire review workflow — from fetching new reviews to publishing replies — so you can focus on running your business.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`group glass-card rounded-2xl p-6 transition-all duration-300 hover:border-white/10 hover:bg-white/5 ${feature.glow} hover:shadow-2xl cursor-default`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
