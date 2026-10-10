"use client";

import React, { useState } from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, ArrowRight } from "lucide-react";
import { experienceData, ExperienceItem } from "../../data/experience";
import { certificatesData } from "../../data/certificates";
import CertificateModal from "./CertificateModal";

export default function ExperienceSection() {
  const [selectedCert, setSelectedCert] = useState<any>(null);
  const [certModalOpen, setCertModalOpen] = useState(false);

  const handleViewCertForExperience = (certId?: string) => {
    if (!certId) return;
    const cert = certificatesData.find((c) => c.id === certId);
    if (cert) {
      setSelectedCert(cert);
      setCertModalOpen(true);
    }
  };

  return (
    <section id="experience" className="py-24 bg-black text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
            <Briefcase className="w-3.5 h-3.5" /> Professional & Internship Journey
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Internships & <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Hands-on technical roles and internship exposure across full-stack engineering, Android app development, and Ethical Hacking.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto pl-4 sm:pl-8 border-l-2 border-neutral-800 space-y-12">
          {experienceData.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Bullet Point */}
              <div className="absolute -left-[25px] sm:-left-[41px] top-1.5 h-5 w-5 rounded-full bg-neutral-950 border-2 border-teal-400 group-hover:bg-teal-400 group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(20,184,166,0.5)]" />

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0D111C] border border-neutral-800/80 hover:border-teal-500/40 transition-all duration-300 shadow-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold">
                    {exp.type} • {exp.duration}
                  </span>
                  <span className="text-xs font-semibold text-neutral-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" /> {exp.period}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-teal-300 transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-300 mt-1 flex items-center gap-2">
                    <span>{exp.organization}</span>
                    <span className="text-neutral-600">•</span>
                    <span className="text-xs text-neutral-400 font-normal flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-neutral-500" /> {exp.location}
                    </span>
                  </p>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Responsibilities */}
                <div className="space-y-1.5 pt-2">
                  <p className="text-xs font-bold text-neutral-300">Key Contributions:</p>
                  <ul className="space-y-1">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2 text-xs text-neutral-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills & Certificate Button Footer */}
                <div className="pt-4 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-2.5 py-0.5 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] font-medium text-neutral-300">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {exp.certificateId && (
                    <button
                      onClick={() => handleViewCertForExperience(exp.certificateId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold hover:bg-teal-500/20 transition-colors cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5" /> View Certificate
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        open={certModalOpen}
        onOpenChange={setCertModalOpen}
      />
    </section>
  );
}
