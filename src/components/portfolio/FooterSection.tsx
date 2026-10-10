"use client";

import React from "react";
import { ArrowUp, Sparkles, Heart, Mail } from "lucide-react";
import { profileData } from "../../data/profile";
import { GithubIcon, LinkedinIcon } from "../ui/icons";


export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Dashboard", id: "dashboard" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Certificates", id: "certifications" },
    { label: "Resume", id: "resume" },
    { label: "Contact", id: "contact" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-neutral-900 bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-neutral-900">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 via-cyan-500 to-purple-600 text-lg font-black text-black shadow-lg">
              AB
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tight text-white">
                {profileData.fullName}
              </h3>
              <p className="text-xs text-neutral-400 font-medium">
                {profileData.title}
              </p>
            </div>
          </div>

          {/* Quick Section Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-neutral-400">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="hover:text-teal-400 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social Links (GitHub, LinkedIn, Email) & Back to top */}
          <div className="flex items-center gap-2.5">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-purple-500/60 hover:shadow-[0_0_15px_rgba(168,85,247,0.35)] hover:scale-110 active:scale-95 transition-all group"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4 text-purple-400 group-hover:scale-105 transition-transform" />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-blue-500/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)] hover:scale-110 active:scale-95 transition-all group"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400 group-hover:scale-105 transition-transform" />
            </a>

            <a
              href={`mailto:${profileData.email}`}
              className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-teal-500/60 hover:shadow-[0_0_15px_rgba(20,184,166,0.35)] hover:scale-110 active:scale-95 transition-all group"
              title="Send Email"
            >
              <Mail className="w-4 h-4 text-teal-400 group-hover:scale-105 transition-transform" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 hover:bg-teal-500 hover:text-black hover:scale-105 active:scale-95 transition-all cursor-pointer ml-1"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 {profileData.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js 16, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
