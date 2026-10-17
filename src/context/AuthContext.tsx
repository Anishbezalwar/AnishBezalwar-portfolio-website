"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  AuthUser,
  DecodedJwt,
  UserRole,
  DeveloperStatus,
  SecurityAuditLog,
} from "../types/auth";

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  token: string | null;
  decodedToken: DecodedJwt | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalTab: "admin" | "recruiter";
  isJwtInspectorOpen: boolean;
  developerStatus: DeveloperStatus;
  auditLogs: SecurityAuditLog[];
  openAuthModal: (tab?: "admin" | "recruiter") => void;
  closeAuthModal: () => void;
  openJwtInspector: () => void;
  closeJwtInspector: () => void;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginAsRecruiter: (name?: string, company?: string) => Promise<{ success: boolean }>;
  loginWithGithub: () => Promise<{ success: boolean }>;
  logout: () => Promise<void>;
  updateDeveloperStatus: (statusUpdates: Partial<DeveloperStatus>) => void;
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

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [decodedToken, setDecodedToken] = useState<DecodedJwt | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"admin" | "recruiter">("admin");
  const [isJwtInspectorOpen, setIsJwtInspectorOpen] = useState(false);
  const [developerStatus, setDeveloperStatus] = useState<DeveloperStatus>(initialDeveloperStatus);
  const [auditLogs, setAuditLogs] = useState<SecurityAuditLog[]>(initialAuditLogs);

  const addAuditLog = useCallback(
    (action: string, status: "SUCCESS" | "WARNING" | "INFO" = "SUCCESS", actorRole: UserRole = "ADMIN") => {
      const newLog: SecurityAuditLog = {
        id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }) + " UTC",
        action,
        actor: user?.email || (actorRole === "RECRUITER" ? "recruiter_guest" : "anonymous_visitor"),
        role: actorRole,
        ip: "client_session",
        status,
      };
      setAuditLogs((prev) => [newLog, ...prev.slice(0, 19)]);
    },
    [user]
  );

  // Initialize session from server cookie / localStorage
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/session");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setUser(data.user);
            setToken(data.token);
            setDecodedToken(data.decodedToken);
            setIsLoading(false);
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
      }
    }

    checkSession();
  }, []);

  const openAuthModal = useCallback((tab: "admin" | "recruiter" = "admin") => {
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
        return { success: true };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Network error during authentication";
        return { success: false, error: message };
      }
    },
    [addAuditLog]
  );

  const loginAsRecruiter = useCallback(
    async (name?: string, company?: string) => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "recruiter_login", recruiterName: name, recruiterCompany: company }),
        });

        const data = await res.json();
        if (res.ok) {
          setUser(data.user);
          setToken(data.token);
          setDecodedToken(data.decodedToken);
          localStorage.setItem("dev_auth_session", JSON.stringify(data));
          addAuditLog(`Recruiter session fast-pass activated for '${data.user.name}' (${data.user.company || "Partner"})`, "SUCCESS", "RECRUITER");
          setIsAuthModalOpen(false);
          return { success: true };
        }
        return { success: false };
      } catch {
        return { success: false };
      }
    },
    [addAuditLog]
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
        addAuditLog("OAuth SSO verification successful via GitHub handshake", "SUCCESS", "RECRUITER");
        setIsAuthModalOpen(false);
        return { success: true };
      }
      return { success: false };
    } catch {
      return { success: false };
    }
  }, [addAuditLog]);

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
        developerStatus,
        auditLogs,
        openAuthModal,
        closeAuthModal,
        openJwtInspector,
        closeJwtInspector,
        login,
        loginAsRecruiter,
        loginWithGithub,
        logout,
        updateDeveloperStatus,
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
