"use client";

import React, { useEffect, useState } from "react";
import {
  Search,
  Code2,
  Award,
  Briefcase,
  FileText,
  User,
  Mail,
  GraduationCap,
  X,
  Sparkles,
  KeyRound,
  ShieldCheck,
  LogOut,
  Lock,
} from "lucide-react";
import { profileData } from "../../data/profile";
import { useAuth } from "../../context/AuthContext";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const { isAuthenticated, role, openAuthModal, openJwtInspector, logout } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  const authActions = isAuthenticated
    ? [
        {
          label: "Inspect JWT Session Claims & Security Telemetry",
          id: "cmd_jwt",
          icon: Code2,
          isAction: true,
          action: () => openJwtInspector(),
        },
        {
          label: `Sign Out (${role} Session)`,
          id: "cmd_logout",
          icon: LogOut,
          isAction: true,
          action: () => logout(),
        },
      ]
    : [
        {
          label: "Developer Sign In (Admin Portal)",
          id: "cmd_login_admin",
          icon: KeyRound,
          isAction: true,
          action: () => openAuthModal("admin"),
        },
        {
          label: "Recruiter Fast-Pass (Instant Access)",
          id: "cmd_login_recruiter",
          icon: Briefcase,
          isAction: true,
          action: () => openAuthModal("recruiter"),
        },
      ];

  const items = [
    ...authActions,
    { label: "Home / Hero", id: "hero", icon: User },
    { label: "About Journey", id: "about", icon: User },
    { label: "Developer Dashboard", id: "dashboard", icon: Sparkles },
    { label: "Skills & Tech Stack", id: "skills", icon: Code2 },
    { label: "Projects Showcase", id: "projects", icon: Code2 },
    { label: "Internships & Experience", id: "experience", icon: Briefcase },
    { label: "Certifications Gallery", id: "certifications", icon: Award },
    { label: "Resume Center", id: "resume", icon: FileText },
    { label: "GitHub Analytics", id: "github", icon: Code2 },
    { label: "Education Details", id: "education", icon: GraduationCap },
    { label: "Contact & Direct Message", id: "contact", icon: Mail },
  ];

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item: (typeof items)[0]) => {
    onOpenChange(false);
    if ("isAction" in item && item.isAction && typeof item.action === "function") {
      item.action();
      return;
    }
    const element = document.getElementById(item.id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-xl bg-[#0D111C] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-neutral-800">
          <Search className="w-4 h-4 text-neutral-400 shrink-0 mr-3" />
          <input
            type="text"
            placeholder="Type a command or search section (e.g. Projects, Skills)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent py-4 text-sm text-white focus:outline-none placeholder-neutral-500"
            autoFocus
          />
          <button
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="p-4 text-xs text-center text-neutral-500">No matching section found.</p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-teal-500/10 hover:border hover:border-teal-500/30 text-left text-xs font-semibold text-neutral-300 hover:text-white transition-all group"
                >
                  <Icon className="w-4 h-4 text-neutral-400 group-hover:text-teal-400 transition-colors" />
                  <span>{item.label}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-neutral-950/80 border-t border-neutral-900 flex items-center justify-between text-[11px] text-neutral-500">
          <span>Navigate with <kbd className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300">Esc</kbd> to close</span>
          <span className="text-teal-400 font-semibold">{profileData.name} Portfolio</span>
        </div>
      </div>
    </div>
  );
}
