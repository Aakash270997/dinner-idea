"use client";

import { motion } from "framer-motion";

const CARDS = [
  { icon: "👨‍💻", title: "Software Engineer", color: "from-violet-500/20 to-purple-500/10" },
  { icon: "☕", title: "Coffee Lover", color: "from-amber-500/20 to-orange-500/10" },
  { icon: "🚀", title: "Loves building cool things", color: "from-emerald-500/20 to-green-500/10" },
  { icon: "😊", title: "Tries to make people smile", color: "from-pink-500/20 to-rose-500/10" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

interface AboutSectionProps {
  onNext: () => void;
}

export default function AboutSection({ onNext }: AboutSectionProps) {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#2E2D50]" style={{ padding: "0 8px" }}>
      <div className="max-w-lg w-full flex flex-col gap-4">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Avatar */}
          <motion.div
            className="relative inline-block mb-5"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 flex items-center justify-center text-4xl font-bold text-white shadow-2xl shadow-purple-500/30 mx-auto">
              A
            </div>
            {/* Status dot */}
            <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-[#0a0a0f] shadow-lg shadow-green-400/50" />
          </motion.div>

          <motion.h2
            className="text-3xl font-bold text-white mb-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Aakash
          </motion.h2>
          <motion.p
            className="text-white/40 font-mono text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            @Engineer
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="space-y-3 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {CARDS.map((card) => (
            <motion.div
              key={card.title}
              className={`glass-card about-des rounded-2xl px-3 py-4 flex items-center gap-4 bg-linear-to-r ${card.color} cursor-default`}
              variants={cardVariants}
              whileHover={{ scale: 1.02, x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-2xl">{card.icon}</span>
              <span className="text-white/80 font-medium">{card.title}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Badge */}
        <motion.div
          className="glass-card about-des rounded-2xl px-5 py-3 mb-8 text-center border border-purple-500/20"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/40 text-xs font-mono mb-0.5">Current project</p>
          <p className="text-white/70 font-mono text-sm">
            📦 Dinner Invitation{" "}
            <span className="text-purple-400">v1.0</span>
          </p>
        </motion.div>

        {/* Button */}
        <motion.button
          className="btn-primary w-full"
          onClick={onNext}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Continue
        </motion.button>
      </div>
    </section>
  );
}
