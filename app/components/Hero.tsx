"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, ArrowRight, CheckCircle, TrendingUp, Loader2 } from "lucide-react";
import { useWaitlist } from "../hooks/useWaitlist";

const reviewExamples = [
  {
    author: "Sarah M.",
    rating: 5,
    text: "The food was incredible and the service was top notch! Definitely coming back.",
    reply: "Thank you so much, Sarah! We're thrilled you loved the experience. We can't wait to welcome you back — ask for a window seat next time! 🌟",
    business: "Mario's Italian Kitchen",
    avatar: "S",
    avatarColor: "from-rose-400 to-pink-600",
  },
  {
    author: "James R.",
    rating: 4,
    text: "Great haircut, very professional. The wait was a bit long but worth it.",
    reply: "Thanks James! We really appreciate your patience and kind words. We're working on reducing wait times — we've added a new booking system you can use next visit!",
    business: "Studio 47 Salon",
    avatar: "J",
    avatarColor: "from-blue-400 to-indigo-600",
  },
  {
    author: "Maria T.",
    rating: 5,
    text: "Dr. Chen is amazing. I was so nervous but she made me feel completely at ease.",
    reply: "We're so glad Dr. Chen could make your visit comfortable, Maria! Patient comfort is our top priority. See you at your next appointment! 😊",
    business: "Bright Smile Dental",
    avatar: "M",
    avatarColor: "from-emerald-400 to-teal-600",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= count ? "fill-amber-400 text-amber-400" : "text-slate-600"}`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: typeof reviewExamples[0]; index: number }) {
  const [typedReply, setTypedReply] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showPublished, setShowPublished] = useState(false);

  useEffect(() => {
    const startDelay = index * 1200 + 2000;
    const timer = setTimeout(() => {
      setIsTyping(true);
      let i = 0;
      const typeInterval = setInterval(() => {
        if (i < review.reply.length) {
          setTypedReply(review.reply.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            setShowPublished(true);
            setTimeout(() => {
              setTypedReply("");
              setIsTyping(false);
              setShowPublished(false);
              setTimeout(() => {
                // restart
                let j = 0;
                setIsTyping(true);
                const reTypeInterval = setInterval(() => {
                  if (j < review.reply.length) {
                    setTypedReply(review.reply.slice(0, j + 1));
                    j++;
                  } else {
                    clearInterval(reTypeInterval);
                    setTimeout(() => setShowPublished(true), 600);
                  }
                }, 18);
              }, 1000);
            }, 2000);
          }, 600);
        }
      }, 18);
    }, startDelay);

    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.15 + 0.8, duration: 0.5, ease: "easeOut" }}
      className="glass-card rounded-2xl p-4 w-full"
    >
      {/* Review */}
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${review.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
          {review.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-sm font-semibold text-white truncate">{review.author}</span>
            <StarRating count={review.rating} />
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{review.text}</p>
        </div>
      </div>

      {/* AI Reply */}
      <div className="bg-violet-950/40 border border-violet-800/30 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
            <Star className="w-3 h-3 text-white fill-white" />
          </div>
          <span className="text-xs font-medium text-violet-300">AI Response</span>
          {isTyping && !showPublished && (
            <div className="ml-auto flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-violet-400"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          )}
        </div>
        <p className="text-xs text-slate-300 leading-relaxed min-h-[60px]">
          {typedReply || (
            <span className="text-slate-600 italic">Waiting for reviews...</span>
          )}
          {isTyping && !showPublished && (
            <span className="cursor-blink text-violet-400 ml-0.5">|</span>
          )}
        </p>
        {showPublished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-2 flex items-center gap-1.5"
          >
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Published to Google</span>
          </motion.div>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-slate-600">{review.business}</span>
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-violet-400" />
          <span className="text-xs text-violet-400">SEO ↑</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const { email, setEmail, status, errorMsg, submit } = useWaitlist();

  const words = ["reviews", "customers", "reputation", "SEO"];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden grid-bg">
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-800/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-violet-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Copy */}
        <div className="space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-violet-400 pulse-ring" />
            Now powered by Claude AI
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="space-y-2"
          >
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white">
              AI replies to your{" "}
              <br />
              <span className="relative inline-block">
                <span className="gradient-text">
                  <motion.span
                    key={wordIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="inline-block"
                  >
                    {words[wordIndex]}
                  </motion.span>
                </span>
              </span>
              <br />
              in seconds.
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-lg text-slate-400 leading-relaxed max-w-lg"
          >
            ReviewBot connects to your Google Business Profile and drafts personalized, on-brand replies to every review. Approve with one click. Watch your local SEO improve.
          </motion.p>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="flex -space-x-2">
              {["from-rose-400 to-pink-600", "from-blue-400 to-indigo-600", "from-emerald-400 to-teal-600", "from-amber-400 to-orange-500"].map((gradient, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} border-2 border-[#050508] flex items-center justify-center text-white text-xs font-bold`}
                >
                  {["S", "J", "M", "A"][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                <span className="text-white font-semibold">500+</span> local businesses trust ReviewBot
              </p>
            </div>
          </motion.div>

          {/* Email capture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            {status !== "success" ? (
              <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your business email"
                  required
                  disabled={status === "loading"}
                  className="flex-1 px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 transition-all text-sm disabled:opacity-60"
                />
                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold text-sm glow-button hover:from-violet-500 hover:to-purple-500 transition-all whitespace-nowrap disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>Start Free Trial <ArrowRight className="w-4 h-4" /></>
                  )}
                </motion.button>
                {errorMsg && (
                  <p className="text-xs text-red-400 sm:col-span-2">{errorMsg}</p>
                )}
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 max-w-md"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-emerald-300">You&apos;re on the list!</p>
                  <p className="text-xs text-emerald-500">Check your inbox — a confirmation is on its way.</p>
                </div>
              </motion.div>
            )}
            <p className="text-xs text-slate-600 mt-2">
              14-day free trial · No credit card required · Cancel anytime
            </p>
          </motion.div>
        </div>

        {/* Right: Animated Review Cards */}
        <div className="relative lg:block space-y-4">
          {reviewExamples.map((review, i) => (
            <ReviewCard key={i} review={review} index={i} />
          ))}

          {/* Stat badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, duration: 0.5 }}
            className="absolute -right-4 top-1/2 -translate-y-1/2 glass-card rounded-2xl px-4 py-3 hidden xl:flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">+34%</p>
              <p className="text-xs text-slate-500">Avg. local SEO lift</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600">Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-slate-600 scroll-indicator" />
        </div>
      </motion.div>
    </section>
  );
}
