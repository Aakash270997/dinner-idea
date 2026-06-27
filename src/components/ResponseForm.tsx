"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FormData, ResponseType } from "@/types";
import { submitForm } from "@/lib/submitForm";

interface ResponseFormProps {
  initialResponse: ResponseType;
  onSubmit: (response: ResponseType, name: string) => void;
}

function getDeviceType(): string {
  if (typeof window === "undefined") return "Unknown";
  const ua = navigator.userAgent;
  if (/Mobile|Android|iPhone|iPad/.test(ua)) return "Mobile";
  return "Desktop";
}

function getBrowser(): string {
  if (typeof window === "undefined") return "Unknown";
  const ua = navigator.userAgent;
  if (ua.includes("Chrome") && !ua.includes("Edg")) return "Chrome";
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Safari") && !ua.includes("Chrome")) return "Safari";
  if (ua.includes("Edg")) return "Edge";
  return "Other";
}

const FIELD_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function ResponseForm({ initialResponse, onSubmit }: ResponseFormProps) {
  const now = new Date();

  const [form, setForm] = useState<FormData>({
    name: "",
    response: initialResponse,
    day: "",
    time: "",
    cuisine: "",
    restaurant: "",
    message: "",
    date: now.toLocaleDateString(),
    currentTime: now.toLocaleTimeString(),
    browser: getBrowser(),
    device: getDeviceType(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your name 😊");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await submitForm(form);
    } catch {
      // no-cors mode — treat as success
    } finally {
      setLoading(false);
      onSubmit(form.response, form.name);
    }
  }

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-[5px] px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/40 transition-all duration-200 text-sm";

  const fields = [
    { label: "Full Name", name: "name", type: "text", placeholder: "Your name", required: true },
    {
      label: "Preferred Day",
      name: "day",
      type: "text",
      placeholder: "e.g. Saturday, any weekday…",
      suggestions: ["Today"],
    },
    {
      label: "Preferred Time",
      name: "time",
      type: "text",
      placeholder: "e.g. 7 PM",
      suggestions: ["7 PM", "8 PM", "9 PM"],
    },
    { label: "Favourite Cuisine", name: "cuisine", type: "text", placeholder: "e.g. Italian, Indian…" },
    {
      label: "Place/Restaurant",
      name: "restaurant",
      type: "text",
      placeholder: "e.g. Sector 18 Market, Cafe...",
      suggestions: ["Sector 18 Market"],
    },
  ];

  // Scroll to top when form mounts (important on mobile)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-8 pb-[env(safe-area-inset-bottom,24px)] bg-[#2e2e50]" style={{ padding: "40px 0px" }}>
      <motion.div
        className="max-w-md w-full"
        style={{ padding: "0 10px" }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="glass-card rounded-3xl p-5 sm:p-8" style={{ padding: "20px 0" }}>
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            style={{ marginBottom: "20px" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <motion.div
              className="text-4xl mb-3"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
              {initialResponse === "Yes"
                ? "🎉"
                : initialResponse === "Maybe"
                  ? "🤔"
                  : "💙"}
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-1">
              {initialResponse === "Yes"
                ? "That's wonderful!"
                : initialResponse === "Maybe"
                  ? "No worries at all!"
                  : "Thank you for being honest!"}
            </h2>
            <p className="text-white/40 text-sm">
              Response:{" "}
              <span className="text-purple-400 font-mono">{initialResponse}</span>
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4 flex flex-col gap-4" style={{ padding: "0 10px", marginBottom: "12px" }}>
            {/* Response hidden-but-shown field */}
            <motion.div custom={0} variants={FIELD_VARIANTS} initial="hidden" animate="visible">
              <label className="block text-white/50 text-xs mb-1.5 font-mono uppercase tracking-wider" style={{ marginBottom: "6px" }}>
                Response
              </label>
              <input
                className={`${inputClass} text-purple-300 font-mono`}
                style={{ padding: "4px" }}
                value={initialResponse ?? ""}
                readOnly
                name="response"
              />
            </motion.div>

            {fields.map((f, i) => (
              <motion.div
                key={f.name}
                custom={i + 1}
                variants={FIELD_VARIANTS}
                initial="hidden"
                animate="visible"
              >
                <label className="block text-white/50 text-xs mb-1.5 font-mono uppercase tracking-wider" style={{ marginBottom: "6px" }}>
                  {f.label}
                  {f.required && <span className="text-rose-400 ml-1">*</span>}
                </label>
                <input
                  type={f.type}
                  name={f.name}
                  placeholder={f.placeholder}
                  value={(form[f.name as keyof FormData] ?? "") as string}
                  onChange={handleChange}
                  className={inputClass}
                  style={{ padding: "4px" }}
                  required={f.required}
                />
                {f.suggestions && (
                  <div className="flex gap-2 mt-2 flex-wrap" style={{ marginTop: "8px" }}>
                    {f.suggestions.map((sug) => {
                      const isToday = sug === "Today";
                      return (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, [f.name]: sug }))}
                          className={
                            isToday
                              ? "text-xs bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold px-3 py-1 rounded-full border border-transparent shadow-md shadow-pink-500/25 transition-all duration-200"
                              : "text-xs bg-white/10 hover:bg-white/20 text-white/80 rounded-full border border-white/5 transition-all duration-200"
                          }
                          style={{ padding: "2px 10px" }}
                        >
                          {sug}
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ))}

            {/* Message */}
            <motion.div
              custom={fields.length + 1}
              variants={FIELD_VARIANTS}
              initial="hidden"
              animate="visible"
            >
              <label className="block text-white/50 text-xs mb-1.5 font-mono uppercase tracking-wider" style={{ marginBottom: "6px" }}>
                Message
              </label>
              <textarea
                name="message"
                placeholder="Anything you'd like to add? 😊"
                value={form.message}
                onChange={handleChange}
                rows={3}
                className={`${inputClass} resize-none`}
                style={{ padding: "4px" }}
              />
            </motion.div>

            {error && (
              <p className="text-rose-400 text-sm font-mono">{error}</p>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              className="btn-primary w-full mt-2 py-4 text-base"
              disabled={loading}
              custom={fields.length + 2}
              variants={FIELD_VARIANTS}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting…
                </span>
              ) : (
                "Submit Response ✨"
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
