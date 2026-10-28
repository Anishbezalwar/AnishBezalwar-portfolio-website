"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  UserCheck,
  Building2,
  Mail,
  Linkedin,
  Github,
  Calendar,
  ShieldCheck,
  Edit3,
  Check,
  Copy,
  ExternalLink,
  Sparkles,
  MessageSquare,
  LogOut,
  KeyRound,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { profileData } from "../../data/profile";

export default function UserProfileModal() {
  const {
    isUserProfileOpen,
    closeUserProfile,
    user,
    role,
    token,
    updateUserProfile,
    openJwtInspector,
    logout,
  } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [copiedToken, setCopiedToken] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form edit states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [purpose, setPurpose] = useState("");
  const [note, setNote] = useState("");

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setCompany(user.company || "");
      setTitle(user.title || "");
      setLinkedin(user.linkedin || "");
      setPurpose(user.purpose || "Reviewing Engineering Portfolio");
      setNote(user.note || "");
    }
  }, [user, isUserProfileOpen]);

  // Escape key handler
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isUserProfileOpen) {
        closeUserProfile();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isUserProfileOpen, closeUserProfile]);

  if (!isUserProfileOpen || !user) return null;

  const handleCopyToken = () => {
    if (token) {
      navigator.clipboard.writeText(token);
      setCopiedToken(true);
      setTimeout(() => setCopiedToken(false), 2500);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const res = await updateUserProfile({
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      title: title.trim(),
      linkedin: linkedin.trim(),
      purpose: purpose.trim(),
      note: note.trim(),
    });
    setIsSaving(false);
    if (res.success) {
      setSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const roleColors = {
    ADMIN: {
      badge: "bg-teal-500/15 border-teal-500/40 text-teal-300",
      ring: "border-teal-400",
      glow: "shadow-teal-500/30",
      label: "PORTFOLIO OWNER & ADMIN",
    },
    RECRUITER: {
      badge: "bg-purple-500/15 border-purple-500/40 text-purple-300",
      ring: "border-purple-400",
      glow: "shadow-purple-500/30",
      label: "VERIFIED RECRUITER VIP",
    },
    DEVELOPER: {
      badge: "bg-cyan-500/15 border-cyan-500/40 text-cyan-300",
      ring: "border-cyan-400",
      glow: "shadow-cyan-500/30",
      label: "GITHUB DEVELOPER PEER",
    },
    GUEST: {
      badge: "bg-amber-500/15 border-amber-500/40 text-amber-300",
      ring: "border-amber-400",
      glow: "shadow-amber-500/30",
      label: "AUTHENTICATED VISITOR",
    },
  };

  const currentRoleStyle = roleColors[role] || roleColors.GUEST;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-hidden"
      role="presentation"
    >
      {/* Background overlay */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md animate-in fade-in-0 duration-200"
        onClick={closeUserProfile}
        aria-hidden="true"
      />

      {/* Main Card Container */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-profile-title"
        className="relative z-50 w-full max-w-lg max-h-[88vh] rounded-3xl p-[1.5px] overflow-hidden shadow-[0_0_60px_rgba(139,92,246,0.3)] animate-in fade-in-0 zoom-in-95 duration-200 flex flex-col my-auto"
      >
        {/* Animated border beam */}
        <span className="absolute inset-[-1000%] animate-border-spin bg-[conic-gradient(from_0deg,#a855f7,#6366f1,#06b6d4,#14b8a6,#ec4899,#a855f7)] opacity-85" />

        {/* Card Body */}
        <div className="relative w-full flex flex-col max-h-[calc(88vh-3px)] rounded-[22px] bg-gradient-to-b from-[#0F1422] via-[#0A0D18] to-[#060810] text-white overflow-hidden border border-white/10">
          
          {/* Header Bar */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-xl border ${currentRoleStyle.badge}`}>
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 id="user-profile-title" className="text-sm font-bold text-white flex items-center gap-2">
                  Visitor Credentials & Profile
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <p className="text-[10.5px] text-neutral-400 font-mono">
                  Session Token: HS256 Verified • Stateless
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {!isEditing && role !== "ADMIN" && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-2.5 py-1 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Edit Visitor Information"
                >
                  <Edit3 className="w-3 h-3 text-cyan-400" />
                  <span>Edit</span>
                </button>
              )}
              <button
                onClick={closeUserProfile}
                className="p-1.5 rounded-full text-neutral-400 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors cursor-pointer"
                aria-label="Close user profile"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Success toast if updated */}
          {saveSuccess && (
            <div className="mx-6 mt-3 p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2 font-medium">
              <Check className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Visitor profile updated! Changes synced live to Anish's visitor roster.</span>
            </div>
          )}

          {/* Scrollable Content Body */}
          <div className="overflow-y-auto p-6 space-y-5 custom-scrollbar">
            
            {/* Top Identity Card */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex items-center gap-4">
              <div className={`relative h-14 w-14 rounded-full border-2 ${currentRoleStyle.ring} overflow-hidden shrink-0 shadow-lg ${currentRoleStyle.glow} bg-neutral-900 flex items-center justify-center`}>
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-lg font-black bg-gradient-to-br from-white to-neutral-400 bg-clip-text text-transparent">
                    {user.name ? user.name.charAt(0).toUpperCase() : "V"}
                  </div>
                )}
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-black" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`px-2 py-0.5 rounded-full text-[9.5px] font-mono font-bold uppercase tracking-wider border ${currentRoleStyle.badge}`}>
                    {currentRoleStyle.label}
                  </span>
                  {user.githubUsername && (
                    <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-[9.5px] font-mono text-cyan-300 border border-neutral-700 flex items-center gap-1">
                      <Github className="w-2.5 h-2.5" /> @{user.githubUsername}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-white truncate">{user.name}</h4>
                <p className="text-xs text-neutral-400 truncate flex items-center gap-1.5 mt-0.5">
                  <Building2 className="w-3 h-3 text-neutral-500 shrink-0" />
                  <span>{user.company || "Independent Tech Leader"}</span>
                  {user.title && <span className="text-neutral-500">• {user.title}</span>}
                </p>
              </div>
            </div>

            {/* Profile Editing Form Mode */}
            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-3.5 bg-neutral-950/60 p-4 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                    Update Visitor Information
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="text-[11px] text-neutral-400 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-cyan-500/60"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Company / Organization</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Google, Stripe, Meta"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-cyan-500/60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-cyan-500/60"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Job Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Engineering Manager, Tech Recruiter"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-cyan-500/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-neutral-400 block mb-1">Purpose of Visit</label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-cyan-500/60"
                  >
                    <option value="Hiring Full-Time Software Engineer">Hiring Full-Time Software Engineer</option>
                    <option value="Software Engineering Internship">Software Engineering Internship</option>
                    <option value="Freelance / Contract Project Opportunity">Freelance / Contract Project Opportunity</option>
                    <option value="Peer Code Review & Technical Architecture Assessment">Peer Code Review & Architecture Assessment</option>
                    <option value="General Professional Networking">General Professional Networking</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] text-neutral-400 block mb-1">Personal Note / Inquiry for Anish</label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Leave a message, feedback, or role details for Anish..."
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-cyan-500/60 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-xs font-bold text-white shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? (
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Save & Synchronize Profile</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* View Mode */
              <div className="space-y-3.5">
                {/* Contact & Organization info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-neutral-400 uppercase font-mono">Email</p>
                      <p className="font-semibold text-neutral-200 truncate">{user.email || "No email on file"}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-purple-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-neutral-400 uppercase font-mono">Organization</p>
                      <p className="font-semibold text-neutral-200 truncate">{user.company || "Independent"}</p>
                    </div>
                  </div>
                </div>

                {/* Purpose of Visit Card */}
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-cyan-300 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="uppercase tracking-wider font-bold">Purpose of Visit</span>
                  </div>
                  <p className="text-xs text-neutral-200 font-medium">
                    {user.purpose || "Exploring Anish's projects, technical stack, and software engineering credentials."}
                  </p>
                </div>

                {/* Personal Note */}
                {user.note && (
                  <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-purple-300 mb-1">
                      <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
                      <span className="uppercase tracking-wider font-bold">Note for Anish</span>
                    </div>
                    <p className="text-xs text-purple-200/90 leading-relaxed italic">
                      "{user.note}"
                    </p>
                  </div>
                )}

                {/* Permissions & Verified Credentials */}
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                    Granted Session Privileges
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {user.permissions?.map((perm) => (
                      <span
                        key={perm}
                        className="px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 text-[10px] font-mono text-neutral-300"
                      >
                        {perm}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Session Security Token bar */}
                <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-neutral-400 font-mono text-[11px] truncate mr-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">JWT HS256: {token ? `${token.substring(0, 16)}...` : "Active"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={handleCopyToken}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[11px] font-mono text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer transition-all"
                      title="Copy JWT Token"
                    >
                      {copiedToken ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedToken ? "Copied" : "Copy Token"}</span>
                    </button>
                    <button
                      onClick={() => {
                        closeUserProfile();
                        openJwtInspector();
                      }}
                      className="px-2.5 py-1 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-[11px] font-mono text-teal-300 flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <KeyRound className="w-3 h-3 text-teal-400" />
                      <span>Claims</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions Footer Grid */}
            <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-2 text-xs">
              <a
                href={`mailto:${profileData.email}?subject=Priority%20Inquiry%20from%20${encodeURIComponent(user.name)}%20(${encodeURIComponent(user.company || "Partner")})`}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold shadow-md shadow-teal-500/20 hover:opacity-95 transition-all text-center"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Anish Direct</span>
              </a>

              <button
                onClick={() => {
                  closeUserProfile();
                  logout();
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 font-bold transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out Session</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
