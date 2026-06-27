"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import WelcomeSection from "@/components/WelcomeSection";
import AboutSection from "@/components/AboutSection";
import CodeSection from "@/components/CodeSection";
import InvitationSection from "@/components/InvitationSection";
import ResponseForm from "@/components/ResponseForm";
import SuccessScreen from "@/components/SuccessScreen";
import type { Section, ResponseType } from "@/types";

const PAGE_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.35, ease: "easeIn" as const } },
};

const VALID_SECTIONS: Section[] = [
  "welcome", "about", "code", "invitation", "form", "success",
];

// ── Inner component that reads searchParams ──────────────────────────────────
function InvitationApp() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Derive initial section from URL param (skip loading if already visited)
  const urlStep = searchParams.get("step") as Section | null;
  const urlResponse = searchParams.get("response") as ResponseType | null;

  const initialSection: Section =
    urlStep && VALID_SECTIONS.includes(urlStep) ? urlStep : "loading";

  const [section, setSection] = useState<Section>(initialSection);
  const [showLoading, setShowLoading] = useState(initialSection === "loading");
  const [response, setResponse] = useState<ResponseType>(urlResponse);
  const [userName, setUserName] = useState<string>("");

  // ── Sync URL whenever section changes ──────────────────────────────────────
  useEffect(() => {
    if (section === "loading") return; // no URL for loading screen

    const params = new URLSearchParams();
    params.set("step", section);
    if (response && (section === "form" || section === "success")) {
      params.set("response", response);
    }
    // pushState so browser back button works
    router.push(`?${params.toString()}`, { scroll: false });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section, response]);

  // ── Listen to browser back/forward (popstate via Next.js router) ──────────
  useEffect(() => {
    const stepFromUrl = searchParams.get("step") as Section | null;
    const respFromUrl = searchParams.get("response") as ResponseType | null;

    if (stepFromUrl && VALID_SECTIONS.includes(stepFromUrl)) {
      setSection(stepFromUrl);
      setShowLoading(false);
    }
    if (respFromUrl) {
      setResponse(respFromUrl);
    }
  }, [searchParams]);

  // ── Easter egg ─────────────────────────────────────────────────────────────
  useEffect(() => {
    console.log(
      "%c Thanks for visiting 😊 \n%c Made with ❤️ + React + Next.js",
      "color: #a855f7; font-size: 16px; font-weight: bold;",
      "color: #ffffff80; font-size: 12px;"
    );
    console.log(
      "%c git commit -m \"finally asked her\"",
      "color: #10b981; font-family: monospace; font-size: 13px;"
    );
  }, []);

  // ── Navigation helpers ─────────────────────────────────────────────────────
  const handleLoadingComplete = useCallback(() => {
    setShowLoading(false);
    setSection("welcome");
  }, []);

  const handleRespond = useCallback((r: ResponseType) => {
    setResponse(r);
    setSection("form");
  }, []);

  const handleFormSubmit = useCallback((r: ResponseType, name: string) => {
    setResponse(r);
    setUserName(name);
    setSection("success");
  }, []);

  return (
    <main className="relative min-h-screen">
      {/* ── Animated gradient background ── */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#080810]" />
        <motion.div
          className="absolute -top-1/2 -left-1/4 w-[80vw] h-[80vw] rounded-full bg-purple-900/20 blur-[120px]"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1/2 -right-1/4 w-[70vw] h-[70vw] rounded-full bg-blue-900/20 blur-[120px]"
          animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        />
        <motion.div
          className="absolute top-1/4 right-1/3 w-[40vw] h-[40vw] rounded-full bg-rose-900/10 blur-[100px]"
          animate={{ x: [0, 20, -20, 0], y: [0, -20, 20, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 10 }}
        />
      </div>

      {/* ── Grid overlay ── */}
      <div
        className="fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Loading screen ── */}
      <AnimatePresence>
        {showLoading && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {/* ── Main content sections ── */}
      {!showLoading && (
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {section === "welcome" && (
              <motion.div key="welcome" variants={PAGE_VARIANTS} initial="hidden" animate="visible" exit="exit">
                <WelcomeSection onNext={() => setSection("about")} />
              </motion.div>
            )}
            {section === "about" && (
              <motion.div key="about" variants={PAGE_VARIANTS} initial="hidden" animate="visible" exit="exit">
                <AboutSection onNext={() => setSection("code")} />
              </motion.div>
            )}
            {section === "code" && (
              <motion.div key="code" variants={PAGE_VARIANTS} initial="hidden" animate="visible" exit="exit">
                <CodeSection onNext={() => setSection("invitation")} />
              </motion.div>
            )}
            {section === "invitation" && (
              <motion.div key="invitation" variants={PAGE_VARIANTS} initial="hidden" animate="visible" exit="exit">
                <InvitationSection onRespond={handleRespond} />
              </motion.div>
            )}
            {section === "form" && (
              <motion.div key="form" variants={PAGE_VARIANTS} initial="hidden" animate="visible" exit="exit">
                <ResponseForm initialResponse={response} onSubmit={handleFormSubmit} />
              </motion.div>
            )}
            {section === "success" && (
              <motion.div key="success" variants={PAGE_VARIANTS} initial="hidden" animate="visible" exit="exit">
                <SuccessScreen response={response} userName={userName} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}

// ── Outer wrapper with Suspense (required for useSearchParams) ───────────────
export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#080810] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
      </div>
    }>
      <InvitationApp />
    </Suspense>
  );
}
