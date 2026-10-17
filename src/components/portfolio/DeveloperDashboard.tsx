"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Terminal,
  Activity,
  Code2,
  Shield,
  KeyRound,
  ShieldCheck,
  Briefcase,
  Lock,
  CheckCircle2,
  Send,
  Sliders,
  LogOut,
} from "lucide-react";
import { profileData } from "../../data/profile";
import { useAuth } from "../../context/AuthContext";

export default function DeveloperDashboard() {
  const {
    isAuthenticated,
    user,
    role,
    developerStatus,
    updateDeveloperStatus,
    openAuthModal,
    openJwtInspector,
    logout,
  } = useAuth();

  const [broadcastDraft, setBroadcastDraft] = useState("");
  const [broadcastSaved, setBroadcastSaved] = useState(false);

  const handleUpdateBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastDraft.trim()) return;
    updateDeveloperStatus({ statusMessage: broadcastDraft.trim() });
    setBroadcastDraft("");
    setBroadcastSaved(true);
    setTimeout(() => setBroadcastSaved(false), 3000);
  };

  const availabilityLabels = {
    AVAILABLE_NOW: {
      label: "Open to Full-Time & Sprints",
      color: "bg-emerald-500/15 border-emerald-500/40 text-emerald-300",
      dot: "bg-emerald-400",
    },
    INTERVIEWING: {
      label: "Actively Interviewing",
      color: "bg-amber-500/15 border-amber-500/40 text-amber-300",
      dot: "bg-amber-400",
    },
    SELECTIVE: {
      label: "Selective Roles Only",
      color: "bg-cyan-500/15 border-cyan-500/40 text-cyan-300",
      dot: "bg-cyan-400",
    },
    SPRINT_MODE: {
      label: "Deep Engineering Sprint",
      color: "bg-purple-500/15 border-purple-500/40 text-purple-300",
      dot: "bg-purple-400",
    },
  };

  const availabilityKey = (developerStatus?.availability || "AVAILABLE_NOW") as keyof typeof availabilityLabels;
  const currentAvailability = availabilityLabels[availabilityKey] || availabilityLabels.AVAILABLE_NOW;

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

            {/* Dashboard Status & Auth Controls */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* System status pill */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-mono font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                SYSTEM: LIVE & OPERATIONAL
              </div>

              {/* JWT / Auth Badge or Trigger */}
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${
                      role === "ADMIN"
                        ? "bg-teal-500/15 border-teal-500/40 text-teal-300"
                        : "bg-purple-500/15 border-purple-500/40 text-purple-300"
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{role === "ADMIN" ? "ADMIN: AUTHENTICATED" : "RECRUITER: VIP"}</span>
                  </div>

                  <button
                    onClick={openJwtInspector}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-mono text-cyan-300 hover:text-white hover:border-cyan-500/50 transition-all cursor-pointer"
                    title="View Decoded JWT Claims"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>JWT Claims</span>
                  </button>

                  <button
                    onClick={logout}
                    className="p-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all cursor-pointer"
                    title="End Session"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openAuthModal("admin")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold hover:bg-teal-500/20 transition-all cursor-pointer"
                  >
                    <KeyRound className="w-3 h-3 text-teal-400" />
                    <span>Admin Login</span>
                  </button>
                  <button
                    onClick={() => openAuthModal("recruiter")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold hover:bg-purple-500/20 transition-all cursor-pointer"
                  >
                    <Briefcase className="w-3 h-3 text-purple-400" />
                    <span>Recruiter VIP</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Conditional Role-Based Banner */}
          {isAuthenticated && role === "ADMIN" && (
            <div className="px-6 py-4 bg-teal-950/20 border-b border-teal-500/30 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    Developer Administrative Console
                    <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-mono">
                      Full Privileges
                    </span>
                  </h4>
                  <p className="text-[11px] text-neutral-400">
                    You have administrative control to toggle availability, update broadcast telemetry, and audit security events.
                  </p>
                </div>
              </div>

              {/* Availability Mode Selector */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-mono text-neutral-400 mr-1">Availability:</span>
                {(["AVAILABLE_NOW", "INTERVIEWING", "SPRINT_MODE"] as const).map((key) => (
                  <button
                    key={key}
                    onClick={() => updateDeveloperStatus({ availability: key })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      developerStatus.availability === key
                        ? availabilityLabels[key].color
                        : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {key === "AVAILABLE_NOW" ? "Open to Work" : key === "INTERVIEWING" ? "Interviewing" : "Sprint Mode"}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isAuthenticated && role === "RECRUITER" && (
            <div className="px-6 py-4 bg-purple-950/20 border-b border-purple-500/30 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    Recruiter VIP Fast-Track Mode
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono">
                      {user?.company || "Talent Partner"}
                    </span>
                  </h4>
                  <p className="text-[11px] text-purple-200/80">
                    Welcome, {user?.name}! You have priority recruitment access, verified credential badges, and direct messaging channel.
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${profileData.email}?subject=Priority%20Interview%20Invitation%20from%20${encodeURIComponent(user?.company || "Recruiter")}`}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-bold shadow-md shadow-purple-500/20 hover:opacity-90 transition-all flex items-center gap-1.5"
              >
                <span>Schedule Fast-Track Chat</span>
              </a>
            </div>
          )}

          {!isAuthenticated && (
            <div className="px-6 py-3 bg-neutral-900/40 border-b border-neutral-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-neutral-400">
                <Lock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span>Developer Management controls locked. Sign in to update availability status or inspect JWT cryptographic claims.</span>
              </div>
              <button
                onClick={() => openAuthModal("admin")}
                className="text-teal-400 hover:text-teal-300 font-bold transition-colors cursor-pointer text-xs shrink-0"
              >
                Sign In to Unlock →
              </button>
            </div>
          )}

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
                    {developerStatus.statusMessage}
                  </p>

                  {/* Admin inline broadcast updater */}
                  {isAuthenticated && role === "ADMIN" && (
                    <form onSubmit={handleUpdateBroadcast} className="mt-4 pt-4 border-t border-neutral-800/80">
                      <label className="block text-[11px] font-mono text-teal-400 mb-1.5">
                        Broadcast Live Status Message (Admin Privilege):
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={broadcastDraft}
                          onChange={(e) => setBroadcastDraft(e.target.value)}
                          placeholder="Type an updated focus message..."
                          className="flex-1 px-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500/60"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-1.5 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-bold hover:bg-teal-500/30 transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          <span>Publish</span>
                        </button>
                      </div>
                      {broadcastSaved && (
                        <p className="mt-1 text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Status message updated live in local session & audit log.
                        </p>
                      )}
                    </form>
                  )}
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
                {/* Live Availability Status Card */}
                <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                      Availability Status
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500">
                      {developerStatus.updatedAt}
                    </span>
                  </div>
                  <div className={`p-3 rounded-xl border flex items-center gap-2.5 ${currentAvailability.color}`}>
                    <span className={`w-2.5 h-2.5 rounded-full ${currentAvailability.dot} animate-pulse`} />
                    <span className="text-xs font-bold">{currentAvailability.label}</span>
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-snug">
                    Open for Software Engineering internships, junior full-stack roles, and distributed systems projects.
                  </p>
                </div>

                {/* Key Status Metrics */}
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

