"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CODE_LINES = [
  { text: 'const developer = "Aakash";', tokens: ["keyword", "var", "operator", "string"] },
  { text: "", tokens: [] },
  { text: "function askForDinner() {", tokens: ["keyword", "fn", "punctuation"] },
  { text: '  return "Would you be interested in having dinner with me tonight?";', tokens: ["keyword", "string"] },
  { text: "}", tokens: ["punctuation"] },
  { text: "", tokens: [] },
  { text: "askForDinner();", tokens: ["fn", "punctuation"] },
];

const TOKEN_COLORS: Record<string, string> = {
  keyword: "text-purple-400",
  fn: "text-yellow-300",
  var: "text-blue-300",
  string: "text-emerald-300",
  operator: "text-white/60",
  punctuation: "text-white/60",
  default: "text-white/80",
};

function syntaxHighlight(line: string): React.ReactNode {
  if (line === "") return <br />;

  // Simple tokeniser
  const parts: { text: string; class: string }[] = [];
  const keywords = /\b(const|function|return)\b/g;
  const strings = /(".*?"|'.*?')/g;
  const fns = /\b([a-zA-Z_]\w*)\s*(?=\()/g;

  let last = 0;
  const matches: { index: number; length: number; cls: string }[] = [];

  let m: RegExpExecArray | null;
  const kw = new RegExp(keywords.source, "g");
  while ((m = kw.exec(line)) !== null)
    matches.push({ index: m.index, length: m[0].length, cls: TOKEN_COLORS.keyword });

  const str = new RegExp(strings.source, "g");
  while ((m = str.exec(line)) !== null)
    matches.push({ index: m.index, length: m[0].length, cls: TOKEN_COLORS.string });

  const fn = new RegExp(fns.source, "g");
  while ((m = fn.exec(line)) !== null)
    matches.push({ index: m.index, length: m[1].length, cls: TOKEN_COLORS.fn });

  matches.sort((a, b) => a.index - b.index);

  // De-overlap
  const clean: typeof matches = [];
  for (const match of matches) {
    if (clean.length === 0 || match.index >= clean[clean.length - 1].index + clean[clean.length - 1].length) {
      clean.push(match);
    }
  }

  for (const match of clean) {
    if (match.index > last)
      parts.push({ text: line.slice(last, match.index), class: "text-white/80" });
    parts.push({ text: line.slice(match.index, match.index + match.length), class: match.cls });
    last = match.index + match.length;
  }
  if (last < line.length)
    parts.push({ text: line.slice(last), class: "text-white/80" });

  return (
    <>
      {parts.map((p, i) => (
        <span key={i} className={p.class}>{p.text}</span>
      ))}
    </>
  );
}

interface CodeSectionProps {
  onNext: () => void;
}

export default function CodeSection({ onNext }: CodeSectionProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    let current = 0;
    function typeNextLine() {
      if (current < CODE_LINES.length) {
        current++;
        setVisibleLines(current);
        const delay = CODE_LINES[current - 1].text === "" ? 150 : 500;
        setTimeout(typeNextLine, delay);
      } else {
        setTimeout(() => setShowOutput(true), 600);
        setTimeout(() => setShowButton(true), 1100);
      }
    }
    setTimeout(typeNextLine, 400);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-16 relative">
      {/* Floating dinner emojis — same as Welcome */}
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

      <div className="max-w-2xl w-full relative z-10">
        <motion.div
          style={{ padding: "0 12px", background: "transparent" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* VS Code window chrome */}
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 min-h-[60vh]">
            {/* Tab bar */}
            <div className="flex items-center bg-[#1e1e2e] border-b border-white/10 px-4" style={{ padding: "4px 8px" }}>
              <div className="flex gap-1.5 py-3 mr-4">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex">
                <div className="px-4 py-2 bg-[#12121c] text-white/60 text-xs font-mono rounded-t-md border-t border-l border-r border-white/10 -mb-px">
                  invitation.ts
                </div>
              </div>
            </div>

            {/* Editor area */}
            <div className="bg-[#12121c] flex" style={{ padding: "8px" }}>
              {/* Line numbers */}
              <div className="text-right px-4 py-5 text-white/20 font-mono text-sm select-none border-r border-white/5" style={{ padding: "0 8px" }}>
                {CODE_LINES.map((_, i) => (
                  <div key={i} className="leading-7">
                    {i + 1}
                  </div>
                ))}
              </div>

              {/* Code */}
              <div className="px-5 py-5 font-mono text-sm flex-1 overflow-x-auto">
                {CODE_LINES.map((line, i) => (
                  <div key={i} className="leading-7 min-h-[1.75rem]">
                    <AnimatePresence>
                      {i < visibleLines && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.15 }}
                        >
                          {syntaxHighlight(line.text)}
                          {/* Cursor on current line */}
                          {i === visibleLines - 1 && !showOutput && (
                            <span className="inline-block w-0.5 h-4 bg-white/70 ml-0.5 animate-pulse align-middle" />
                          )}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal output panel */}
            <AnimatePresence>
              {showOutput && (
                <motion.div
                  className="bg-[#0d0d14] border-t border-white/10 px-5 py-4"
                  style={{ marginTop: "10px" }}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="text-white/30 text-xs font-mono mb-2 uppercase tracking-widest">Terminal</p>
                  <p className="font-mono text-sm text-green-400">
                    ▶ Program executed successfully.
                  </p>
                  <p className="font-mono text-sm text-white/40 mt-1">
                    &quot;Would you like to have dinner with me?&quot;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action button */}
          <AnimatePresence>
            {showButton && (
              <motion.div
                className="mt-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <button
                  className="btn-primary w-full"
                  onClick={onNext}
                >
                  View Output
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
