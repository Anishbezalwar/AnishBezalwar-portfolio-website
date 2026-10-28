"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  AuthUser,
  DecodedJwt,
  UserRole,
  DeveloperStatus,
  SecurityAuditLog,
  VisitorEntry,
  VisitorStats,
} from "../types/auth";

export interface RecruiterLoginData {
  name?: string;
  email?: string;
  company?: string;
  purpose?: string;
  note?: string;
  linkedin?: string;
}

export interface DeveloperLoginData {
  githubUsername?: string;
  name?: string;
  email?: string;
  company?: string;
  avatarUrl?: string;
  note?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  token: string | null;
  decodedToken: DecodedJwt | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalTab: "admin" | "recruiter" | "developer";
  isJwtInspectorOpen: boolean;
  isUserProfileOpen: boolean;
  developerStatus: DeveloperStatus;
  auditLogs: SecurityAuditLog[];
  visitors: VisitorEntry[];
  visitorStats: VisitorStats;
  openAuthModal: (tab?: "admin" | "recruiter" | "developer") => void;
  closeAuthModal: () => void;
  openJwtInspector: () => void;
  closeJwtInspector: () => void;
  openUserProfile: () => void;
  closeUserProfile: () => void;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginAsRecruiter: (data?: RecruiterLoginData | string, legacyCompany?: string) => Promise<{ success: boolean }>;
  loginAsDeveloper: (data: DeveloperLoginData) => Promise<{ success: boolean }>;
  loginWithGithub: () => Promise<{ success: boolean }>;
  updateUserProfile: (updatedFields: Partial<AuthUser>) => Promise<{ success: boolean }>;
  logout: () => Promise<void>;
  updateDeveloperStatus: (statusUpdates: Partial<DeveloperStatus>) => void;
  refreshVisitors: () => Promise<void>;
  removeVisitor: (id: string) => Promise<boolean>;
}

const initialDeveloperStatus: DeveloperStatus = {
  availability: "AVAILABLE_NOW",
  statusMessage: "Deep-diving into high-throughput REST APIs, database indexing strategies, and modular microservice design.",
  activeSprint: "Sprint 14: Portfolio Security Architecture & Next.js 16 Microservices",
  updatedAt: "Live — Just now",
};

const initialAuditLogs: SecurityAuditLog[] = [
  {
    id: "log_init_01",
    timestamp: "10:00:12 UTC",
    action: "System Security Baseline Verified (TLS 1.3 / Strict CSP)",
    actor: "system_daemon",
    role: "ADMIN",
    ip: "127.0.0.1",
    status: "SUCCESS",
  },
  {
    id: "log_init_02",
    timestamp: "11:24:45 UTC",
    action: "JWT HS256 Key Rotation Cycle Synced",
    actor: "auth_service",
    role: "ADMIN",
    ip: "internal",
    status: "SUCCESS",
  },
];

const initialVisitorStats: VisitorStats = {
  total: 3,
  recruiters: 2,
  developers: 1,
  activeToday: 3,
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [decodedToken, setDecodedToken] = useState<DecodedJwt | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"admin" | "recruiter" | "developer">("recruiter");
  const [isJwtInspectorOpen, setIsJwtInspectorOpen] = useState(false);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);
  const [developerStatus, setDeveloperStatus] = useState<DeveloperStatus>(initialDeveloperStatus);
  const [auditLogs, setAuditLogs] = useState<SecurityAuditLog[]>(initialAuditLogs);
  const [visitors, setVisitors] = useState<VisitorEntry[]>([]);
  const [visitorStats, setVisitorStats] = useState<VisitorStats>(initialVisitorStats);

  const addAuditLog = useCallback(
    (action: string, status: "SUCCESS" | "WARNING" | "INFO" = "SUCCESS", actorRole: UserRole = "ADMIN") => {
      const newLog: SecurityAuditLog = {
        id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }) + " UTC",
        action,
        actor: user?.email || (actorRole === "RECRUITER" ? "recruiter_guest" : actorRole === "DEVELOPER" ? "dev_peer" : "anonymous_visitor"),
        role: actorRole,
        ip: "client_session",
        status,
      };
      setAuditLogs((prev) => [newLog, ...prev.slice(0, 19)]);
    },
    [user]
  );

  const refreshVisitors = useCallback(async () => {
    try {
      const res = await fetch("/api/visitors");
      if (res.ok) {
        const data = await res.json();
        if (data.visitors) {
          setVisitors(data.visitors);
        }
        if (data.stats) {
          setVisitorStats(data.stats);
        }
      }
    } catch (e) {
      console.warn("Failed to refresh visitors list:", e);
    }
  }, []);

  // Initialize session from server cookie / localStorage and fetch visitors
  useEffect(() => {
    async function init() {
      try {
        const res = await fetch("/api/auth/session");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setUser(data.user);
            setToken(data.token);
            setDecodedToken(data.decodedToken);
            setIsLoading(false);
            refreshVisitors();
            return;
          }
        }

        // Fallback check from localStorage
        const cachedSession = localStorage.getItem("dev_auth_session");
        if (cachedSession) {
          const parsed = JSON.parse(cachedSession);
          if (parsed.user && parsed.token) {
            setUser(parsed.user);
            setToken(parsed.token);
            setDecodedToken(parsed.decodedToken);
          }
        }
      } catch (e) {
        console.warn("Session check fallback:", e);
      } finally {
        setIsLoading(false);
        refreshVisitors();
      }
    }

    init();
  }, [refreshVisitors]);

  const openAuthModal = useCallback((tab: "admin" | "recruiter" | "developer" = "recruiter") => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const openJwtInspector = useCallback(() => {
    setIsJwtInspectorOpen(true);
  }, []);

  const closeJwtInspector = useCallback(() => {
    setIsJwtInspectorOpen(false);
  }, []);

  const openUserProfile = useCallback(() => {
    setIsUserProfileOpen(true);
  }, []);

  const closeUserProfile = useCallback(() => {
    setIsUserProfileOpen(false);
  }, []);

  const login = useCallback(
    async (username: string, password: string) => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "admin_login", username, password }),
        });

        const data = await res.json();
        if (!res.ok) {
          addAuditLog(`Failed authentication attempt for '${username}'`, "WARNING", "GUEST");
          return { success: false, error: data.error || "Authentication failed" };
        }

        setUser(data.user);
        setToken(data.token);
        setDecodedToken(data.decodedToken);
        localStorage.setItem("dev_auth_session", JSON.stringify(data));
        addAuditLog(`Admin authentication successful via passkey (HS256 session token issued)`, "SUCCESS", "ADMIN");
        setIsAuthModalOpen(false);
        refreshVisitors();
        return { success: true };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Network error during authentication";
        return { success: false, error: message };
      }
    },
    [addAuditLog, refreshVisitors]
  );

  const loginAsRecruiter = useCallback(
    async (dataInput?: RecruiterLoginData | string, legacyCompany?: string) => {
      try {
        const payload =
          typeof dataInput === "string"
            ? {
                action: "recruiter_login",
                recruiterName: dataInput,
                recruiterCompany: legacyCompany,
              }
            : {
                action: "recruiter_login",
                recruiterName: dataInput?.name,
                recruiterEmail: dataInput?.email,
                recruiterCompany: dataInput?.company,
                recruiterPurpose: dataInput?.purpose,
                recruiterNote: dataInput?.note,
                recruiterLinkedin: dataInput?.linkedin,
              };

        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (res.ok) {
          setUser(data.user);
          setToken(data.token);
          setDecodedToken(data.decodedToken);
          localStorage.setItem("dev_auth_session", JSON.stringify(data));
          addAuditLog(`Recruiter session fast-pass activated for '${data.user.name}' (${data.user.company || "Partner"})`, "SUCCESS", "RECRUITER");
          setIsAuthModalOpen(false);
          refreshVisitors();
          return { success: true };
        }
        return { success: false };
      } catch {
        return { success: false };
      }
    },
    [addAuditLog, refreshVisitors]
  );

  const loginAsDeveloper = useCallback(
    async (devData: DeveloperLoginData) => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "developer_login",
            githubUsername: devData.githubUsername,
            developerName: devData.name,
            developerEmail: devData.email,
            developerCompany: devData.company,
            avatarUrl: devData.avatarUrl,
            recruiterNote: devData.note,
          }),
        });

        const data = await res.json();
        if (res.ok) {
          setUser(data.user);
          setToken(data.token);
          setDecodedToken(data.decodedToken);
          localStorage.setItem("dev_auth_session", JSON.stringify(data));
          addAuditLog(`Developer peer check-in verified for @${devData.githubUsername || data.user.name}`, "SUCCESS", "DEVELOPER");
          setIsAuthModalOpen(false);
          refreshVisitors();
          return { success: true };
        }
        return { success: false };
      } catch {
        return { success: false };
      }
    },
    [addAuditLog, refreshVisitors]
  );

  const loginWithGithub = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "github_login" }),
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        setToken(data.token);
        setDecodedToken(data.decodedToken);
        localStorage.setItem("dev_auth_session", JSON.stringify(data));
        addAuditLog("OAuth SSO verification successful via GitHub handshake", "SUCCESS", "DEVELOPER");
        setIsAuthModalOpen(false);
        refreshVisitors();
        return { success: true };
      }
      return { success: false };
    } catch {
      return { success: false };
    }
  }, [addAuditLog, refreshVisitors]);

  const updateUserProfile = useCallback(
    async (updatedFields: Partial<AuthUser>) => {
      if (!user) return { success: false };
      try {
        const updatedUser: AuthUser = {
          ...user,
          ...updatedFields,
        };

        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "update_profile", updatedUser }),
        });

        const data = await res.json();
        if (res.ok) {
          setUser(data.user);
          setToken(data.token);
          setDecodedToken(data.decodedToken);
          localStorage.setItem("dev_auth_session", JSON.stringify(data));
          addAuditLog(`User profile updated for '${data.user.name}'`, "SUCCESS", data.user.role);
          refreshVisitors();
          return { success: true };
        }
        return { success: false };
      } catch (e) {
        console.error("Update profile error:", e);
        return { success: false };
      }
    },
    [user, addAuditLog, refreshVisitors]
  );

  const removeVisitor = useCallback(
    async (id: string) => {
      try {
        const res = await fetch(`/api/visitors?id=${encodeURIComponent(id)}`, {
          method: "DELETE",
        });
        if (res.ok) {
          const data = await res.json();
          if (data.visitors) setVisitors(data.visitors);
          if (data.stats) setVisitorStats(data.stats);
          addAuditLog(`Visitor record ${id} removed by administrator`, "INFO", "ADMIN");
          return true;
        }
        return false;
      } catch {
        return false;
      }
    },
    [addAuditLog]
  );

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.warn("Logout error:", e);
    } finally {
      addAuditLog(`Active session closed (Token invalidated)`, "INFO", user?.role || "GUEST");
      setUser(null);
      setToken(null);
      setDecodedToken(null);
      localStorage.removeItem("dev_auth_session");
      setIsJwtInspectorOpen(false);
      setIsUserProfileOpen(false);
    }
  }, [addAuditLog, user?.role]);

  const updateDeveloperStatus = useCallback(
    (statusUpdates: Partial<DeveloperStatus>) => {
      setDeveloperStatus((prev: DeveloperStatus) => {
        const updated = {
          ...prev,
          ...statusUpdates,
          updatedAt: `Updated at ${new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`,
        };
        addAuditLog(
          `Developer status updated: Availability set to '${updated.availability}'`,
          "SUCCESS",
          "ADMIN"
        );
        return updated;
      });
    },
    [addAuditLog]
  );

  const role: UserRole = user ? user.role : "GUEST";
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        token,
        decodedToken,
        isAuthenticated,
        isLoading,
        isAuthModalOpen,
        authModalTab,
        isJwtInspectorOpen,
        isUserProfileOpen,
        developerStatus,
        auditLogs,
        visitors,
        visitorStats,
        openAuthModal,
        closeAuthModal,
        openJwtInspector,
        closeJwtInspector,
        openUserProfile,
        closeUserProfile,
        login,
        loginAsRecruiter,
        loginAsDeveloper,
        loginWithGithub,
        updateUserProfile,
        logout,
        updateDeveloperStatus,
        refreshVisitors,
        removeVisitor,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
