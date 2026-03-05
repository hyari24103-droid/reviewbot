"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link2, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Connect Your Google Account",
    description:
      "Securely link your Google Business Profile in under 60 seconds. ReviewBot instantly syncs all your existing reviews and starts watching for new ones.",
    highlight: "Takes 60 seconds",
    gradient: "from-violet-500 to-purple-700",
    visual: {
      type: "connect",
    },
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Drafts the Perfect Reply",
    description:
      "For every new review, Claude AI reads the content, tone, and rating — then writes a personalized, human-sounding response that matches your brand voice.",
    highlight: "Ready in < 5 seconds",
    gradient: "from-blue-500 to-indigo-600",
    visual: {
      type: "draft",
    },
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Review, Edit & Publish",
    description:
      "See the draft alongside the original review. Make any tweaks you want, then hit publish. It goes live on Google instantly. Or enable auto-reply and skip this step entirely.",
    highlight: "One click to publish",
    gradient: "from-emerald-500 to-teal-600",
    visual: {
      type: "publish",
    },
  },
];

function ConnectVisual() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/8">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">G</div>
        <div>
          <p className="text-sm font-medium text-white">Google Business Profile</p>
          <p className="text-xs text-slate-500">mario&apos;s-italian.com</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="ml-auto w-2.5 h-2.5 rounded-full bg-emerald-400"
        />
      </div>
      <div className="text-center text-xs text-slate-600">✓ 47 reviews synced · Live monitoring enabled</div>
    </div>
  );
}

function DraftVisual() {
  return (
    <div className="space-y-2">
      <div className="p-3 rounded-xl bg-white/5 border border-white/8">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => (
              <svg key={i} className="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-slate-400">New review from Sarah M.</span>
        </div>
        <p className="text-xs text-slate-300">&ldquo;The food was incredible and service was top notch!&rdquo;</p>
      </div>
      <div className="p-3 rounded-xl bg-violet-950/40 border border-violet-800/30">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-4 h-4 rounded-md bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
            <Sparkles className="w-2.5 h-2.5 text-white" />
          </div>
          <span className="text-xs text-violet-300 font-medium">AI Draft</span>
          <div className="ml-auto flex gap-1">
            {[0,1,2].map(i => (
              <motion.div key={i} className="w-1 h-1 rounded-full bg-violet-400"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-300">Thank you so much, Sarah! We&apos;re thrilled you loved the experience...</p>
      </div>
    </div>
  );
}

function PublishVisual() {
  return (
    <div className="space-y-3">
      <div className="p-3 rounded-xl bg-white/5 border border-white/8">
        <p className="text-xs text-slate-400 mb-1">Owner&apos;s reply · Just now</p>
        <p className="text-xs text-slate-200">Thank you so much, Sarah! We&apos;re thrilled you loved the experience. We can&apos;t wait to welcome you back — ask for a window seat next time! 🌟</p>
      </div>
      <motion.div
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
      >
        <CheckCircle className="w-4 h-4 text-emerald-400" />
        <span className="text-xs text-emerald-300 font-medium">Published to Google Business Profile</span>
      </motion.div>
    </div>
  );
}

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 space-y-4"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-400 border border-blue-500/30 rounded-full bg-blue-500/10">
            How it Works
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Live in minutes.{" "}
            <span className="gradient-text">Running on autopilot.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Three steps to never worrying about unanswered reviews again.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? "lg:direction-rtl" : ""}`}
              >
                {/* Text */}
                <div className={`space-y-5 ${!isEven ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-4">
                    <span className="text-6xl font-black text-white/5">{step.number}</span>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{step.title}</h3>
                  <p className="text-slate-400 text-base leading-relaxed">{step.description}</p>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${step.gradient} bg-opacity-10 border border-white/10`}>
                    <CheckCircle className="w-4 h-4 text-white" />
                    <span className="text-sm font-semibold text-white">{step.highlight}</span>
                  </div>
                </div>

                {/* Visual */}
                <div className={`${!isEven ? "lg:order-1" : ""}`}>
                  <div className="glass-card rounded-3xl p-6 glow-purple">
                    {step.visual.type === "connect" && <ConnectVisual />}
                    {step.visual.type === "draft" && <DraftVisual />}
                    {step.visual.type === "publish" && <PublishVisual />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
