"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marco Bianchi",
    role: "Owner, Bianchi Pizzeria",
    avatar: "M",
    gradient: "from-rose-400 to-pink-600",
    stars: 5,
    text: "We were getting 15–20 new reviews a week and responding to maybe 3 of them. Now we respond to every single one in minutes. Our Google ranking jumped from #8 to #3 in our area within 6 weeks.",
    metric: "#3 local ranking",
    metricLabel: "from #8 in 6 weeks",
  },
  {
    name: "Priya Nair",
    role: "Manager, ClearSkin Dermatology",
    avatar: "P",
    gradient: "from-violet-400 to-purple-600",
    stars: 5,
    text: "Medical practices are tricky — you can't say too much in a review reply. ReviewBot understands that. It drafts HIPAA-conscious replies that are still warm and professional. Saved my front desk team 2 hours a day.",
    metric: "2 hrs/day saved",
    metricLabel: "front desk time",
  },
  {
    name: "Daniel Cruz",
    role: "Owner, Cruz Auto Repair",
    avatar: "D",
    gradient: "from-blue-400 to-indigo-600",
    stars: 5,
    text: "I'm not a writer. I used to dread responding to reviews because I never knew what to say. Now I just click approve and it sounds way better than anything I'd write. Customers actually comment on how personal the replies feel.",
    metric: "100% response rate",
    metricLabel: "across all platforms",
  },
  {
    name: "Aisha Williams",
    role: "Owner, Glow Beauty Studio",
    avatar: "A",
    gradient: "from-amber-400 to-orange-500",
    stars: 5,
    text: "I set up the auto-reply for 5-star reviews and genuinely forgot about it for a month. Came back to see my rating had gone from 4.1 to 4.7 and we had 60 more reviews than before. Absolute game changer.",
    metric: "4.7 ★ rating",
    metricLabel: "up from 4.1 in 30 days",
  },
  {
    name: "Tom Kellerman",
    role: "Owner, Kellerman Plumbing",
    avatar: "T",
    gradient: "from-emerald-400 to-teal-600",
    stars: 5,
    text: "Tried three other review tools before this. They were all generic copy-paste trash. ReviewBot actually reads the review and writes something specific. A customer mentioned their dog by name in a review and the reply mentioned it too. Wild.",
    metric: "+28% new inquiries",
    metricLabel: "attributed to reviews",
  },
  {
    name: "Jessica Park",
    role: "Manager, Sunrise Dental Group",
    avatar: "J",
    gradient: "from-cyan-400 to-blue-500",
    stars: 5,
    text: "Managing 3 locations was a nightmare. Now I get one daily email with all the drafts across all locations. 10 minutes every morning and everything is handled. The multi-location plan is worth every penny.",
    metric: "3 locations",
    metricLabel: "managed in 10 min/day",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] bg-purple-900/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400 border border-amber-500/30 rounded-full bg-amber-500/10">
            Customer Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Loved by businesses{" "}
            <span className="gradient-text">just like yours</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            {[1,2,3,4,5].map(i => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-slate-400 text-sm ml-2">4.9 / 5 from 200+ reviews</span>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:border-white/10 hover:bg-white/5"
            >
              <Quote className="w-6 h-6 text-violet-500/50" />

              <p className="text-sm text-slate-300 leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</p>

              {/* Metric */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/3 border border-white/5">
                <div>
                  <p className="text-xl font-bold text-white">{t.metric}</p>
                  <p className="text-xs text-slate-500">{t.metricLabel}</p>
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className={`w-3 h-3 ${i <= t.stars ? "fill-amber-400 text-amber-400" : "text-slate-600"}`} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
