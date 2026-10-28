"use client";

import React, { useState, useEffect, useRef } from "react";
import { FileDown, Menu, X, KeyRound, ShieldCheck, LogOut, Code2, ChevronDown, Sparkles, UserCheck, Briefcase, Users, Activity } from "lucide-react";
import { GithubIcon } from "../ui/icons";
import { profileData } from "../../data/profile";
import { useTypedRoles } from "../../hooks/useTypedRoles";
import ProfileDialog from "./ProfileDialog";
import { useAuth } from "../../context/AuthContext";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export default function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { displayedText } = useTypedRoles();
  const {
    isAuthenticated,
    user,
    role,
    openAuthModal,
    openJwtInspector,
    openUserProfile,
    logout,
    visitorStats,
  } = useAuth();

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
    { label: "Contact", id: "contact" },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 flex items-center justify-center pointer-events-none">
        {/* Floating Capsule with Animated Rainbow Conic Gradient Border */}
        <div className="relative w-full max-w-7xl rounded-2xl sm:rounded-full p-[1.5px] overflow-hidden shadow-[0_10px_35px_-5px_rgba(0,0,0,0.8),0_0_25px_rgba(20,184,166,0.2)] backdrop-blur-xl pointer-events-auto transition-all duration-300">
          {/* Continuous Spinning Rainbow Conic Gradient */}
          <span className="absolute inset-[-1000%] animate-border-spin bg-[conic-gradient(from_90deg_at_50%_50%,#ff2d55_0%,#ff9500_14%,#ffcc00_28%,#4cd964_42%,#5ac8fa_57%,#007aff_71%,#5856d6_85%,#ff2d55_100%)] opacity-85" />

          {/* Inner Dark Glass Navbar Body */}
          <div className="relative w-full rounded-2xl sm:rounded-full bg-[#080B11]/92 backdrop-blur-2xl px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-2 lg:gap-4 border border-white/10">
            
            {/* Left: Brand Identity & Developer Profile Section */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Profile Avatar with Status Ring */}
              <button
                onClick={() => setProfileDialogOpen(true)}
                aria-label="Open developer profile summary"
                title="Click to view verified developer profile"
                className="group relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border-2 border-teal-400/90 shadow-lg shadow-teal-500/25 overflow-visible cursor-pointer transition-all duration-300 hover:scale-105 hover:border-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <div className="h-full w-full rounded-full overflow-hidden">
                  <img
                    src="/profile.jpg"
                    alt={profileData.name}
                    className="h-full w-full object-cover scale-110 object-center transition-transform duration-300 group-hover:scale-125"
                  />
                </div>
                {/* Active Availability Pulse Dot */}
                <span
                  className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#080B11] border border-teal-400/50"
                  title="Available for opportunities"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                </span>
              </button>

              {/* Developer Name & Animated Role Headline */}
              <button
                onClick={() => scrollToSection("hero")}
                className="text-left flex flex-col justify-center min-w-0 cursor-pointer group"
                title="Scroll to Top"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] sm:text-[15px] font-black tracking-tight bg-gradient-to-r from-white via-neutral-100 to-teal-200 bg-clip-text text-transparent leading-none group-hover:text-teal-300 transition-colors">
                    {profileData.name.toUpperCase()}
                  </span>
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-[9px] font-mono font-semibold text-teal-300">
                    DEV
                  </span>
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold text-neutral-400 tracking-wide uppercase mt-1 flex items-center gap-1 min-h-[15px]">
                  <span className="text-teal-400/90 font-mono text-[10px] sm:text-[10.5px] truncate max-w-[150px] sm:max-w-[210px]">
                    {displayedText}
                  </span>
                  <span className="inline-block w-0.5 h-2.5 bg-teal-400 animate-pulse shrink-0" />
                </div>
              </button>
            </div>

            {/* Center: Desktop Navigation Links (Responsive, zero-collision flow) */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-neutral-900/80 border border-neutral-800/80 rounded-full px-2.5 py-1 backdrop-blur-md shrink-0">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeSection === link.id
                      ? "bg-teal-500/20 border border-teal-500/40 text-teal-300 shadow-[0_0_12px_rgba(20,184,166,0.3)] font-bold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-800/60"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Right: User Profile / Auth Section + Resume CTA (No Social Logos) */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              {/* Authentication & User Profile Section */}
              {isAuthenticated ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer shadow-md ${
                      role === "ADMIN"
                        ? "bg-teal-500/15 border-teal-500/40 text-teal-300 hover:bg-teal-500/25 shadow-teal-500/10"
                        : role === "RECRUITER"
                        ? "bg-purple-500/15 border-purple-500/40 text-purple-300 hover:bg-purple-500/25 shadow-purple-500/10"
                        : role === "DEVELOPER"
                        ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 shadow-cyan-500/10"
                        : "bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25 shadow-amber-500/10"
                    }`}
                    title="User Profile & Session Controls"
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-black/40 border border-white/10 shrink-0 overflow-hidden">
                      {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                      ) : role === "ADMIN" ? (
                        <ShieldCheck className="w-3 h-3 text-teal-400" />
                      ) : role === "RECRUITER" ? (
                        <Briefcase className="w-3 h-3 text-purple-400" />
                      ) : role === "DEVELOPER" ? (
                        <GithubIcon className="w-3 h-3 text-cyan-400" />
                      ) : (
                        <UserCheck className="w-3 h-3 text-amber-400" />
                      )}
                    </div>
                    <span className="max-w-[120px] sm:max-w-[160px] truncate font-semibold text-white tracking-tight">
                      {user?.name}
                    </span>
                    <span className="px-1.5 py-0.5 rounded-full bg-black/60 text-[9px] font-mono uppercase tracking-wider text-neutral-300 border border-white/5">
                      {role}
                    </span>
                    <ChevronDown className={`w-3 h-3 opacity-70 transition-transform duration-200 ${userDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* User Profile Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0C101A]/95 backdrop-blur-2xl border border-neutral-800 shadow-2xl p-2 z-50 animate-fadeIn text-xs">
                      {/* User Profile Info Card */}
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <div className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-black overflow-hidden shrink-0 ${
                            role === "ADMIN"
                              ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                              : role === "RECRUITER"
                              ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                              : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                          }`}>
                            {user?.avatar ? (
                              <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                            ) : (
                              user?.name?.charAt(0) || "U"
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-white truncate text-xs">{user?.name}</p>
                            <p className="text-[10.5px] text-neutral-400 truncate">{user?.company || user?.email}</p>
                          </div>
                        </div>
                        <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[10px]">
                          <span className="text-emerald-400 font-mono flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            JWT Session Active
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-black/40 text-[9px] font-mono text-neutral-400">
                            {role} ACCESS
                          </span>
                        </div>
                      </div>

                      {/* My Visitor Profile & Pass */}
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          openUserProfile();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-neutral-200 hover:text-white hover:bg-neutral-800/70 transition-colors cursor-pointer text-left font-medium"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        <span>My Visitor Profile & Credentials</span>
                      </button>

                      {/* Admin Visitor Intelligence Hub quick link */}
                      {role === "ADMIN" && (
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            scrollToSection("dashboard");
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-neutral-200 hover:text-white hover:bg-neutral-800/70 transition-colors cursor-pointer text-left"
                        >
                          <span className="flex items-center gap-2">
                            <Users className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            <span className="font-medium">Visitor Intelligence Hub</span>
                          </span>
                          <span className="px-1.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[9px] font-mono font-bold">
                            {visitorStats.total} Captured
                          </span>
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          scrollToSection("dashboard");
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-800/70 transition-colors cursor-pointer text-left"
                      >
                        <Activity className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span>Developer Dashboard</span>
                      </button>

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          openJwtInspector();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-800/70 transition-colors cursor-pointer text-left"
                      >
                        <Code2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>Inspect JWT Token Claims</span>
                      </button>

                      <div className="my-1 border-t border-neutral-800/80" />

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer text-left font-bold"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => openAuthModal("recruiter")}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-500/15 via-cyan-500/10 to-teal-500/15 border border-purple-500/30 hover:border-teal-400/60 text-neutral-200 hover:text-white text-xs font-bold transition-all cursor-pointer shadow-sm group"
                  title="Visitor Pass & Check-In Portal"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400 group-hover:rotate-12 transition-transform" />
                  <span>Visitor Pass</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-purple-500/20 text-purple-300 text-[9px] font-mono uppercase tracking-wider">
                    VIP
                  </span>
                </button>
              )}


              {/* Resume CTA Button */}
              <button
                onClick={() => scrollToSection("resume")}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 text-xs font-bold text-white shadow-lg shadow-teal-500/25 hover:opacity-95 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
                title="View & Download Official Verified Resume"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => scrollToSection("resume")}
                className="flex sm:hidden items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-[11px] font-bold text-white shadow-md shadow-teal-500/20"
              >
                <FileDown className="w-3 h-3" /> Resume
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                aria-label="Toggle navigation menu"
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
                className="w-full text-left py-2 text-sm font-semibold text-neutral-300 hover:text-teal-400 transition-colors"
              >
                {link.label}
              </button>
            ))}

            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setProfileDialogOpen(true);
                }}
                className="text-xs font-semibold text-teal-400 hover:underline"
              >
                View Profile Details
              </button>

              <div className="flex items-center gap-2">
                {isAuthenticated ? (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-300"
                  >
                    Logout
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal("admin");
                    }}
                    className="px-3 py-2 rounded-xl bg-teal-500/15 border border-teal-500/40 text-xs font-bold text-teal-300"
                  >
                    Portal Sign In
                  </button>
                )}
                <button
                  onClick={() => scrollToSection("resume")}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-xs font-bold text-white shadow-md"
                >
                  Download Resume
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Verified Profile Dialog Modal */}
      <ProfileDialog
        open={profileDialogOpen}
        onOpenChange={setProfileDialogOpen}
      />
    </>
  );
}
