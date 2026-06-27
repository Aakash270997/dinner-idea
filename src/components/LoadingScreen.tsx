"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const TERMINAL_LINES = [
  "$ Initializing invitation...",
  "$ Loading confidence...",
  "$ Compiling courage...",
  "$ Connecting to Shrutika...",
  "$ No bugs detected.",
  "$ Launch successful. 🚀",
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { displayed, done } = useTypingAnimation(TERMINAL_LINES, 35, 400);

  useEffect(() => {
    if (done) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2e50]"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Ambient glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <motion.div
          className="relative w-full max-w-xl mx-4 m-4" style={{ padding: "0 12px" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Terminal window chrome */}
          <div className="rounded-md overflow-hidden shadow-2xl border border-white/10 backdrop-blur-xl min-h-[60vh] flex flex-col relative justify-center bg-[#0d0d14]/90">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10 absolute top-0 left-0 right-0" style={{ padding: "4px 8px" }}>
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 text-xs text-white/40 font-mono">
                invitation.sh
              </span>
            </div>

            {/* Terminal body */}
            <div className="bg-[#0d0d14]/90 px-6 py-6 font-mono text-sm" style={{ padding: "0 10px" }}>
              {TERMINAL_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  className="mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: displayed[i] ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {displayed[i] ? (
                    <span
                      className={
                        i === TERMINAL_LINES.length - 1
                          ? "text-green-400"
                          : i === 1 || i === 2
                            ? "text-yellow-400"
                            : i === 3
                              ? "text-blue-400"
                              : "text-green-300"
                      }
                    >
                      {displayed[i]}
                      {i === Math.min(displayed.length - 1, TERMINAL_LINES.length - 1) &&
                        !done && (
                          <span className="inline-block w-2 h-4 bg-green-400 ml-1 animate-pulse align-middle" />
                        )}
                    </span>
                  ) : null}
                </motion.div>
              ))}
            </div>
          </div>



          {/* Easter egg */}
          <p className="text-center text-white/20 text-xs font-mono mt-4">
            git commit -m &quot;finally asked her&quot;
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
