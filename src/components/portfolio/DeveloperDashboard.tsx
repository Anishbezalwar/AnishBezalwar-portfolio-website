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
  Users,
  Mail,
  Download,
  Trash2,
  Copy,
  Check,
  Building2,
  ExternalLink,
  MessageSquare,
  Search,
  UserCheck,
} from "lucide-react";
import { profileData } from "../../data/profile";
import { useAuth } from "../../context/AuthContext";
import { VisitorEntry } from "../../types/auth";
import { GithubIcon } from "../ui/icons";

export default function DeveloperDashboard() {
  const {
    isAuthenticated,
    user,
    role,
    developerStatus,
    updateDeveloperStatus,
    openAuthModal,
    openJwtInspector,
    openUserProfile,
    logout,
    visitors,
    visitorStats,
    removeVisitor,
    refreshVisitors,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<"telemetry" | "visitors">("telemetry");
  const [visitorFilter, setVisitorFilter] = useState<"ALL" | "RECRUITER" | "DEVELOPER">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [broadcastDraft, setBroadcastDraft] = useState("");
  const [broadcastSaved, setBroadcastSaved] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleUpdateBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastDraft.trim()) return;
    updateDeveloperStatus({ statusMessage: broadcastDraft.trim() });
    setBroadcastDraft("");
    setBroadcastSaved(true);
    setTimeout(() => setBroadcastSaved(false), 3000);
  };

  const handleCopyEmail = (id: string, email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const exportVisitorsCsv = () => {
    if (!visitors || visitors.length === 0) return;
    const headers = ["Name", "Email", "Role", "Company", "Title", "Purpose", "Note", "Entered At"];
    const rows = visitors.map((v) => [
      `"${(v.name || "").replace(/"/g, '""')}"`,
      `"${(v.email || "").replace(/"/g, '""')}"`,
      `"${v.role || ""}"`,
      `"${(v.company || "").replace(/"/g, '""')}"`,
      `"${(v.title || "").replace(/"/g, '""')}"`,
      `"${(v.purpose || "").replace(/"/g, '""')}"`,
      `"${(v.note || "").replace(/"/g, '""')}"`,
      `"${v.enteredAt || ""}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `anish_bezalwar_visitor_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  // Filter visitors
  const filteredVisitors = visitors.filter((v) => {
    const matchesRole = visitorFilter === "ALL" || v.role === visitorFilter;
    const matchesSearch =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.company && v.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
      v.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.purpose && v.purpose.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesRole && matchesSearch;
  });

  return (
    <section id="dashboard" className="py-24 bg-black text-white relative border-t border-neutral-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Special Developer & Visitor Hub
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Live Engineering & <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Visitor Intelligence</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Real-time breakdown of current engineering telemetry, active project highlights, and verified incoming visitor leads.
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
                  <button
                    onClick={openUserProfile}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                      role === "ADMIN"
                        ? "bg-teal-500/15 border-teal-500/40 text-teal-300 hover:bg-teal-500/25"
                        : role === "RECRUITER"
                        ? "bg-purple-500/15 border-purple-500/40 text-purple-300 hover:bg-purple-500/25"
                        : "bg-cyan-500/15 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25"
                    }`}
                    title="Open My Visitor Profile"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{role === "ADMIN" ? "ADMIN: ACTIVE" : role === "RECRUITER" ? "RECRUITER: VIP" : "DEVELOPER: PEER"}</span>
                  </button>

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
                    onClick={() => openAuthModal("recruiter")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-bold hover:bg-purple-500/25 transition-all cursor-pointer"
                  >
                    <Briefcase className="w-3 h-3 text-purple-400" />
                    <span>Visitor Check-In</span>
                  </button>
                  <button
                    onClick={() => openAuthModal("admin")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold hover:bg-teal-500/20 transition-all cursor-pointer"
                  >
                    <KeyRound className="w-3 h-3 text-teal-400" />
                    <span>Admin Passkey</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Tab Switcher: Engineering Telemetry vs Visitor Intelligence */}
          <div className="px-6 py-3 bg-[#0A0E17] border-b border-neutral-800/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-neutral-950 border border-neutral-800 text-xs font-bold">
              <button
                onClick={() => setActiveTab("telemetry")}
                className={`px-4 py-1.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === "telemetry"
                    ? "bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm font-extrabold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Engineering Telemetry</span>
              </button>

              <button
                onClick={() => setActiveTab("visitors")}
                className={`px-4 py-1.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === "visitors"
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm font-extrabold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Visitor & Recruiter Intelligence</span>
                <span className="px-1.5 py-0.2 rounded-full bg-purple-500/30 text-purple-200 text-[10px] font-mono">
                  {visitorStats.total} Leads
                </span>
              </button>
            </div>

            {/* Quick Context / Visitor Action */}
            <div className="flex items-center gap-2">
              {activeTab === "visitors" && (
                <button
                  onClick={exportVisitorsCsv}
                  className="px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-purple-500/40 text-xs font-bold text-neutral-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                  title="Download CSV lead list"
                >
                  <Download className="w-3 h-3 text-purple-400" />
                  <span>Export CSV</span>
                </button>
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
                    You have administrative control to inspect incoming visitor leads, toggle availability, update broadcast telemetry, and audit security events.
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
                    Welcome, {user?.name}! Your check-in is logged in Anish's visitor roster. You have direct priority contact access.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={openUserProfile}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5 text-purple-300" />
                  <span>My Profile Pass</span>
                </button>
                <a
                  href={`mailto:${profileData.email}?subject=Priority%20Interview%20Invitation%20from%20${encodeURIComponent(user?.company || "Recruiter")}`}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-bold shadow-md shadow-purple-500/20 hover:opacity-90 transition-all flex items-center gap-1.5"
                >
                  <span>Schedule Fast-Track Chat</span>
                </a>
              </div>
            </div>
          )}

          {/* TAB 1: ENGINEERING TELEMETRY */}
          {activeTab === "telemetry" && (
            <div className="p-6 sm:p-8 animate-fadeIn">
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
          )}

          {/* TAB 2: VISITOR & RECRUITER INTELLIGENCE HUB */}
          {activeTab === "visitors" && (
            <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
              
              {/* Executive KPI Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10.5px] uppercase tracking-wider font-bold text-neutral-400 block">Total Visitors</span>
                    <span className="text-xl sm:text-2xl font-black text-white font-mono">{visitorStats.total}</span>
                    <span className="text-[10px] text-purple-400 font-semibold block">Profiles Logged</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10.5px] uppercase tracking-wider font-bold text-neutral-400 block">Hiring Teams</span>
                    <span className="text-xl sm:text-2xl font-black text-indigo-300 font-mono">{visitorStats.recruiters}</span>
                    <span className="text-[10px] text-indigo-400 font-semibold block">Verified Recruiters</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    <GithubIcon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[10.5px] uppercase tracking-wider font-bold text-neutral-400 block">Developer Peers</span>
                    <span className="text-xl sm:text-2xl font-black text-cyan-300 font-mono">{visitorStats.developers}</span>
                    <span className="text-[10px] text-cyan-400 font-semibold block">GitHub Engineers</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-teal-500/15 text-teal-400 border border-teal-500/30">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10.5px] uppercase tracking-wider font-bold text-neutral-400 block">Live Pipeline</span>
                    <span className="text-xl sm:text-2xl font-black text-teal-300 font-mono">{visitorStats.activeToday}</span>
                    <span className="text-[10px] text-teal-400 font-semibold block">Active Sessions</span>
                  </div>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-neutral-400 font-bold mr-1">Filter By:</span>
                  {(["ALL", "RECRUITER", "DEVELOPER"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setVisitorFilter(tab)}
                      className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                        visitorFilter === tab
                          ? "bg-purple-500/25 border border-purple-500/50 text-purple-200"
                          : "bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white"
                      }`}
                    >
                      {tab === "ALL" ? "All Visitors" : tab === "RECRUITER" ? "Recruiters & Founders" : "Developer Peers"}
                    </button>
                  ))}
                </div>

                <div className="relative min-w-[220px]">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, company, email..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500/60"
                  />
                </div>
              </div>

              {/* Visitor Leads Roster */}
              <div className="space-y-3">
                {filteredVisitors.length === 0 ? (
                  <div className="p-8 text-center rounded-2xl bg-neutral-900/30 border border-neutral-800 text-neutral-400 text-xs">
                    No visitor records found matching your filter.
                  </div>
                ) : (
                  filteredVisitors.map((v) => {
                    const isRecruiter = v.role === "RECRUITER";
                    const isDev = v.role === "DEVELOPER";

                    return (
                      <div
                        key={v.id}
                        className="p-5 rounded-2xl bg-[#090D16] border border-neutral-800 hover:border-neutral-700 transition-all space-y-3 shadow-md"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {/* Avatar */}
                            <div className={`h-11 w-11 rounded-full border-2 overflow-hidden shrink-0 flex items-center justify-center font-bold text-xs ${
                              isRecruiter ? "border-purple-400 bg-purple-950/40 text-purple-300" : isDev ? "border-cyan-400 bg-cyan-950/40 text-cyan-300" : "border-teal-400 bg-teal-950/40 text-teal-300"
                            }`}>
                              {v.avatar ? (
                                <img src={v.avatar} alt={v.name} className="h-full w-full object-cover" />
                              ) : (
                                v.name.charAt(0).toUpperCase()
                              )}
                            </div>

                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-sm font-bold text-white">{v.name}</h4>
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border ${
                                  isRecruiter
                                    ? "bg-purple-500/15 border-purple-500/40 text-purple-300"
                                    : isDev
                                    ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-300"
                                    : "bg-teal-500/15 border-teal-500/40 text-teal-300"
                                }`}>
                                  {v.role}
                                </span>
                                {v.company && (
                                  <span className="text-[11px] font-semibold text-neutral-300 flex items-center gap-1">
                                    <Building2 className="w-3 h-3 text-neutral-500" />
                                    {v.company}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-neutral-400 mt-0.5">
                                {v.title || (isRecruiter ? "Technical Talent Lead" : "Software Engineer")} • {v.email}
                              </p>
                            </div>
                          </div>

                          {/* Quick Actions */}
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <a
                              href={`mailto:${v.email}?subject=Thank%20You%20for%20Visiting%20My%20Portfolio%20—%20Anish%20Bezalwar`}
                              className="px-2.5 py-1.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/30 text-teal-300 text-xs font-semibold flex items-center gap-1 transition-all"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Email Reply</span>
                            </a>

                            <button
                              onClick={() => handleCopyEmail(v.id, v.email)}
                              className="p-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white transition-all cursor-pointer"
                              title="Copy Email"
                            >
                              {copiedId === v.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>

                            {isAuthenticated && role === "ADMIN" && (
                              <button
                                onClick={() => removeVisitor(v.id)}
                                className="p-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 transition-all cursor-pointer"
                                title="Remove Visitor Entry"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Purpose badge & Personal message */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2 border-t border-neutral-800/80 text-xs">
                          <div className="p-2.5 rounded-xl bg-neutral-950/80 border border-neutral-800/60 md:col-span-1">
                            <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-mono block mb-0.5">
                              Intent / Opportunity
                            </span>
                            <span className="font-semibold text-neutral-200 block truncate">
                              {v.purpose || "Reviewing Engineering Portfolio"}
                            </span>
                          </div>

                          <div className="p-2.5 rounded-xl bg-neutral-950/80 border border-neutral-800/60 md:col-span-2">
                            <span className="text-[10px] text-purple-400 uppercase tracking-wider font-mono block mb-0.5">
                              Personal Note / Inquiry
                            </span>
                            <p className="text-neutral-300 text-[11.5px] italic line-clamp-2">
                              "{v.note || "Logged in to inspect developer credentials, tech stack, and project repositories."}"
                            </p>
                          </div>
                        </div>

                        {/* Footer details: Time & Source */}
                        <div className="flex items-center justify-between text-[10px] text-neutral-500 font-mono pt-1">
                          <span>Source: {v.source || "Portfolio Portal Check-In"}</span>
                          <span>Entered: {new Date(v.enteredAt).toLocaleString()} ({v.lastActive})</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Bottom Invite Prompt for non-checked-in users */}
              {!isAuthenticated && (
                <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/30 via-neutral-900 to-cyan-950/30 border border-purple-500/30 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-purple-400" /> Are You Visiting Anish's Portfolio?
                    </h4>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      Check in with your name, company, and message to join the visitor roster and fast-track your inquiry.
                    </p>
                  </div>
                  <button
                    onClick={() => openAuthModal("recruiter")}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-xs font-bold text-white shadow-md hover:opacity-95 transition-all cursor-pointer"
                  >
                    Check In Now →
                  </button>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </section>
  );
}
