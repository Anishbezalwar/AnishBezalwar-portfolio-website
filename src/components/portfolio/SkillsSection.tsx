"use client";

import React, { useState } from "react";
import {
  Code2,
  Search,
  Zap,
  Layers,
  Coffee,
  FileCode,
  Terminal,
  Atom,
  Sparkles,
  Server,
  Cpu,
  Globe,
  Lock,
  Database,
  GitBranch,
  HardDrive,
  Flame,
  GitCommit,
  Send,
  Monitor,
  Cloud,
  Binary,
  Box,
  Activity,
  Wifi,
  Workflow,
  CheckCircle2,
  LucideIcon
} from "lucide-react";
import { skillsData, SkillItem } from "../../data/skills";
import { GithubIcon } from "../ui/icons";

const iconMap: Record<string, LucideIcon | React.ComponentType<{ className?: string }>> = {
  Coffee,
  Code2,
  FileCode,
  Terminal,
  Atom,
  Zap,
  Sparkles,
  Layers,
  Server,
  Cpu,
  Globe,
  Lock,
  Database,
  GitBranch,
  HardDrive,
  Flame,
  GitCommit,
  Github: GithubIcon,
  Send,
  Monitor,
  Cloud,
  Binary,
  Box,
  Activity,
  Wifi,
  Workflow,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "Languages",
    "Frontend",
    "Backend",
    "Databases",
    "Tools",
    "CS Fundamentals",
  ];

  const filteredSkills = skillsData.filter((skill) => {
    const matchesCategory = selectedCategory === "All" || skill.category === selectedCategory;
    const matchesQuery =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="skills" className="py-24 bg-[#080B11] text-white relative border-t border-neutral-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold mb-3">
            <Code2 className="w-3.5 h-3.5" /> Technical Arsenal & Competencies
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Skills & <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto">
            Categorized technical capabilities, core engineering frameworks, database systems, and software tools.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 bg-neutral-900/90 p-1.5 rounded-2xl border border-neutral-800 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-black shadow-lg shadow-teal-500/25 font-extrabold"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900/90 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500/70 transition-colors shadow-inner"
            />
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredSkills.map((skill, idx) => {
            const IconComponent = iconMap[skill.iconName] || Code2;
            return (
              <div
                key={idx}
                className="group relative p-5 rounded-2xl bg-[#0D111C]/90 border border-neutral-800/90 hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-teal-500/10 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Icon + Category Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 group-hover:bg-gradient-to-br group-hover:from-teal-400 group-hover:to-cyan-400 group-hover:text-black group-hover:border-transparent transition-all duration-300 shadow-md">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-neutral-900/90 text-[10px] font-bold text-neutral-400 border border-neutral-800 tracking-wide uppercase">
                      {skill.category}
                    </span>
                  </div>

                  {/* Skill Name */}
                  <h3 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors mb-1.5">
                    {skill.name}
                  </h3>

                  {/* Description Tag line */}
                  <p className="text-xs text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors">
                    {skill.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

