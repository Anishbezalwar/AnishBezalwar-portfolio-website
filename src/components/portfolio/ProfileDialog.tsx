"use client";

import React, { useEffect, useRef } from "react";
import { Mail, MapPin, FileDown, X, CircleDot, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/icons";
import { profileData } from "../../data/profile";

interface ProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProfileDialog({ open, onOpenChange }: ProfileDialogProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Focus management: move focus into dialog on open, restore on close
  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape key listener to close modal
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onOpenChange(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  const stackList = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Java",
    "C",
    "Tailwind CSS",
    "JWT Auth",
    "REST APIs",
    "Git",
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-hidden"
      role="presentation"
    >
      {/* Dynamic Overlay with Blur */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md animate-in fade-in-0 duration-200"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />

      {/* Luxury Border Container with Animated Rainbow Gradient Beam */}
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-dialog-title"
        className="relative z-50 w-full max-w-[380px] max-h-[82vh] rounded-3xl p-[2px] overflow-hidden shadow-[0_0_60px_rgba(20,184,166,0.35)] animate-in fade-in-0 zoom-in-95 duration-200 pointer-events-auto flex flex-col my-auto"
      >
        {/* Continuous Spinning Multi-Color Rainbow Border Beam */}
        <span className="absolute inset-[-1000%] animate-border-spin bg-[conic-gradient(from_0deg_at_50%_50%,#ff007f_0%,#7f00ff_20%,#00f2fe_40%,#4facfe_60%,#00ff87_80%,#ff007f_100%)] opacity-90" />

        {/* Inner Card Body — Luxurious Dark Glass Design */}
        <div className="relative w-full flex flex-col max-h-[calc(82vh-4px)] rounded-[22px] bg-gradient-to-b from-[#0C1019] via-[#080B12] to-[#04060A] text-white overflow-hidden border border-white/10">
          
          {/* Floating Premium Close Button (Top Right, Header Removed) */}
          <button
            ref={closeBtnRef}
            onClick={() => onOpenChange(false)}
            aria-label="Close profile modal"
            className="absolute top-3.5 right-3.5 z-30 rounded-full p-1.5 text-neutral-400 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 backdrop-blur-md transition-all cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Background Ambient Decorative Light Glow */}
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-teal-500/10 rounded-full blur-[70px] pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-[70px] pointer-events-none" />

          {/* Scrollable Main Content Area */}
          <div className="overflow-y-auto p-4 sm:p-5 space-y-3.5 custom-scrollbar relative z-10">
            
            {/* Profile Avatar & Primary Titles */}
            <div className="flex items-center gap-3 pt-1">
              <div className="relative p-[2px] rounded-full overflow-hidden shrink-0 shadow-lg shadow-teal-500/30">
                <span className="absolute inset-[-1000%] animate-border-spin bg-[conic-gradient(from_0deg,#14b8a6,#06b6d4,#8b5cf6,#ec4899,#14b8a6)]" />
                <div className="relative h-13 w-13 sm:h-14 sm:w-14 rounded-full overflow-hidden border-2 border-black bg-neutral-900">
                  <img
                    src="/profile.jpg"
                    alt={profileData.name}
                    className="h-full w-full object-cover scale-110 object-center"
                  />
                </div>
              </div>

              <div className="min-w-0 flex-1 pr-6">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-500/30 text-[9px] font-bold text-teal-300 mb-1 backdrop-blur-sm">
                  <Sparkles className="w-2.5 h-2.5 text-teal-400 animate-pulse" /> Verified Developer
                </div>
                <h2 id="profile-dialog-title" className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-white via-neutral-100 to-teal-300 bg-clip-text text-transparent truncate leading-tight">
                  {profileData.name}
                </h2>
                <p className="font-mono text-[11px] font-semibold text-teal-400 truncate mt-0.5">
                  {profileData.title}
                </p>
              </div>
            </div>

            {/* Status & Location Badges */}
            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-300 font-semibold shadow-sm backdrop-blur-sm">
                <CircleDot className="h-2.5 w-2.5 text-teal-400 animate-pulse" />
                {profileData.status}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 text-neutral-300 font-medium backdrop-blur-sm">
                <MapPin className="h-2.5 w-2.5 text-cyan-400" />
                {profileData.location}
              </span>
            </div>

            {/* Academic & Experience Quick Metric Highlights (3 Tile Grid) */}
            <div className="grid grid-cols-3 gap-1.5">
              <div className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition-all text-center backdrop-blur-sm">
                <span className="text-[9px] uppercase tracking-wider font-bold text-neutral-400 block">CGPA</span>
                <span className="text-xs sm:text-sm font-extrabold text-teal-300 font-mono block">8.00 / 10</span>
                <span className="text-[8.5px] text-teal-400/80 block font-semibold truncate">9.2 in 4th Sem</span>
              </div>

              <div className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition-all text-center backdrop-blur-sm">
                <span className="text-[9px] uppercase tracking-wider font-bold text-neutral-400 block">Internships</span>
                <span className="text-xs sm:text-sm font-extrabold text-cyan-300 font-mono block">4 Done</span>
                <span className="text-[8.5px] text-cyan-400/80 block font-semibold truncate">Full Stack & AI</span>
              </div>

              <div className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition-all text-center backdrop-blur-sm">
                <span className="text-[9px] uppercase tracking-wider font-bold text-neutral-400 block">Education</span>
                <span className="text-xs sm:text-sm font-extrabold text-purple-300 font-mono block">B.Tech CSE</span>
                <span className="text-[8.5px] text-purple-400/80 block font-semibold truncate">Batch 2028</span>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                Professional Bio
              </span>
              <p className="text-[11px] sm:text-xs leading-relaxed text-neutral-300 bg-white/[0.03] p-2.5 rounded-xl border border-white/10 shadow-inner backdrop-blur-sm">
                {profileData.bio}
              </p>
            </div>

            {/* Tech Stack Badges */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                Core Technologies
              </span>
              <div className="flex flex-wrap gap-1">
                {stackList.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-lg border border-teal-500/25 bg-teal-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-300 hover:bg-teal-500/20 hover:border-teal-400/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons Grid */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold text-neutral-200 transition-all hover:bg-white/[0.1] hover:text-white hover:border-purple-500/60 hover:shadow-[0_0_15px_rgba(168,85,247,0.35)] hover:scale-[1.03] active:scale-95 cursor-pointer shadow-sm backdrop-blur-sm group"
              >
                <GithubIcon className="h-3.5 w-3.5 text-purple-400 group-hover:scale-110 transition-transform" />
                GitHub
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold text-neutral-200 transition-all hover:bg-white/[0.1] hover:text-white hover:border-blue-500/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)] hover:scale-[1.03] active:scale-95 cursor-pointer shadow-sm backdrop-blur-sm group"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-blue-400 group-hover:scale-110 transition-transform" />
                LinkedIn
              </a>

              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold text-neutral-200 transition-all hover:bg-white/[0.1] hover:text-white hover:border-teal-500/60 hover:shadow-[0_0_15px_rgba(20,184,166,0.35)] hover:scale-[1.03] active:scale-95 cursor-pointer shadow-sm backdrop-blur-sm group"
              >
                <Mail className="h-3.5 w-3.5 text-teal-400 group-hover:scale-110 transition-transform" />
                Email
              </a>

              <a
                href="/ANISH_BEZALWAR_RESUME.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="ANISH_BEZALWAR_RESUME.pdf"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 px-3 py-2 text-[11px] font-bold text-white transition-all hover:opacity-95 hover:scale-[1.03] active:scale-95 shadow-md shadow-teal-500/20 cursor-pointer"
              >
                <FileDown className="h-3.5 w-3.5 text-white" />
                Resume PDF
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}



