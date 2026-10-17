"use client";

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import {
  User,
  Rocket,
  Compass,
  Target,
  Award,
  CheckCircle2,
  Sparkles,
  MousePointerClick,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

// Custom hook to track window width using useSyncExternalStore
function subscribeWindowResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}
function getWindowWidthSnapshot() {
  return typeof window !== "undefined" ? window.innerWidth : 1024;
}
function getServerWindowWidthSnapshot() {
  return 1024;
}
function useWindowWidth() {
  return useSyncExternalStore(
    subscribeWindowResize,
    getWindowWidthSnapshot,
    getServerWindowWidthSnapshot
  );
}

// Custom hook for prefers-reduced-motion using useSyncExternalStore
function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}
function getReducedMotionSnapshot() {
  return typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}
function getServerReducedMotionSnapshot() {
  return false;
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
}

// Reusable Keyword Highlight Component
interface KeywordProps {
  children: React.ReactNode;
  variant?: "teal" | "cyan" | "purple" | "pink";
}

const variantStyles = {
  teal: "bg-teal-500/15 border-teal-500/40 text-teal-300 shadow-[0_0_10px_rgba(20,184,166,0.15)]",
  cyan: "bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.15)]",
  purple: "bg-purple-500/15 border-purple-500/40 text-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.15)]",
  pink: "bg-pink-500/15 border-pink-500/40 text-pink-300 shadow-[0_0_10px_rgba(236,72,153,0.15)]",
};

function Keyword({ children, variant = "teal" }: KeywordProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 my-0.5 rounded-md text-xs sm:text-sm font-semibold border transition-colors ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [animatingOut, setAnimatingOut] = useState<number | null>(null);

  const windowWidth = useWindowWidth();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTransitioningRef = useRef(false);

  const cards = [
    {
      id: "who-i-am",
      title: "Who I Am",
      icon: User,
      color: "teal",
      bgGradient: "from-[#0B1E28] via-[#0E1626] to-[#0D111C]",
      borderColor: "border-teal-500/60",
      activeGlow: "shadow-[0_25px_60px_rgba(20,184,166,0.35)]",
      ambientGlow: "from-teal-500/25 via-cyan-500/10 to-transparent",
      iconBg: "bg-teal-500/20 text-teal-300 border border-teal-500/40",
      accentGradient: "from-teal-400 via-cyan-400 to-teal-200",
      badgeStyle: "bg-teal-500/15 border-teal-500/40 text-teal-300",
      description: (
        <>
          I am a <Keyword variant="cyan">Computer Science and Engineering</Keyword> student at St. Vincent Pallotti College of Engineering & Technology, building a strong foundation in software development and computer science fundamentals. I work with <Keyword variant="teal">React.js</Keyword>, Next.js, <Keyword variant="teal">Node.js</Keyword>, Express.js, and <Keyword variant="teal">MongoDB</Keyword> to develop responsive, full-stack web applications.
        </>
      ),
      tags: ["Computer Science", "React.js & Next.js", "Node.js & Express", "MongoDB"],
    },
    {
      id: "my-journey",
      title: "My Journey",
      icon: Rocket,
      color: "cyan",
      bgGradient: "from-[#082236] via-[#0A1828] to-[#0D111C]",
      borderColor: "border-cyan-500/60",
      activeGlow: "shadow-[0_25px_60px_rgba(6,182,212,0.35)]",
      ambientGlow: "from-cyan-500/25 via-teal-500/10 to-transparent",
      iconBg: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40",
      accentGradient: "from-cyan-400 via-purple-400 to-cyan-200",
      badgeStyle: "bg-cyan-500/15 border-cyan-500/40 text-cyan-300",
      description: (
        <>
          My journey started with programming fundamentals and grew into <Keyword variant="cyan">Full-Stack Development</Keyword>. Through academic projects, specialized training, and internships in <Keyword variant="purple">Python</Keyword>, <Keyword variant="purple">Java</Keyword>, and <Keyword variant="pink">Android Development</Keyword>, I continue to strengthen my programming skills and practical understanding of software engineering.
        </>
      ),
      tags: ["Full-Stack Dev", "Java Foundations", "Python Full Stack", "Android Dev"],
    },
    {
      id: "what-drives-me",
      title: "What Drives Me",
      icon: Compass,
      color: "purple",
      bgGradient: "from-[#1B1033] via-[#140D26] to-[#0D111C]",
      borderColor: "border-purple-500/60",
      activeGlow: "shadow-[0_25px_60px_rgba(168,85,247,0.35)]",
      ambientGlow: "from-purple-500/25 via-pink-500/10 to-transparent",
      iconBg: "bg-purple-500/20 text-purple-300 border border-purple-500/40",
      accentGradient: "from-purple-400 via-pink-400 to-purple-200",
      badgeStyle: "bg-purple-500/15 border-purple-500/40 text-purple-300",
      description: (
        <>
          I enjoy solving programming challenges and turning ideas into useful applications. My interests include <Keyword variant="purple">Data Structures and Algorithms (DSA)</Keyword>, object-oriented programming, <Keyword variant="pink">Database Design</Keyword>, <Keyword variant="teal">REST APIs</Keyword>, <Keyword variant="teal">JWT Authentication</Keyword>, and building clean, maintainable user interfaces.
        </>
      ),
      tags: ["DSA & OOPs", "REST APIs", "JWT Auth", "Database Design"],
    },
    {
      id: "my-vision",
      title: "My Vision",
      icon: Target,
      color: "pink",
      bgGradient: "from-[#2A0E2D] via-[#1A0A1F] to-[#0D111C]",
      borderColor: "border-pink-500/60",
      activeGlow: "shadow-[0_25px_60px_rgba(236,72,153,0.35)]",
      ambientGlow: "from-pink-500/25 via-purple-500/10 to-transparent",
      iconBg: "bg-pink-500/20 text-pink-300 border border-pink-500/40",
      accentGradient: "from-pink-400 via-teal-400 to-pink-200",
      badgeStyle: "bg-pink-500/15 border-pink-500/40 text-pink-300",
      description: (
        <>
          My goal is to become a skilled Software Engineer who builds secure, <Keyword variant="pink">Scalable Software</Keyword>. I am continuously improving my development skills while exploring <Keyword variant="purple">Backend System Design</Keyword>, <Keyword variant="teal">Cloud Technologies</Keyword>, and <Keyword variant="cyan">DevOps</Keyword> to prepare for real-world engineering challenges.
        </>
      ),
      tags: ["Scalable Software", "Backend System Design", "Cloud Technologies", "DevOps"],
    },
  ];

  const storySteps = [
    { title: "Beginning", desc: "Started my Computer Science journey with fundamental algorithms and C programming." },
    { title: "Curiosity & OOP", desc: "Dived into Object-Oriented Programming with Java, building strong logical problem-solving skills." },
    { title: "Web Development", desc: "Mastered HTML, CSS, JavaScript, and Tailwind CSS to construct intuitive frontends." },
    { title: "Full Stack Mastery", desc: "Adopted React.js, Next.js, Node.js, Express.js, and MongoDB to build production-grade MERN applications." },
    { title: "Domain Exposure", desc: "Completed 4 domain internships across Ethical Hacking (Kali Linux), Python, Java, and Android Development." },
    { title: "Future Goals", desc: "Focusing on distributed backend architecture, system design, and open-source contribution." },
  ];

  const handleNextCard = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    if (prefersReducedMotion) {
      setActiveIndex((prev) => (prev + 1) % cards.length);
      isTransitioningRef.current = false;
      return;
    }

    setAnimatingOut(activeIndex);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
      setAnimatingOut(null);
      isTransitioningRef.current = false;
    }, 280);
  }, [activeIndex, cards.length, prefersReducedMotion]);

  const handleSelectCard = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex || isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      setActiveIndex(targetIdx);
      setTimeout(() => {
        isTransitioningRef.current = false;
      }, 280);
    },
    [activeIndex]
  );

  // Auto-cycle downward slide every 4 seconds when not hovered
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNextCard();
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, handleNextCard]);

  const activeCard = cards[activeIndex];

  // Responsive offsets for cascading depth arrangement
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const yStep = isMobile ? 10 : isTablet ? 14 : 16;

  return (
    <section id="about" className="py-24 bg-[#080B11] text-white relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold mb-3 shadow-sm">
            <User className="w-3.5 h-3.5" /> Professional Background & Profile
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Anish Bezalwar</span>
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Passionate Full-Stack Developer and 4th Semester Computer Science student with an 8.00 CGPA (9.2 SGPA) at St. Vincent Pallotti College of Engineering & Technology.
          </p>

          {/* Interactive Hint Indicator */}
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-900/90 border border-neutral-800 text-[11px] text-neutral-400 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>{isHovered ? "Auto-cycle paused on hover" : "Auto-cycles downward every 4s • Click card to advance"}</span>
          </div>
        </div>

        {/* Dynamic Ambient Glow Behind Deck (Perfectly Centered) */}
        <div className="relative w-full max-w-4xl mx-auto mb-16 flex flex-col items-center">
          <div className={`absolute -inset-4 bg-gradient-to-r ${activeCard.ambientGlow} blur-3xl opacity-60 transition-all duration-700 pointer-events-none rounded-full`} />

          {/* 3D Cascading Stacked Cards Deck Container (Perfectly Centered) */}
          <div
            className="relative w-full max-w-[94%] sm:max-w-[580px] md:max-w-[680px] lg:max-w-[760px] h-[460px] sm:h-[400px] flex items-center justify-center cursor-pointer mx-auto"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ perspective: "1000px" }}
          >
            {cards.map((card, idx) => {
              const IconComponent = card.icon;
              const stackPos = (idx - activeIndex + cards.length) % cards.length;
              const isFront = stackPos === 0;
              const isDropping = animatingOut === idx;

              // Compute 3D parameters:
              // Front card: Dead-centered at x=0, y=0, scale=1
              // Receding cards (stackPos 1, 2, 3): Centered horizontally, layered upward with scale depth
              const xVal = isDropping ? 0 : 0;
              const yVal = isDropping ? 140 : -stackPos * yStep;
              const scaleVal = isDropping ? 0.94 : 1 - stackPos * 0.045;
              const rotateYVal = isDropping ? 0 : 0;
              const rotateZVal = isDropping ? 3 : 0;
              const zIndexVal = isDropping ? 50 : 40 - stackPos * 10;
              const opacityVal = isDropping ? 0 : isFront ? 1 : Math.max(0.45, 0.94 - stackPos * 0.16);

              return (
                <motion.div
                  key={card.id}
                  onClick={() => {
                    if (!isFront) {
                      handleSelectCard(idx);
                    } else {
                      handleNextCard();
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`About section card ${idx + 1} of ${cards.length}: ${card.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (!isFront) handleSelectCard(idx);
                      else handleNextCard();
                    }
                  }}
                  animate={{
                    x: xVal,
                    y: yVal,
                    scale: scaleVal,
                    rotateY: prefersReducedMotion ? 0 : rotateYVal,
                    rotateZ: prefersReducedMotion ? 0 : rotateZVal,
                    zIndex: zIndexVal,
                    opacity: opacityVal,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.1 : isDropping ? 0.28 : 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`absolute w-full p-5 sm:p-7 rounded-3xl bg-gradient-to-br ${card.bgGradient} border ${
                    isFront
                      ? `${card.borderColor} ${card.activeGlow}`
                      : "border-neutral-800/90 shadow-2xl hover:border-neutral-700/80 cursor-pointer"
                  } transition-shadow duration-500 overflow-hidden backdrop-blur-2xl select-none focus:outline-none focus:ring-2 focus:ring-teal-400`}
                >
                  {/* Top Accent Gradient Bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${card.accentGradient}`} />

                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className={`p-3 sm:p-3.5 rounded-2xl ${card.iconBg} shadow-md`}>
                        <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                          {card.title}
                        </h3>
                        {isFront && (
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-400 flex items-center gap-1 mt-0.5">
                            <MousePointerClick className="w-3 h-3 animate-bounce" /> Click card to advance
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-black/60 border border-neutral-800/80 text-xs font-mono font-bold text-neutral-300">
                      0{idx + 1} / 04
                    </span>
                  </div>

                  {/* Body Paragraph with Keyword Highlights */}
                  <div className="text-xs sm:text-sm text-neutral-200 leading-relaxed mb-5">
                    {card.description}
                  </div>

                  {/* Key Skill Badges */}
                  <div className="pt-3 border-t border-neutral-800/80 flex flex-wrap gap-2">
                    {card.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-3 py-1 rounded-xl text-[11px] sm:text-xs font-bold border ${
                          isFront ? card.badgeStyle : "bg-neutral-900/90 border-neutral-800 text-neutral-400"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Centered Deck Pagination Navigation */}
          <div className="mt-6 flex items-center justify-center gap-2 sm:gap-3 flex-wrap z-20">
            {cards.map((c, i) => {
              const isCurrent = activeIndex === i;
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectCard(i)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer border ${
                    isCurrent
                      ? `${c.badgeStyle} shadow-[0_0_15px_rgba(20,184,166,0.3)] scale-105`
                      : "bg-neutral-900/80 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                  }`}
                  aria-label={`Switch to ${c.title}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isCurrent ? "bg-current animate-pulse" : "bg-neutral-600"}`} />
                  <span>{c.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Progression Milestone Flow Grid */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#030611] border border-teal-500/30 shadow-[0_25px_70px_rgba(0,0,0,0.85)] relative overflow-hidden max-w-7xl w-full mx-auto">
          {/* Subtle Ambient Radial Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-900/20 via-purple-950/15 to-transparent pointer-events-none z-0" />

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 relative z-10 gap-4 border-b border-teal-500/20 pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold mb-2 shadow-sm">
                <Layers className="w-3.5 h-3.5 text-teal-400" />
                <span>Structured CS & Engineering Roadmap</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5 tracking-tight">
                <Award className="w-7 h-7 text-teal-400" /> Progression Milestone Flow
              </h3>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-neutral-900/90 border border-teal-500/30 backdrop-blur-md text-xs font-bold text-teal-300 shadow-md">
              <span>6 Sequential Engineering Phases</span>
            </div>
          </div>

          {/* Milestone Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {storySteps.map((step, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-2xl bg-[#060C1B]/90 border border-teal-500/30 hover:border-teal-400 relative overflow-hidden transition-all duration-300 shadow-[0_12px_35px_rgba(0,0,0,0.85)] hover:shadow-[0_0_35px_rgba(45,212,191,0.35)] backdrop-blur-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="px-3 py-1 rounded-lg bg-teal-500/15 border border-teal-500/40 text-teal-300">
                      <span className="text-xs font-black uppercase tracking-wider">
                        Step 0{idx + 1}
                      </span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  </div>

                  <h4 className="text-lg font-extrabold text-white mb-2.5 relative z-10 group-hover:text-teal-200 transition-colors drop-shadow-md">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-300 font-medium leading-relaxed relative z-10">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-teal-500/20 flex items-center justify-between relative z-10 text-[11px] font-mono">
                  <span className="text-slate-400 font-semibold">Verified Milestone</span>
                  <span className="font-bold text-teal-300">Phase 0{idx + 1} Complete</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
