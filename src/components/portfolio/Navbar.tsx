"use client";

import React, { useState, useEffect } from "react";
import { FileDown, Menu, X, Mail } from "lucide-react";
import { profileData } from "../../data/profile";
import { GithubIcon, LinkedinIcon } from "../ui/icons";
import { useTypedRoles } from "../../hooks/useTypedRoles";
import ProfileDialog from "./ProfileDialog";


interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export default function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const { displayedText } = useTypedRoles();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = [
        "hero",
        "about",
        "dashboard",
        "skills",
        "experience",
        "projects",
        "certifications",
        "resume",
        "github",
        "education",
        "contact",
      ];

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Certificates", id: "certifications" },
    { label: "Resume", id: "resume" },
    { label: "Contact", id: "contact" },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 flex items-center justify-center pointer-events-none">
        {/* Floating Rainbow Capsule Outer Border */}
        <div className="relative w-full max-w-7xl rounded-2xl sm:rounded-full p-[1.5px] overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.2)] backdrop-blur-xl pointer-events-auto transition-all duration-300">
          {/* Continuous Spinning Google-Style Rainbow Conic Gradient */}
          <span className="absolute inset-[-1000%] animate-border-spin bg-[conic-gradient(from_90deg_at_50%_50%,#ff2d55_0%,#ff9500_14%,#ffcc00_28%,#4cd964_42%,#5ac8fa_57%,#007aff_71%,#5856d6_85%,#ff2d55_100%)] opacity-85" />

          {/* Inner Dark Glass Navbar Body */}
          <div className="relative w-full rounded-2xl sm:rounded-full bg-[#080B11]/90 backdrop-blur-2xl px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 lg:gap-6 border border-white/10">
            {/* Brand Logo & Profile Photo Component */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => setProfileDialogOpen(true)}
                aria-label="Open profile summary"
                title="Click to view Profile Summary"
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border-2 border-teal-400/80 shadow-md shadow-teal-500/20 overflow-hidden cursor-pointer transition-all hover:scale-105 hover:border-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <img
                  src="/profile.jpg"
                  alt="Anish Bezalwar"
                  className="h-full w-full object-cover scale-110 object-center rounded-full"
                />
                <span
                  className="pointer-events-none absolute inset-[-4px] rounded-full border border-teal-400 opacity-0 transition-opacity group-hover:opacity-60"
                  aria-hidden="true"
                />
              </button>
              <button
                onClick={() => scrollToSection("hero")}
                className="text-left w-[190px] sm:w-[230px] md:w-[250px] cursor-pointer group"
              >
                <span className="text-sm sm:text-base font-black tracking-tight bg-gradient-to-r from-white via-neutral-200 to-teal-300 bg-clip-text text-transparent block leading-none group-hover:text-teal-300 transition-colors">
                  ANISH BEZALWAR
                </span>
                <div className="text-[9.5px] sm:text-[10.5px] font-bold text-neutral-400 tracking-wide uppercase mt-1 flex items-center gap-1 min-h-[14px]">
                  <span className="truncate">{displayedText}</span>
                  <span className="inline-block w-0.5 h-2.5 bg-teal-400 animate-pulse shrink-0" />
                </div>
              </button>
            </div>

          {/* Desktop Navigation Links (Perfectly Centered) */}
          <nav className="hidden lg:flex items-center gap-1 bg-neutral-900/80 border border-neutral-800/80 rounded-full px-3.5 py-1.5 backdrop-blur-md absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeSection === link.id
                    ? "bg-teal-500/20 border border-teal-500/40 text-teal-300 shadow-[0_0_12px_rgba(20,184,166,0.3)]"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & Buttons (GitHub, LinkedIn, Email) */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-neutral-300 hover:text-white hover:border-purple-500/60 hover:shadow-[0_0_15px_rgba(168,85,247,0.35)] hover:scale-110 active:scale-95 transition-all shadow-sm group"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4 text-purple-400 group-hover:scale-105 transition-transform" />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-neutral-300 hover:text-white hover:border-blue-500/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)] hover:scale-110 active:scale-95 transition-all shadow-sm group"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400 group-hover:scale-105 transition-transform" />
            </a>

            <a
              href={`mailto:${profileData.email}`}
              className="p-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-neutral-300 hover:text-white hover:border-teal-500/60 hover:shadow-[0_0_15px_rgba(20,184,166,0.35)] hover:scale-110 active:scale-95 transition-all shadow-sm group"
              title="Send Email"
            >
              <Mail className="w-4 h-4 text-teal-400 group-hover:scale-105 transition-transform" />
            </a>

            <button
              onClick={() => scrollToSection("resume")}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 text-xs font-bold text-white shadow-lg shadow-teal-500/20 hover:opacity-95 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer ml-1"
            >
              <FileDown className="w-3.5 h-3.5" /> Resume
            </button>
          </div>


          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-4 right-4 bg-[#0B0F19]/95 backdrop-blur-2xl border border-neutral-800/90 rounded-2xl p-6 space-y-3 shadow-2xl animate-fadeIn pointer-events-auto">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="w-full text-left py-2 text-sm font-semibold text-neutral-300 hover:text-teal-400"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 text-neutral-300"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 text-neutral-300"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
            <button
              onClick={() => scrollToSection("resume")}
              className="px-4 py-2 rounded-xl bg-teal-500 text-xs font-bold text-white"
            >
              Download Resume
            </button>
          </div>
        </div>
      )}
    </header>
    <ProfileDialog
      open={profileDialogOpen}
      onOpenChange={setProfileDialogOpen}
    />
  </>
  );
}
