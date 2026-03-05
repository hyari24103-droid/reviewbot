"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle, Star, Loader2 } from "lucide-react";
import { useWaitlist } from "../hooks/useWaitlist";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { email, setEmail, status, errorMsg, submit } = useWaitlist();

  return (
    <section id="cta" ref={ref} className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-700/10 rounded-full blur-3xl" />
        {/* Grid lines */}
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      {/* Decorative gradient border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Stars */}
          <div className="flex items-center justify-center gap-1">
            {[1,2,3,4,5].map(i => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.08, type: "spring", stiffness: 400 }}
              >
                <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
              </motion.div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Your next customer is reading your reviews{" "}
              <span className="gradient-text">right now.</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Don&apos;t let an unanswered review cost you their business. Start your free 14-day trial and respond to every review in seconds — not hours.
            </p>
          </div>

          {/* Form */}
          {status !== "success" ? (
            <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your business email"
                required
                disabled={status === "loading"}
                className="flex-1 px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 transition-all text-sm disabled:opacity-60"
              />
              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: status === "loading" ? 1 : 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold text-sm glow-button hover:from-violet-500 hover:to-purple-500 transition-all whitespace-nowrap disabled:opacity-70"
              >
                {status === "loading" ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>Start Free Trial <ArrowRight className="w-4 h-4" /></>
                )}
              </motion.button>
              {errorMsg && (
                <p className="text-sm text-red-400 text-center">{errorMsg}</p>
              )}
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 max-w-lg mx-auto"
            >
              <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <div className="text-left">
                <p className="font-semibold text-emerald-300">You&apos;re on the list!</p>
                <p className="text-sm text-emerald-500">Check your inbox — a confirmation is on its way to {email}</p>
              </div>
            </motion.div>
          )}

          {/* Trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-slate-600" />
              14-day free trial
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-slate-600" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-slate-600" />
              Cancel anytime
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-slate-600" />
              Setup in 60 seconds
            </span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
    </section>
  );
}
