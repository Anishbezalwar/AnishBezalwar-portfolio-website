"use client";

import React from "react";
import { ArrowRight, FileDown, Sparkles, Code2, MapPin, Terminal, CheckCircle2 } from "lucide-react";
import { profileData } from "../../data/profile";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

import { useTypedRoles } from "../../hooks/useTypedRoles";

export default function HeroSection() {
  const { displayedText } = useTypedRoles();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-black text-white"
    >
      {/* Background Gradients & Glow Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-500/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/15 rounded-full blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px]" />

        {/* CSS Grid Pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.15) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/90 border border-neutral-800 shadow-xl backdrop-blur-md mb-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500" />
          </span>
          <span className="text-xs font-semibold text-neutral-300">
            {profileData.status}
          </span>
          <span className="text-neutral-600">•</span>
          <span className="text-xs font-semibold text-teal-400 flex items-center gap-1">
            <MapPin className="w-3 h-3" /> Nagpur, India
          </span>
        </div>

        {/* Hello Greeting */}
        <p className="text-lg sm:text-xl font-medium text-neutral-400 mb-2 tracking-wide">
          Hello 👋 I'm
        </p>

        {/* Main Name Heading */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6">
          <span className="bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent">
            ANISH BEZALWAR
          </span>
        </h1>

        {/* Animated Role Subtitle */}
        <div className="h-12 flex items-center justify-center mb-8 max-w-full overflow-hidden">
          <span className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent flex items-center justify-center gap-2 font-mono max-w-full overflow-hidden">
            <Terminal className="w-6 h-6 text-teal-400 shrink-0" />
            <span className="truncate">{displayedText}</span>
            <span className="inline-block w-0.5 h-7 bg-teal-400 animate-pulse ml-0.5 shrink-0" />
          </span>
        </div>

        {/* Bio Summary */}
        <p className="max-w-2xl text-sm sm:text-base text-neutral-400 leading-relaxed mb-10">
          MERN Stack Developer & Computer Science Student at{" "}
          <strong className="text-neutral-200">{profileData.college}</strong>. Specializing in high-performance Web Applications, RESTful API Engineering, and Scalable Backend Systems.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button
            onClick={() => scrollTo("projects")}
            className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 text-sm font-bold text-white shadow-xl shadow-teal-500/20 hover:scale-[1.02] transition-all cursor-pointer group"
          >
            <span>View Featured Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollTo("resume")}
            className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 text-sm font-bold text-neutral-200 hover:border-teal-500/50 hover:text-white transition-all cursor-pointer"
          >
            <FileDown className="w-4 h-4 text-teal-400" />
            <span>Download Resume</span>
          </button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl pt-8 border-t border-neutral-900">
          <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800/60 backdrop-blur-sm">
            <p className="text-2xl font-black text-white">8.00</p>
            <p className="text-xs text-neutral-400 font-medium">B.Tech CGPA (Current)</p>
          </div>
          <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800/60 backdrop-blur-sm">
            <p className="text-2xl font-black text-teal-400">9.2</p>
            <p className="text-xs text-neutral-400 font-medium">Semester 4 SGPA</p>
          </div>
          <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800/60 backdrop-blur-sm">
            <p className="text-2xl font-black text-purple-400">4</p>
            <p className="text-xs text-neutral-400 font-medium">Domain Internships & Training</p>
          </div>
          <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800/60 backdrop-blur-sm">
            <p className="text-2xl font-black text-blue-400">5</p>
            <p className="text-xs text-neutral-400 font-medium">Verified Certifications</p>
          </div>
        </div>
      </div>
    </section>
  );
}
