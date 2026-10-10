"use client";

import React from "react";
import { Code2, GitBranch, Star, Users, ExternalLink, Activity, CheckCircle2 } from "lucide-react";
import { profileData } from "../../data/profile";
import { GithubIcon } from "../ui/icons";

export default function GitHubSection() {
  const pinnedRepos = [
    { name: "Online-Food-Ordering-MERN", desc: "Swiggy/Zomato inspired full-stack ordering platform with JWT auth and MongoDB indexing.", lang: "JavaScript", stars: 12, forks: 4 },
    { name: "musicnext", desc: "Interactive dark-theme 3D music platform built with Next.js 16 and Framer Motion.", lang: "TypeScript", stars: 8, forks: 2 },
    { name: "Vulnerability-Assessment-Scanner", desc: "Python-based security scanner for OWASP top 10 vulnerabilities.", lang: "Python", stars: 15, forks: 5 },
  ];

  return (
    <section id="github" className="py-24 bg-black text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold mb-3">
            <GithubIcon className="w-3.5 h-3.5" /> Live Open Source & Version Control
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            GitHub <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Analytics</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Open-source repositories, commit activity overview, and version control metrics for @Anishbezalwar.
          </p>
        </div>

        {/* GitHub Header Box */}
        <div className="p-8 rounded-3xl bg-[#0D111C] border border-neutral-800 shadow-2xl mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <GithubIcon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Anish Bezalwar</h3>
              <p className="text-xs text-neutral-400">@Anishbezalwar • MERN Stack Developer</p>
            </div>
          </div>

          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs font-bold text-purple-300 hover:bg-purple-500/20 transition-colors"
          >
            <ExternalLink className="w-4 h-4" /> View GitHub Profile
          </a>
        </div>

        {/* Pinned Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pinnedRepos.map((repo, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0D111C] border border-neutral-800/80 hover:border-purple-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors truncate">
                    {repo.name}
                  </h4>
                  <span className="px-2 py-0.5 rounded bg-neutral-900 text-[10px] font-semibold text-purple-400 border border-neutral-800">
                    Public
                  </span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {repo.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-400">
                <span className="flex items-center gap-1.5 text-teal-400 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-400 inline-block" /> {repo.lang}
                </span>

                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {repo.stars}</span>
                  <span className="flex items-center gap-1"><GitBranch className="w-3.5 h-3.5" /> {repo.forks}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
