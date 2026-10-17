"use client";

import React, { useState } from "react";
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
    loginWithGithub,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<"admin" | "recruiter">(authModalTab);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [recruiterName, setRecruiterName] = useState("");
  const [recruiterCompany, setRecruiterCompany] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Sync internal tab state if modal opens with specific tab
  React.useEffect(() => {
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
    setIsLoading(true);
    setErrorMsg(null);

    const res = await loginAsRecruiter(recruiterName, recruiterCompany);
    setIsLoading(false);

    if (res.success) {
      setSuccessMsg("Recruiter VIP Mode enabled. Full access granted!");
    } else {
      setErrorMsg("Failed to initialize recruiter session.");
    }
  };

  const handleGithubSubmit = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    const res = await loginWithGithub();
    setIsLoading(false);
    if (!res.success) {
      setErrorMsg("GitHub SSO verification failed.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#090D16] border border-neutral-800 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle top accent gradient */}
        <div className="h-1.5 w-full bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-500" />

        {/* Modal Header */}
        <div className="px-6 sm:px-8 pt-6 pb-4 flex items-center justify-between border-b border-neutral-800/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-teal-500/15 border border-teal-500/30 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Developer & Talent Portal
              </h3>
              <p className="text-xs text-neutral-400">
                JWT Authenticated • Role-Based Access Control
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

        {/* Tab Selection */}
        <div className="px-6 sm:px-8 pt-4">
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-neutral-900/90 border border-neutral-800">
            <button
              type="button"
              onClick={() => {
                setActiveTab("admin");
                setErrorMsg(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "admin"
                  ? "bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Developer Admin</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("recruiter");
                setErrorMsg(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "recruiter"
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Recruiter Fast-Pass</span>
            </button>
          </div>
        </div>

        {/* Alerts */}
        <div className="px-6 sm:px-8 pt-3">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2 animate-shake">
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

        {/* Form Body */}
        <div className="p-6 sm:p-8 pt-4">
          {activeTab === "admin" ? (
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
          ) : (
            <form onSubmit={handleRecruiterSubmit} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/25 text-xs text-purple-200 leading-relaxed">
                <p className="font-bold flex items-center gap-1.5 text-purple-300 mb-1">
                  <Sparkles className="w-4 h-4" /> Instant VIP Access for Hiring Teams
                </p>
                No password required! Get instant verified credentials access, direct calendar booking, and recruiter priority metrics.
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={recruiterName}
                  onChange={(e) => setRecruiterName(e.target.value)}
                  placeholder="e.g. Alex (Engineering Manager)"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  Company / Organization (Optional)
                </label>
                <input
                  type="text"
                  value={recruiterCompany}
                  onChange={(e) => setRecruiterCompany(e.target.value)}
                  placeholder="e.g. Google, Stripe, Microsoft"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600 hover:opacity-95 text-sm font-bold text-white shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Briefcase className="w-4 h-4" />
                    <span>Enter Recruiter VIP Mode</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Social SSO Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-800" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#090D16] px-3 text-neutral-500 font-mono">
                OR CONTINUE WITH
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGithubSubmit}
            disabled={isLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-neutral-900 border border-neutral-800 hover:bg-neutral-850 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-sm"
          >
            <GithubIcon className="w-4 h-4 text-white" />
            <span>GitHub Developer SSO</span>
          </button>
        </div>

        {/* Security Footer Details */}
        <div className="px-6 sm:px-8 py-3 bg-neutral-950/80 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono text-neutral-500">
          <div className="flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-teal-400" />
            <span>Stateless JWT • Signed Session Cookie</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-purple-400" />
            <span>Encrypted Token Audit</span>
          </div>
        </div>
      </div>
    </div>
  );
}
