"use client";

import React, { useState } from "react";
import { Code2, ExternalLink, ArrowRight, Layers, Terminal, Activity, Cpu, Eye, EyeOff, LayoutGrid, Layers3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, ProjectItem } from "../../data/projects";
import ProjectModal from "./ProjectModal";
import { GithubIcon } from "../ui/icons";

// Interactive Uiverse Engineering Wallet Pocket Deck Component
function ProjectPocketStack({
  projects,
  onOpenCaseStudy,
}: {
  projects: ProjectItem[];
  onOpenCaseStudy: (project: ProjectItem) => void;
}) {
  const [showBalance, setShowBalance] = useState(false);

  const card1 = projects[0];
  const card2 = projects[1];
  const card3 = projects[2];

  return (
    <div className="flex flex-col items-center justify-center my-6 relative z-20 select-none">
      <div
        className="group/wallet relative w-[310px] sm:w-[380px] h-[270px] cursor-pointer flex justify-center items-end transition-transform duration-500 hover:-translate-y-2"
        onClick={() => setShowBalance(!showBalance)}
      >
        {/* Wallet Back */}
        <div className="absolute bottom-0 w-[290px] sm:w-[360px] h-[210px] bg-[#0A111E] border border-teal-500/40 rounded-t-3xl rounded-b-[50px] z-5 shadow-[inset_0_25px_35px_rgba(0,0,0,0.8)]" />

        {/* Card 1: Online Food Ordering Platform */}
        {card1 && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              onOpenCaseStudy(card1);
            }}
            className="absolute w-[270px] sm:w-[330px] h-[155px] left-4 sm:left-6 border-t border-teal-400/50 rounded-2xl p-4 text-white bg-gradient-to-br from-[#0F2942] via-[#0D1F33] to-[#0A1624] shadow-[0_-6px_25px_rgba(0,0,0,0.6)] z-10 bottom-[90px] transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/wallet:-translate-y-[85px] group-hover/wallet:-rotate-3 hover:!z-50 hover:!scale-105 hover:!rotate-0 hover:!-translate-y-[100px] group/card"
          >
            <div className="flex flex-col justify-between h-full">
              <div className="flex justify-between items-center text-xs tracking-wider uppercase">
                <span className="font-extrabold text-teal-300 flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-teal-400" /> {card1.category}
                </span>
                <div className="w-8 h-5 bg-teal-400/20 border border-teal-400/40 rounded-md flex items-center justify-center text-[9px] font-bold text-teal-300">
                  CHIP
                </div>
              </div>

              <div>
                <h4 className="text-sm font-extrabold text-white group-hover/card:text-teal-300 transition-colors truncate">
                  {card1.title}
                </h4>
                <p className="text-[10px] text-neutral-300 line-clamp-1 mt-0.5">
                  {card1.subtitle}
                </p>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[8px] uppercase text-neutral-400 block">Performance</span>
                  <span className="text-[10px] font-mono text-teal-300 font-bold">Sub-100ms API</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono tracking-widest text-teal-300 font-bold group-hover/card:hidden">
                    **** 99.8%
                  </span>
                  <span className="text-[10px] font-mono tracking-wider text-teal-200 font-bold hidden group-hover/card:block">
                    {card1.stats.metrics || "99.8% Uptime"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Card 2: MusicNext Platform */}
        {card2 && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              onOpenCaseStudy(card2);
            }}
            className="absolute w-[270px] sm:w-[330px] h-[155px] left-4 sm:left-6 border-t border-purple-400/50 rounded-2xl p-4 text-white bg-gradient-to-br from-[#271238] via-[#1B0D29] to-[#12071C] shadow-[0_-6px_25px_rgba(0,0,0,0.6)] z-20 bottom-[65px] transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/wallet:-translate-y-[55px] group-hover/wallet:rotate-2 hover:!z-50 hover:!scale-105 hover:!rotate-0 hover:!-translate-y-[75px] group/card"
          >
            <div className="flex flex-col justify-between h-full">
              <div className="flex justify-between items-center text-xs tracking-wider uppercase">
                <span className="font-extrabold text-purple-300 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-purple-400" /> {card2.category}
                </span>
                <div className="w-8 h-5 bg-purple-400/20 border border-purple-400/40 rounded-md flex items-center justify-center text-[9px] font-bold text-purple-300">
                  EQ
                </div>
              </div>

              <div>
                <h4 className="text-sm font-extrabold text-white group-hover/card:text-purple-300 transition-colors truncate">
                  {card2.title}
                </h4>
                <p className="text-[10px] text-neutral-300 line-clamp-1 mt-0.5">
                  {card2.subtitle}
                </p>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[8px] uppercase text-neutral-400 block">Lighthouse Score</span>
                  <span className="text-[10px] font-mono text-purple-300 font-bold">100/100 Speed</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono tracking-widest text-purple-300 font-bold group-hover/card:hidden">
                    **** 100/100
                  </span>
                  <span className="text-[10px] font-mono tracking-wider text-purple-200 font-bold hidden group-hover/card:block">
                    100/100 Lighthouse
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Card 3: Vulnerability Assessment Toolkit */}
        {card3 && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              onOpenCaseStudy(card3);
            }}
            className="absolute w-[270px] sm:w-[330px] h-[155px] left-4 sm:left-6 border-t border-emerald-400/50 rounded-2xl p-4 text-white bg-gradient-to-br from-[#0B2E1E] via-[#081F14] to-[#04120B] shadow-[0_-6px_25px_rgba(0,0,0,0.6)] z-30 bottom-[40px] transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/wallet:-translate-y-[20px] hover:!z-50 hover:!scale-105 hover:!rotate-0 hover:!-translate-y-[50px] group/card"
          >
            <div className="flex flex-col justify-between h-full">
              <div className="flex justify-between items-center text-xs tracking-wider uppercase">
                <span className="font-extrabold text-emerald-300 flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" /> {card3.category}
                </span>
                <div className="w-8 h-5 bg-emerald-400/20 border border-emerald-400/40 rounded-md flex items-center justify-center text-[9px] font-bold text-emerald-300">
                  SHIELD
                </div>
              </div>

              <div>
                <h4 className="text-sm font-extrabold text-white group-hover/card:text-emerald-300 transition-colors truncate">
                  {card3.title}
                </h4>
                <p className="text-[10px] text-neutral-300 line-clamp-1 mt-0.5">
                  {card3.subtitle}
                </p>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[8px] uppercase text-neutral-400 block">Security Audit</span>
                  <span className="text-[10px] font-mono text-emerald-300 font-bold">Kali Linux OWASP</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono tracking-widest text-emerald-300 font-bold group-hover/card:hidden">
                    **** 50+ Audits
                  </span>
                  <span className="text-[10px] font-mono tracking-wider text-emerald-200 font-bold hidden group-hover/card:block">
                    50+ Endpoints Audited
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pocket Container */}
        <div className="absolute bottom-0 w-[290px] sm:w-[360px] h-[175px] z-40 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 280 160" fill="none">
            <path
              d="M 0 20 C 0 10, 5 10, 10 10 C 20 10, 25 25, 40 25 L 240 25 C 255 25, 260 10, 270 10 C 275 10, 280 10, 280 20 L 280 120 C 280 155, 260 160, 240 160 L 40 160 C 20 160, 0 155, 0 120 Z"
              fill="#050A14"
              stroke="#2dd4bf"
              strokeWidth="1.5"
            />
            <path
              d="M 8 22 C 8 16, 12 16, 15 16 C 23 16, 27 29, 40 29 L 240 29 C 253 29, 257 16, 265 16 C 268 16, 272 16, 272 22 L 272 120 C 272 150, 255 152, 240 152 L 40 152 C 25 152, 8 152, 8 120 Z"
              stroke="#14b8a6"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
          </svg>

          {/* Pocket Content & Eye Toggle */}
          <div className="absolute top-[42px] w-full text-center z-50 flex flex-col items-center gap-1 pointer-events-auto">
            <div className="relative h-7 w-full flex items-center justify-center">
              <span className={`text-teal-400 font-mono text-xl tracking-widest transition-all duration-300 ${showBalance ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}>
                ******
              </span>
              <span className={`text-teal-300 font-mono text-base font-extrabold absolute transition-all duration-300 ${showBalance ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-75"}`}>
                99.8% System Uptime
              </span>
            </div>
            <div className="text-[11px] font-bold text-teal-400/90 tracking-wide">
              Total Production Engineering Metrics
            </div>
            <div
              onClick={() => setShowBalance(!showBalance)}
              className="mt-1 cursor-pointer opacity-80 hover:opacity-100 transition-opacity p-1 bg-black/60 rounded-full border border-teal-500/40 shadow-sm"
              title="Click to toggle metric balance visibility"
            >
              {showBalance ? (
                <Eye className="w-4 h-4 text-teal-300" />
              ) : (
                <EyeOff className="w-4 h-4 text-teal-400/80" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "pocket">("grid");
  const [mousePositions, setMousePositions] = useState<{ [key: string]: { x: number; y: number } }>({});

  const categories = ["All", "Full Stack", "Frontend", "Security"];

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === "All") return true;
    return project.category === activeCategory;
  });

  const handleOpenCaseStudy = (project: ProjectItem) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePositions((prev) => ({
      ...prev,
      [id]: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      },
    }));
  };

  return (
    <section id="projects" className="py-24 bg-[#05070D] text-white relative border-t border-neutral-900 overflow-hidden">
      {/* Background Ambient Radial Lights */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold mb-3 shadow-sm">
            <Code2 className="w-3.5 h-3.5 text-purple-400" /> Featured Engineering Showcase
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Featured <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Production-grade full-stack web applications, educational platforms, and vulnerability tools.
          </p>

          {/* Unified Filter & View Switcher Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-2 rounded-2xl bg-neutral-900/80 border border-neutral-800 backdrop-blur-md">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setViewMode("grid");
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                    activeCategory === cat && viewMode === "grid"
                      ? "bg-gradient-to-r from-purple-500 via-pink-500 to-teal-400 text-white shadow-md scale-105"
                      : "bg-neutral-950/80 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{cat === "All" ? "All Projects" : cat}</span>
                </button>
              ))}
            </div>

            {/* View Mode Toggle Switch */}
            <div className="flex items-center gap-1.5 bg-black/60 p-1 rounded-xl border border-neutral-800">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-black shadow-md"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="View as 3D Card Grid"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>

              <button
                onClick={() => setViewMode("pocket")}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === "pocket"
                    ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-black shadow-md"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="View as Interactive Pocket Deck"
              >
                <Layers3 className="w-3.5 h-3.5" />
                <span>Pocket Deck</span>
              </button>
            </div>
          </div>
        </div>

        {/* MODE 1: Interactive Uiverse Wallet Pocket Animation Deck */}
        {viewMode === "pocket" ? (
          <div className="py-4">
            <ProjectPocketStack
              projects={projectsData}
              onOpenCaseStudy={handleOpenCaseStudy}
            />
          </div>
        ) : (
          /* MODE 2: Clean 3D Project Cards Grid */
          <motion.div layout className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => {
                const mousePos = mousePositions[project.id] || { x: 150, y: 150 };

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onMouseMove={(e) => handleMouseMove(e, project.id)}
                    className="group relative rounded-3xl bg-[#0C101D] border border-neutral-800/90 hover:border-teal-500/50 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(45,212,191,0.12)] overflow-hidden flex flex-col justify-between"
                  >
                    {/* Dynamic Cursor Spotlight Effect */}
                    <div
                      className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                      style={{
                        background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(45, 212, 191, 0.12), transparent 80%)`,
                      }}
                    />

                    {/* Top Animated Gradient Accent Beam */}
                    <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-teal-400 to-cyan-400 opacity-75 group-hover:opacity-100 transition-opacity" />

                    {/* Card Thumbnail Image */}
                    <div className="relative h-56 w-full overflow-hidden bg-neutral-950">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                      />

                      {/* Dark Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C101D] via-[#0C101D]/40 to-transparent" />

                      {/* Category Pill Tag */}
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 border border-neutral-700/80 text-teal-300 text-[11px] font-extrabold backdrop-blur-md z-20 shadow-md">
                        {project.category}
                      </span>

                      {/* Project Micro-Animations */}
                      {project.id === "musicnext" && (
                        <div className="absolute top-4 right-4 flex items-end gap-1 px-2.5 py-1.5 rounded-xl bg-black/80 border border-purple-500/40 backdrop-blur-md z-20">
                          <span className="text-[10px] font-extrabold text-purple-300 mr-1 flex items-center gap-1">
                            <Activity className="w-3 h-3 text-cyan-400 animate-pulse" /> Live EQ
                          </span>
                          <div className="w-1 bg-cyan-400 h-3 animate-bounce" style={{ animationDuration: "0.6s" }} />
                          <div className="w-1 bg-purple-400 h-5 animate-bounce" style={{ animationDuration: "0.4s" }} />
                          <div className="w-1 bg-teal-400 h-2 animate-bounce" style={{ animationDuration: "0.8s" }} />
                        </div>
                      )}

                      {project.id === "ethical-hacking-scanner" && (
                        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-xl bg-black/90 border border-emerald-500/50 text-emerald-400 font-mono text-[10px] font-bold backdrop-blur-md flex items-center gap-1.5 z-20 shadow-md">
                          <Terminal className="w-3 h-3 text-emerald-400 animate-pulse" />
                          <span>Kali Linux</span>
                        </div>
                      )}

                      {project.id === "online-food-ordering" && (
                        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-xl bg-black/90 border border-teal-500/50 text-teal-300 font-mono text-[10px] font-bold backdrop-blur-md flex items-center gap-1.5 z-20 shadow-md">
                          <Cpu className="w-3 h-3 text-teal-400 animate-spin" style={{ animationDuration: "6s" }} />
                          <span>Sub-100ms API</span>
                        </div>
                      )}
                    </div>

                    {/* Card Main Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4 relative z-20">
                      <div>
                        <h3 className="text-xl font-extrabold text-white group-hover:text-teal-300 transition-colors mb-2">
                          {project.title}
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3 mb-4">
                          {project.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-xl bg-neutral-900/90 border border-neutral-800 text-[11px] font-bold text-neutral-300 group-hover:border-teal-500/30 group-hover:text-teal-200 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Card Actions Footer */}
                      <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between gap-2">
                        <button
                          onClick={() => handleOpenCaseStudy(project)}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500/15 to-cyan-500/15 border border-teal-500/40 text-teal-300 text-xs font-extrabold hover:bg-gradient-to-r hover:from-teal-500/30 hover:to-cyan-500/30 transition-all cursor-pointer shadow-sm group/btn"
                        >
                          <span>Inspect Architecture</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </button>

                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-purple-500/50 transition-colors"
                            title="GitHub Repository"
                          >
                            <GithubIcon className="w-4 h-4" />
                          </a>

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-teal-500/50 transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
