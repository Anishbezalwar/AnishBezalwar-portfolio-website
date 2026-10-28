"use client";

import React, { useState, useEffect } from "react";
import {
  Shield,
  Lock,
  User,
  KeyRound,
  Sparkles,
  Briefcase,
  X,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Terminal,
  ArrowRight,
  ShieldCheck,
  Mail,
  Building2,
  Github,
  Search,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { GithubIcon } from "../ui/icons";

export default function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalTab,
    login,
    loginAsRecruiter,
    loginAsDeveloper,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<"recruiter" | "developer" | "admin">(authModalTab);
  
  // Admin fields
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Recruiter fields
  const [recruiterName, setRecruiterName] = useState("");
  const [recruiterEmail, setRecruiterEmail] = useState("");
  const [recruiterCompany, setRecruiterCompany] = useState("");
  const [recruiterPurpose, setRecruiterPurpose] = useState("Hiring Full-Time Software Engineer");
  const [recruiterNote, setRecruiterNote] = useState("");
  const [recruiterLinkedin, setRecruiterLinkedin] = useState("");

  // GitHub developer fields
  const [githubUser, setGithubUser] = useState("");
  const [githubData, setGithubData] = useState<{
    name?: string;
    company?: string;
    avatar_url?: string;
    bio?: string;
    public_repos?: number;
  } | null>(null);
  const [isFetchingGithub, setIsFetchingGithub] = useState(false);
  const [devNote, setDevNote] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Sync tab state
  useEffect(() => {
    setActiveTab(authModalTab);
    setErrorMsg(null);
    setSuccessMsg(null);
  }, [authModalTab, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMsg("Please enter both username and password.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    const res = await login(username.trim(), password.trim());
    setIsLoading(false);

    if (!res.success) {
      setErrorMsg(res.error || "Invalid developer credentials.");
    } else {
      setSuccessMsg("Developer credentials verified. Welcome back, Anish!");
    }
  };

  const handleQuickFillAdmin = () => {
    setUsername("admin");
    setPassword("dev2026");
    setErrorMsg(null);
  };

  const handleRecruiterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruiterName.trim() && !recruiterEmail.trim()) {
      setErrorMsg("Please provide your name or work email to generate your visitor pass.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    const res = await loginAsRecruiter({
      name: recruiterName.trim() || "Verified Tech Recruiter",
      email: recruiterEmail.trim() || "recruiter@guest.dev",
      company: recruiterCompany.trim() || "Tech Talent Partner",
      purpose: recruiterPurpose,
      note: recruiterNote.trim() || "Checked in to review technical skills and explore hiring opportunities.",
      linkedin: recruiterLinkedin.trim() || undefined,
    });
    setIsLoading(false);

    if (res.success) {
      setSuccessMsg("Recruiter VIP Pass generated! Welcome to Anish's portfolio.");
    } else {
      setErrorMsg("Failed to initialize visitor session. Please retry.");
    }
  };

  const handleFetchGithub = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!githubUser.trim()) return;

    setIsFetchingGithub(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(githubUser.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setGithubData({
          name: data.name,
          company: data.company,
          avatar_url: data.avatar_url,
          bio: data.bio,
          public_repos: data.public_repos,
        });
      } else {
        // Fallback placeholder if rate limited or not found
        setGithubData({
          name: githubUser.trim(),
          avatar_url: `https://github.com/${githubUser.trim()}.png`,
        });
      }
    } catch {
      setGithubData({
        name: githubUser.trim(),
        avatar_url: `https://github.com/${githubUser.trim()}.png`,
      });
    } finally {
      setIsFetchingGithub(false);
    }
  };

  const handleDeveloperSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = githubUser.trim() || "github-developer";
    setIsLoading(true);
    setErrorMsg(null);

    const res = await loginAsDeveloper({
      githubUsername: cleanUser,
      name: githubData?.name || cleanUser,
      email: `${cleanUser.toLowerCase()}@github.peer`,
      company: githubData?.company || "Open-Source Community",
      avatarUrl: githubData?.avatar_url || `https://github.com/${cleanUser}.png`,
      note: devNote.trim() || "Reviewed full-stack architecture and engineering projects.",
    });
    setIsLoading(false);

    if (res.success) {
      setSuccessMsg(`Welcome @${cleanUser}! Verified developer peer session started.`);
    } else {
      setErrorMsg("Failed to initialize developer session.");
    }
  };

  const quickRecruiterSample = (name: string, comp: string, email: string) => {
    setRecruiterName(name);
    setRecruiterCompany(comp);
    setRecruiterEmail(email);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#090D16] border border-neutral-800 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dynamic accent gradient */}
        <div className="h-1.5 w-full bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-500" />

        {/* Modal Header */}
        <div className="px-6 sm:px-8 pt-5 pb-4 flex items-center justify-between border-b border-neutral-800/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-teal-500/15 border border-teal-500/30 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                Visitor Check-In & Access Portal
              </h3>
              <p className="text-xs text-neutral-400">
                JWT Authenticated • Real-Time Lead & Session Intelligence
              </p>
            </div>
          </div>

          <button
            onClick={closeAuthModal}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
            aria-label="Close authentication modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Tab Selector */}
        <div className="px-6 sm:px-8 pt-4">
          <div className="grid grid-cols-3 p-1 rounded-2xl bg-neutral-900/90 border border-neutral-800 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => {
                setActiveTab("recruiter");
                setErrorMsg(null);
              }}
              className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "recruiter"
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Recruiter Pass</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("developer");
                setErrorMsg(null);
              }}
              className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "developer"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Peer</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("admin");
                setErrorMsg(null);
              }}
              className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === "admin"
                  ? "bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Admin Passkey</span>
            </button>
          </div>
        </div>

        {/* Alerts */}
        <div className="px-6 sm:px-8 pt-3">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}
        </div>

        {/* Tab 1: Recruiter / Visitor VIP Fast-Pass */}
        <div className="p-6 sm:p-8 pt-4">
          {activeTab === "recruiter" && (
            <form onSubmit={handleRecruiterSubmit} className="space-y-3.5">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[11.5px] text-purple-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-purple-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Recruiter & Talent Check-In
                  </span>
                  <span className="text-[10px] text-purple-400 font-mono">Instant Verified Badge</span>
                </div>
                Enter your details to receive an executive visitor pass, direct interview fast-track, and alert Anish of your interest.
              </div>

              {/* Quick Fill Pills */}
              <div className="flex items-center gap-1.5 flex-wrap text-[10px]">
                <span className="text-neutral-500">Quick Fill:</span>
                <button
                  type="button"
                  onClick={() => quickRecruiterSample("Sarah Jenkins", "Google", "sarah.jenkins@google.com")}
                  className="px-2 py-0.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-purple-500/50 cursor-pointer"
                >
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => quickRecruiterSample("David Miller", "Stripe", "david@stripe.com")}
                  className="px-2 py-0.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-purple-500/50 cursor-pointer"
                >
                  Stripe
                </button>
                <button
                  type="button"
                  onClick={() => quickRecruiterSample("Elena Rostova", "Microsoft", "elena@microsoft.com")}
                  className="px-2 py-0.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-purple-500/50 cursor-pointer"
                >
                  Microsoft
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                    Your Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={recruiterName}
                    onChange={(e) => setRecruiterName(e.target.value)}
                    placeholder="e.g. Alex Vance"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500/60"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                    Work Email <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={recruiterEmail}
                    onChange={(e) => setRecruiterEmail(e.target.value)}
                    placeholder="e.g. alex@company.com"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500/60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={recruiterCompany}
                    onChange={(e) => setRecruiterCompany(e.target.value)}
                    placeholder="e.g. Google, Seed Startup"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500/60"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                    Hiring Focus / Purpose
                  </label>
                  <select
                    value={recruiterPurpose}
                    onChange={(e) => setRecruiterPurpose(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs text-white focus:outline-none focus:border-purple-500/60"
                  >
                    <option value="Hiring Full-Time Software Engineer">Full-Time Software Engineer</option>
                    <option value="Software Engineering Internship">Software Engineering Internship</option>
                    <option value="High-Impact Freelance / Contract">Freelance / Contract Project</option>
                    <option value="General Technical Talent Screening">Technical Talent Screening</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                  Direct Note or Opportunity Details (Optional)
                </label>
                <textarea
                  rows={2}
                  value={recruiterNote}
                  onChange={(e) => setRecruiterNote(e.target.value)}
                  placeholder="Tell Anish about the role, team, or questions you have..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500/60 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600 hover:opacity-95 text-xs font-bold text-white shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Briefcase className="w-4 h-4" />
                    <span>Get Verified Recruiter VIP Pass</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Tab 2: GitHub Developer Connect */}
          {activeTab === "developer" && (
            <form onSubmit={handleDeveloperSubmit} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 text-xs text-cyan-200 leading-relaxed">
                <p className="font-bold flex items-center gap-1.5 text-cyan-300 mb-1">
                  <Github className="w-4 h-4" /> Connect with GitHub Profile
                </p>
                Enter your GitHub handle to synchronize your real avatar, name, and public profile badge.
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  GitHub Username
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs">@</span>
                    <input
                      type="text"
                      value={githubUser}
                      onChange={(e) => setGithubUser(e.target.value)}
                      placeholder="e.g. torvalds or your-username"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-500/60"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleFetchGithub()}
                    disabled={isFetchingGithub || !githubUser.trim()}
                    className="px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-cyan-400 hover:bg-neutral-800 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    {isFetchingGithub ? (
                      <span className="w-3.5 h-3.5 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                    ) : (
                      <>
                        <Search className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* GitHub Profile Preview Box */}
              {githubData && (
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-cyan-500/30 flex items-center gap-3 animate-fadeIn">
                  <img
                    src={githubData.avatar_url || `https://github.com/${githubUser}.png`}
                    alt={githubUser}
                    className="w-12 h-12 rounded-full border border-cyan-400/50 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-white truncate">{githubData.name || githubUser}</p>
                    <p className="text-[11px] text-cyan-400 font-mono">@{githubUser}</p>
                    {githubData.bio && (
                      <p className="text-[10px] text-neutral-400 truncate mt-0.5">{githubData.bio}</p>
                    )}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  Peer Reviewer Note / Feedback (Optional)
                </label>
                <textarea
                  rows={2}
                  value={devNote}
                  onChange={(e) => setDevNote(e.target.value)}
                  placeholder="Feedback on tech stack, code structure, or project architecture..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-500/60 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 hover:opacity-95 text-xs font-bold text-white shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Github className="w-4 h-4" />
                    <span>Authorize GitHub Developer Session</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Tab 3: Developer Admin Form */}
          {activeTab === "admin" && (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  Developer Username or Email
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="admin or anish@bezalwar.dev"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500/60 focus:ring-1 focus:ring-teal-500/30"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-neutral-300">Passkey / Password</label>
                  <button
                    type="button"
                    onClick={handleQuickFillAdmin}
                    className="text-[11px] text-teal-400 hover:text-teal-300 font-bold transition-colors cursor-pointer"
                  >
                    ⚡ Auto-Fill Demo Passkey
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter passkey (demo: dev2026)"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500/60 focus:ring-1 focus:ring-teal-500/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                <span>Demo Passkey: <code className="text-teal-300 font-bold">dev2026</code></span>
                <span className="text-neutral-500">HS256 Verified</span>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-600 hover:opacity-95 text-sm font-bold text-white shadow-lg shadow-teal-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    <span>Authorize Developer Session</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Security Footer Details */}
        <div className="px-6 sm:px-8 py-3 bg-neutral-950/80 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono text-neutral-500">
          <div className="flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-teal-400" />
            <span>Stateless JWT • Signed Session Cookie</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-purple-400" />
            <span>Visitor Intelligence Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
