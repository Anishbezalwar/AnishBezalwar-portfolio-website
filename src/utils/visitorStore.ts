import { VisitorEntry, VisitorStats } from "../types/auth";

// Initial seed data so the dashboard immediately shows realistic, impressive visitor records
const initialVisitors: VisitorEntry[] = [
  {
    id: "vis_rec_meta_01",
    name: "Sarah Jenkins",
    email: "s.jenkins@meta.com",
    role: "RECRUITER",
    title: "Senior Tech Talent Partner",
    company: "Meta Platforms",
    linkedin: "https://linkedin.com/in/sarah-jenkins-talent",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    purpose: "Full-Stack Engineer Role (Frontend / React / Node)",
    note: "Reviewed your Swiggy clone and API architectures. Outstanding system design and clean code structure. Would love to fast-track an interview.",
    enteredAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    lastActive: "42 mins ago",
    source: "Direct Referral",
  },
  {
    id: "vis_dev_github_02",
    name: "Alex Rivera",
    email: "alex.rivera@github.com",
    role: "DEVELOPER",
    title: "Open-Source Staff Engineer",
    company: "GitHub / Microsoft",
    githubUsername: "alexrivera-oss",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    purpose: "Code Review & Tech Collaboration",
    note: "Impressive Next.js 16 + TypeScript stack implementation. Clean JWT handling and fluid aesthetic.",
    enteredAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    lastActive: "3 hours ago",
    source: "GitHub Profile",
  },
  {
    id: "vis_founder_stripe_03",
    name: "Marcus Vance",
    email: "marcus@vancecloud.io",
    role: "RECRUITER",
    title: "Founder & CTO",
    company: "VanceCloud Technologies",
    linkedin: "https://linkedin.com/in/marcus-vance",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    purpose: "High-Priority Contract / Full-Time Hire",
    note: "Seeking high-speed full-stack engineer for distributed services backend with Express & MongoDB.",
    enteredAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    lastActive: "1 day ago",
    source: "LinkedIn Post",
  },
];

// In-memory store (persists during server runtime)
declare global {
  // eslint-disable-next-line no-var
  var __VISITOR_STORE__: VisitorEntry[] | undefined;
}

if (!globalThis.__VISITOR_STORE__) {
  globalThis.__VISITOR_STORE__ = [...initialVisitors];
}

export function getVisitors(): VisitorEntry[] {
  return globalThis.__VISITOR_STORE__ || [];
}

export function addOrUpdateVisitor(visitor: Omit<VisitorEntry, "id" | "enteredAt" | "lastActive"> & { id?: string }): VisitorEntry {
  const visitors = globalThis.__VISITOR_STORE__ || [];
  const now = new Date().toISOString();

  // Check if visitor with same email or githubUsername exists
  const existingIndex = visitors.findIndex(
    (v) => (visitor.email && v.email.toLowerCase() === visitor.email.toLowerCase()) ||
           (visitor.githubUsername && v.githubUsername && v.githubUsername.toLowerCase() === visitor.githubUsername.toLowerCase())
  );

  if (existingIndex >= 0) {
    const existing = visitors[existingIndex];
    const updated: VisitorEntry = {
      ...existing,
      ...visitor,
      role: visitor.role || existing.role,
      lastActive: "Active now",
      note: visitor.note || existing.note,
      purpose: visitor.purpose || existing.purpose,
      company: visitor.company || existing.company,
    };
    visitors[existingIndex] = updated;
    return updated;
  }

  const newEntry: VisitorEntry = {
    id: visitor.id || `vis_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: visitor.name,
    email: visitor.email,
    role: visitor.role,
    title: visitor.title || (visitor.role === "RECRUITER" ? "Talent Scout / Hiring Manager" : "Software Engineer"),
    company: visitor.company || "Independent",
    githubUsername: visitor.githubUsername,
    linkedin: visitor.linkedin,
    avatar: visitor.avatar || "",
    purpose: visitor.purpose || "Exploring Portfolio & Opportunities",
    note: visitor.note || "Logged in to view verified credentials and developer metrics.",
    enteredAt: now,
    lastActive: "Just now",
    source: visitor.source || "Portfolio Portal",
  };

  visitors.unshift(newEntry);
  globalThis.__VISITOR_STORE__ = visitors;
  return newEntry;
}

export function deleteVisitor(id: string): boolean {
  const visitors = globalThis.__VISITOR_STORE__ || [];
  const initialLength = visitors.length;
  globalThis.__VISITOR_STORE__ = visitors.filter((v) => v.id !== id);
  return globalThis.__VISITOR_STORE__.length < initialLength;
}

export function getVisitorStats(): VisitorStats {
  const visitors = getVisitors();
  return {
    total: visitors.length,
    recruiters: visitors.filter((v) => v.role === "RECRUITER").length,
    developers: visitors.filter((v) => v.role === "DEVELOPER").length,
    activeToday: visitors.length,
  };
}
