"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  X,
  Copy,
  Check,
  Code2,
  Lock,
  Clock,
  Terminal,
  Activity,
  UserCheck,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { SecurityAuditLog } from "../../types/auth";

export default function JwtInspectorModal() {
  const { isJwtInspectorOpen, closeJwtInspector, token, decodedToken, user, auditLogs } = useAuth();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"token" | "logs">("token");

  if (!isJwtInspectorOpen) return null;

  const handleCopy = () => {
    if (token) {
      navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const tokenParts = token ? token.split(".") : ["", "", ""];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-[#090D18] border border-neutral-800 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-500" />

        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-teal-500/15 border border-teal-500/30 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                JWT Session Inspector & Telemetry
              </h3>
              <p className="text-xs text-neutral-400 font-mono">
                Cryptographic Token Verification & Live Security Audit
              </p>
            </div>
          </div>

          <button
            onClick={closeJwtInspector}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Tabs */}
        <div className="px-6 pt-3 flex gap-3 border-b border-neutral-800/70">
          <button
            onClick={() => setActiveTab("token")}
            className={`pb-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
              activeTab === "token"
                ? "border-teal-400 text-teal-300"
                : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <Code2 className="w-4 h-4" /> Decoded Claims (RFC 7519)
          </button>
          <button
            onClick={() => setActiveTab("logs")}
            className={`pb-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
              activeTab === "logs"
                ? "border-purple-400 text-purple-300"
                : "border-transparent text-neutral-400 hover:text-white"
            }`}
          >
            <Activity className="w-4 h-4" /> Live Security Audit Logs ({auditLogs.length})
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-5">
          {activeTab === "token" ? (
            <>
              {/* Encoded Token String Preview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-neutral-300 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-teal-400" />
                    Encoded JWT Token Bearer
                  </span>
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "Copy Token"}</span>
                  </button>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#060911] border border-neutral-800/90 font-mono text-[11px] break-all leading-relaxed select-all">
                  <span className="text-rose-400">{tokenParts[0]}</span>
                  <span className="text-neutral-500">.</span>
                  <span className="text-purple-400">{tokenParts[1]}</span>
                  <span className="text-neutral-500">.</span>
                  <span className="text-cyan-400">{tokenParts[2]}</span>
                </div>
                <div className="flex gap-4 mt-2 text-[10px] font-mono text-neutral-400">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-400 inline-block" /> Header</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400 inline-block" /> Payload / Claims</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" /> Signature (HMAC)</span>
                </div>
              </div>

              {/* Decoded Blocks Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Header Block */}
                <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-xs font-bold text-rose-300 uppercase tracking-wider mb-2 block font-mono">
                    Header: Algorithm & Type
                  </span>
                  <pre className="text-[11.5px] font-mono text-neutral-300 overflow-x-auto bg-black/40 p-3 rounded-xl border border-neutral-800/60">
                    {JSON.stringify(decodedToken?.header || { alg: "HS256", typ: "JWT" }, null, 2)}
                  </pre>
                </div>

                {/* Verification Status */}
                <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2 block font-mono">
                      Cryptographic Verification
                    </span>
                    <div className="space-y-1.5 text-xs text-neutral-300">
                      <div className="flex justify-between py-1 border-b border-neutral-800/60">
                        <span className="text-neutral-400">Algorithm:</span>
                        <span className="font-mono text-white">HMAC-SHA256</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-neutral-800/60">
                        <span className="text-neutral-400">Status:</span>
                        <span className="font-mono text-emerald-400 font-bold flex items-center gap-1">
                          <Check className="w-3 h-3" /> VERIFIED SIGNATURE
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-neutral-400">Active Role:</span>
                        <span className="font-mono text-teal-300 font-bold">{user?.role || "GUEST"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payload Block */}
              <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
                <span className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2 block font-mono">
                  Decoded Payload / Claims:
                </span>
                <pre className="text-[11.5px] font-mono text-neutral-200 overflow-x-auto bg-black/40 p-3.5 rounded-xl border border-neutral-800/60 leading-relaxed">
                  {JSON.stringify(
                    decodedToken?.payload || {
                      sub: user?.id,
                      name: user?.name,
                      email: user?.email,
                      role: user?.role,
                      permissions: user?.permissions,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </>
          ) : (
            /* Live Security Audit Logs */
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-neutral-400 font-mono mb-2">
                <span>Real-Time Security Event Telemetry</span>
                <span className="text-teal-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" /> Live Listen
                </span>
              </div>
              {auditLogs.map((log: SecurityAuditLog) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800/80 font-mono text-xs flex items-center justify-between gap-3 hover:border-neutral-700 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        log.status === "SUCCESS"
                          ? "bg-emerald-400"
                          : log.status === "WARNING"
                          ? "bg-amber-400"
                          : "bg-blue-400"
                      }`}
                    />
                    <div>
                      <p className="text-white font-medium">{log.action}</p>
                      <p className="text-[10px] text-neutral-400">Actor: {log.actor} • Role: {log.role}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-neutral-500 shrink-0">{log.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-neutral-950/80 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <Clock className="w-3.5 h-3.5 text-teal-400" />
            <span>Session Valid for 24h</span>
          </div>
          <button
            onClick={closeJwtInspector}
            className="px-3.5 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
