"use client";

import { motion } from "framer-motion";

interface WelcomeSectionProps {
  onNext: () => void;
}

export default function WelcomeSection({ onNext }: WelcomeSectionProps) {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative bg-[#2e2e50]">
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
        className="relative max-w-md w-full" style={{ padding: "10px" }}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Glass card */}
        <div className="glass-card rounded-3xl p-8 md:p-10 text-center" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {/* Greeting emoji */}
          <motion.div
            className="text-5xl mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            👋
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Hello
          </motion.h1>

          <motion.div
            className="text-white/60 text-base md:text-lg leading-relaxed mb-8 space-y-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            <p>As a Software Engineer,</p>
            <p>I thought sending a normal message would be boring.</p>
            <p className="mt-2">So I built a small website instead.</p>
            <p className="text-white/40 text-sm mt-4 font-mono">
              // Hope this makes you smile 😊
            </p>
          </motion.div>

          <motion.button
            className="btn-primary w-full"
            style={{ marginTop: "10px" }}
            onClick={onNext}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Run Project
            <span className="ml-2 inline-block">→</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
