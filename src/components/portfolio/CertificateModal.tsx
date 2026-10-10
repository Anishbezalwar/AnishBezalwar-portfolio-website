"use client";

import React, { useEffect } from "react";
import { X, ExternalLink, Download, ShieldCheck, Award } from "lucide-react";
import { CertificateItem } from "../../data/certificates";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CertificateModal({ certificate, open, onOpenChange }: CertificateModalProps) {
  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    if (open) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open || !certificate) return null;

  const handleDownloadCertificate = () => {
    const targetUrl = certificate.pdfUrl || `/api/certificate/${certificate.id}`;
    window.open(targetUrl, "_blank");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="relative w-full max-w-lg bg-[#0B0F19] border border-teal-500/40 rounded-2xl shadow-[0_0_50px_rgba(20,184,166,0.2)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Header */}
        <div className="px-4 py-2.5 bg-neutral-950/90 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span className="text-xs font-bold text-white tracking-wide">Verified Credential Inspection</span>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Compact Content Body: Side-by-Side Image + Main Metadata */}
        <div className="p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            {/* Certificate Image Thumbnail */}
            <div className="relative shrink-0 w-full sm:w-40 h-28 bg-neutral-950 rounded-xl border border-neutral-800 overflow-hidden group shadow-md">
              <img
                src={certificate.imagePreview}
                alt={certificate.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-black/80 border border-teal-500/40 text-teal-300 text-[10px] font-bold backdrop-blur-sm flex items-center gap-1">
                <Award className="w-3 h-3 text-teal-400" /> Verified
              </div>
            </div>

            {/* Key Information */}
            <div className="flex-1 min-w-0 space-y-1.5 text-center sm:text-left">
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug line-clamp-2">
                {certificate.title}
              </h3>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-xs">
                <span className="font-semibold text-teal-400">{certificate.issuer}</span>
                <span className="text-neutral-600">•</span>
                <span className="text-neutral-400 text-[11px]">{certificate.issueDate}</span>
              </div>

              <div className="pt-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 block mb-0.5">Credential ID</span>
                <p className="font-mono text-xs text-teal-300 font-medium truncate select-all bg-neutral-900/90 px-2 py-1 rounded border border-neutral-800 inline-block max-w-full">
                  {certificate.credentialId}
                </p>
              </div>
            </div>
          </div>

          {/* Description Box */}
          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3 sm:line-clamp-none">
              {certificate.description}
            </p>
          </div>

          {/* Validated Competencies Tags */}
          <div>
            <span className="text-[10px] font-bold text-neutral-400 block mb-1.5 uppercase tracking-wider">
              Validated Competencies
            </span>
            <div className="flex flex-wrap gap-1.5">
              {certificate.skillsGained.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-teal-500/10 border border-teal-500/30 text-[10px] font-semibold text-teal-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Footer Actions */}
        <div className="px-4 py-3 bg-neutral-950/90 border-t border-neutral-800 flex items-center justify-between gap-3">
          <a
            href={certificate.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-bold text-neutral-300 hover:text-white hover:border-teal-500/40 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Verify
          </a>

          <button
            onClick={handleDownloadCertificate}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-teal-400 to-cyan-400 text-xs font-extrabold text-black hover:from-teal-300 hover:to-cyan-300 shadow-md shadow-teal-500/20 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

