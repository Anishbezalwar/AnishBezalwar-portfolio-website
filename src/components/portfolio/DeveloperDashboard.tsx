"use client";

import React from "react";
import { Sparkles, Terminal, Activity, Code2, Shield } from "lucide-react";
import { profileData } from "../../data/profile";

export default function DeveloperDashboard() {
  return (
    <section id="dashboard" className="py-24 bg-black text-white relative border-t border-neutral-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Special Developer Dashboard
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Live Engineering <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Dashboard</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Real-time breakdown of current engineering focus, active project highlights, and key status metrics.
          </p>
        </div>

        {/* Dashboard Shell Box */}
        <div className="rounded-3xl bg-[#0D111C] border border-neutral-800 shadow-2xl overflow-hidden backdrop-blur-md">
          {/* Top Admin Navigation Header */}
          <div className="px-6 py-4 bg-neutral-950 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="text-xs font-mono text-neutral-400 pl-2 border-l border-neutral-800">
                anish-bezalwar@developer-dashboard:~
              </span>
            </div>

            {/* Dashboard Status Badge */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-mono font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              SYSTEM: LIVE & OPERATIONAL
            </div>
          </div>

          {/* Main Content Body */}
          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Now Building & Current Focus */}
              <div className="lg:col-span-2 space-y-6">
                {/* Current Focus Widget */}
                <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 hover:border-teal-500/40 transition-all duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-teal-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Current Engineering Focus
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-300 text-[11px] font-bold border border-teal-500/30">
                      Active Learning
                    </span>
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                    {profileData.currentFocus}
                  </p>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Deep-diving into high-throughput REST APIs, database indexing strategies, and modular microservice design to build resilient web products.
                  </p>
                </div>

                {/* Active Project Card */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-neutral-900 via-[#0E1322] to-[#121827] border border-neutral-800 hover:border-purple-500/40 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" /> Active Project Highlight
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 text-[11px] font-bold border border-purple-500/30">
                      MERN Stack
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Online Food Ordering Platform</h3>
                  <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
                    Full-stack Swiggy/Zomato clone built with React.js, Node.js, Express.js, MongoDB, JWT security, and responsive Tailwind UI.
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] font-medium text-neutral-300">
                    <span className="px-2.5 py-1 rounded-lg bg-neutral-950/80 border border-neutral-800">React.js</span>
                    <span className="px-2.5 py-1 rounded-lg bg-neutral-950/80 border border-neutral-800">Express.js</span>
                    <span className="px-2.5 py-1 rounded-lg bg-neutral-950/80 border border-neutral-800">MongoDB</span>
                    <span className="px-2.5 py-1 rounded-lg bg-neutral-950/80 border border-neutral-800">JWT Auth</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Quick Stats */}
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 space-y-4">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-teal-400" /> Key Status Metrics
                  </h4>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-neutral-400 mb-1">
                        <span>B.Tech CSE Progress</span>
                        <span className="font-bold text-white">Semester 4 / SGPA 9.2</span>
                      </div>
                      <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-teal-500 to-cyan-400 h-full w-1/2 rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-neutral-400 mb-1">
                        <span>DSA Problems Solved</span>
                        <span className="font-bold text-white">200+ Solved</span>
                      </div>
                      <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-400 h-full w-[85%] rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-neutral-400 mb-1">
                        <span>Domain Internships</span>
                        <span className="font-bold text-white">4 Completed</span>
                      </div>
                      <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-400 h-full w-[90%] rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 hover:border-pink-500/30 transition-colors">
                  <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-pink-400" /> Recent Certificate
                  </h4>
                  <p className="text-xs font-bold text-neutral-200">Ethical Hacking Internship</p>
                  <p className="text-[11px] text-neutral-400">EduSkills Academy • ISO 20000:2018</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

