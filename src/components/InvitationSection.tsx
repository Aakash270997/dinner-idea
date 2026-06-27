"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ResponseType } from "@/types";

interface InvitationSectionProps {
  onRespond: (response: ResponseType) => void;
}

const RESPONSES: { label: string; value: ResponseType; color: string; glow: string }[] = [
  {
    label: "❤️  Yes, I'd love to",
    value: "Yes",
    color: "from-rose-500/80 to-pink-600/80 hover:from-rose-500 hover:to-pink-600",
    glow: "shadow-rose-500/30",
  },
  {
    label: "😊  Maybe",
    value: "Maybe",
    color: "from-amber-500/70 to-orange-500/70 hover:from-amber-500 hover:to-orange-500",
    glow: "shadow-amber-500/30",
  },
  {
    label: "🙂  Not this time",
    value: "Not this time",
    color: "from-slate-600/60 to-slate-700/60 hover:from-slate-500/80 hover:to-slate-600/80",
    glow: "shadow-slate-500/20",
  },
];

export default function InvitationSection({ onRespond }: InvitationSectionProps) {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-8 pb-[env(safe-area-inset-bottom,24px)] bg-[#2e2e50] relative">
      {/* Floating dinner emojis */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {[
          { text: "🍽️", x: "8%", y: "15%", delay: 0 },
          { text: "🥂", x: "86%", y: "18%", delay: 0.5 },
          { text: "🕯️", x: "10%", y: "72%", delay: 1 },
          { text: "🌹", x: "84%", y: "68%", delay: 1.5 },
          { text: "🍷", x: "4%", y: "44%", delay: 0.8 },
          { text: "👨‍🍳", x: "88%", y: "44%", delay: 1.2 },
          { text: "✨", x: "50%", y: "7%", delay: 0.3 },
          { text: "🍝", x: "45%", y: "88%", delay: 0.9 },
        ].map((item, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl md:text-3xl"
            style={{ left: item.x, top: item.y }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 0.55, 0.55, 0], y: [0, -14, 0] }}
            transition={{
              opacity: { delay: item.delay, duration: 4, repeat: Infinity, ease: "easeInOut" },
              y: { delay: item.delay, duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            {item.text}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="relative max-w-md w-full z-10"
        style={{ padding: "0 10px" }}
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Card */}
        <div className="glass-card rounded-3xl p-8 md:p-10 text-center relative overflow-hidden flex flex-col gap-4" style={{ padding: "20px 10px " }}>
          {/* Gradient border top */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

          {/* Floating emoji */}
          <motion.div
            className="text-5xl mb-6"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            🍽️
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Dinner?
          </h2>

          <div className="text-white/60 text-base md:text-lg leading-relaxed mb-8 space-y-3">
            <p>
              I'd love to spend some time with you outside work
              and get to know you better.
            </p>
            <p className="text-white/70 font-medium">
              Would you like to join me for dinner sometime?
            </p>
            <p className="text-white/40 text-sm mt-4">
              No pressure at all. If you're busy or not interested,
              that's completely okay.
            </p>
          </div>

          {/* Response buttons */}
          <div className="space-y-3 flex flex-col gap-4">
            {RESPONSES.map((r, i) => (
              <motion.button
                key={r.value}
                className={`w-full py-4 px-6 rounded-xl bg-gradient-to-r ${r.color} text-white font-semibold text-base shadow-lg ${r.glow} transition-all duration-200`}
                style={{ padding: "5px" }}
                onClick={() => onRespond(r.value)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.4 }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {r.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Easter egg footer */}
        <motion.p
          className="text-center text-white/60 text-xs font-mono mt-5"
          style={{ marginTop: "20px" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          404: Confidence Not Found — just kidding 😅
        </motion.p>
      </motion.div>
    </section>
  );
}
