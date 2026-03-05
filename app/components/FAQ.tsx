"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How does ReviewBot connect to my Google reviews?",
    a: "ReviewBot uses Google's official Business Profile API with OAuth 2.0 — the same secure login method used by Google Analytics, Gmail, and other major services. We never store your Google credentials and you can revoke access at any time.",
  },
  {
    q: "Will the replies actually sound like me, not like a robot?",
    a: "Yes — that's the entire point. ReviewBot uses Claude AI, which produces some of the most natural, human-sounding text available. The AI also learns from the replies you approve over time, adapting to your specific tone, vocabulary, and style. Most customers can't tell the replies are AI-generated.",
  },
  {
    q: "What happens if I don't like a drafted reply?",
    a: "You can edit it however you want before publishing — it's fully editable. You can change the wording, add specifics, adjust the tone, or start completely fresh. You're always in control before anything goes live on Google.",
  },
  {
    q: "Does responding to reviews actually improve my Google ranking?",
    a: "Yes. Google's own documentation states that responding to reviews helps improve local search ranking. Businesses with high response rates consistently rank higher in local pack results. ReviewBot customers see an average local SEO improvement within 4–8 weeks of consistent responding.",
  },
  {
    q: "Can I use ReviewBot for Yelp and Facebook too?",
    a: "Yes — the Pro and Agency plans include Yelp and Facebook Reviews in addition to Google. All platforms are managed from one unified dashboard.",
  },
  {
    q: "What if I want to cancel?",
    a: "Cancel with one click from your account settings — no phone calls, no cancellation fees, no dark patterns. If you cancel before your trial ends, you won't be charged at all.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. All plans come with a 14-day free trial. No credit card required to start. You only enter payment details if you decide to continue after the trial.",
  },
  {
    q: "What types of businesses is this best for?",
    a: "Any local service business that gets online reviews: restaurants, salons, dental practices, auto repair shops, plumbers, electricians, gyms, hotels, spas, legal firms, medical clinics, and more. If you have a Google Business Profile, ReviewBot can help you.",
  },
];

function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);
  const inView = useInView({ current: null }, { once: true });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      transition={{ delay: i * 0.05 }}
      className={`border rounded-xl overflow-hidden transition-all duration-200 ${
        open ? "border-violet-500/30 bg-violet-950/20" : "border-white/5 bg-white/2 hover:border-white/10"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className="text-sm font-semibold text-white">{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" ref={ref} className="py-28 relative">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-400 border border-slate-700 rounded-full">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Questions? <span className="gradient-text">We have answers.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
