"use client";

import React from "react";
import { Award, Trophy, CheckCircle2, Sparkles, Code2, Target } from "lucide-react";
import { achievementsData } from "../../data/achievements";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 bg-black text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold mb-3">
            <Trophy className="w-3.5 h-3.5" /> Milestones & Quantifiable Impact
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Key <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Quantifiable engineering milestones, coding problem volume, and domain certifications.
          </p>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {achievementsData.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-[#0D111C] border border-neutral-800/80 hover:border-teal-500/40 transition-all duration-300 shadow-xl text-center group"
            >
              <p className="text-4xl sm:text-6xl font-black bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {metric.value}{metric.suffix}
              </p>
              <h3 className="text-sm font-bold text-white mb-1 group-hover:text-teal-300 transition-colors">
                {metric.label}
              </h3>
              <p className="text-[11px] text-neutral-400">
                {metric.description}
              </p>
            </div>
          ))}
        </div>

        {/* Highlight Bullets */}
        <div className="p-8 rounded-3xl bg-[#0D111C] border border-neutral-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-400" /> Milestone Highlights Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievementsData.highlights.map((h, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-900/60 border border-neutral-800">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="text-xs text-neutral-300 font-medium">{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
