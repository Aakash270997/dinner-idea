"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ResponseType } from "@/types";

interface SuccessScreenProps {
  response: ResponseType;
  userName?: string;
}

export default function SuccessScreen({ response, userName }: SuccessScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const displayName = userName && userName.trim() ? userName.trim() : "there";

  let emoji = "🎉";
  let heading = "Thank you 😊";
  let subtext = `I'm really looking forward to it, ${displayName}.\nI'll message you soon!`;
  let color = "from-rose-500/30 to-pink-600/20";

  if (response === "Maybe") {
    emoji = "😊";
    heading = `Thanks for letting me know, ${displayName}.`;
    subtext = "Whenever you're comfortable or free,\nwe can figure something out!";
    color = "from-amber-500/30 to-orange-500/20";
  } else if (response === "Not this time") {
    emoji = "🌸";
    heading = `Thank you for your honesty, ${displayName}.`;
    subtext = "I'm really glad you visited my website.\nHave an amazing day!";
    color = "from-blue-500/30 to-indigo-500/20";
  }

  useEffect(() => {
    if (response !== "Yes") return;

    let animationId: number;
    import("canvas-confetti").then((mod) => {
      const confetti = mod.default;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const myConfetti = confetti.create(canvas, { resize: true });

      function shoot() {
        myConfetti({
          particleCount: 60,
          spread: 80,
          origin: { x: Math.random(), y: 0.4 },
          colors: ["#f43f5e", "#a855f7", "#3b82f6", "#f59e0b", "#10b981"],
          scalar: 1.1,
        });
      }

      let count = 0;
      function loop() {
        if (count < 8) {
          shoot();
          count++;
          animationId = window.setTimeout(loop, 350) as unknown as number;
        }
      }
      loop();
    });

    return () => clearTimeout(animationId);
  }, [response]);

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

      {response === "Yes" && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 w-full h-full pointer-events-none z-50"
        />
      )}

      <motion.div
        className="relative max-w-md w-full text-center z-10"
        style={{ padding: "0 10px" }}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`glass-card rounded-3xl p-10 bg-gradient-to-br ${color} relative overflow-hidden`}
          style={{ padding: "40px 0" }}
        >
          {/* Top border glow */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* Emoji */}
          <motion.div
            className="text-6xl mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 180 }}
          >
            {emoji}
          </motion.div>

          {/* Heading */}
          <motion.h2
            className="text-3xl font-bold text-white mb-4 tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {heading}
          </motion.h2>

          {/* Subtext */}
          <motion.div
            className="text-white/60 text-lg leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {subtext.split("\n").map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </motion.div>

          {/* Footer easter egg */}
          <motion.p
            className="text-white/20 text-xs font-mono mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            npm run dinner-date ✨
          </motion.p>
        </div>

        {/* Made with */}
        <motion.p
          className="text-white/20 text-xs mt-6 font-mono"
          style={{ marginTop: "20px" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Made with ❤️ + some coding + emotions
        </motion.p>
      </motion.div>
    </section>
  );
}
