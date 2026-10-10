"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";
import { Badge } from "./badge";
import { Award, FileCheck, GraduationCap, ExternalLink, ShieldCheck, CheckCircle2 } from "lucide-react";

interface CredentialsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CredentialsModal({
  open,
  onOpenChange,
}: CredentialsModalProps) {
  const offerLetters = [
    {
      company: "CodVeda Technologies",
      role: "Full-Stack Development Intern",
      date: "09-12-2025",
      id: "CV/A1/51119",
      domain: "Full-Stack Web Development",
      summary: "Developing front-end and back-end components, API integrations, database optimization.",
      badge: "Offer Letter",
      color: "teal",
    },
    {
      company: "EduSkills / AICTE Virtual Internship",
      role: "Java Full Stack Developer Intern",
      date: "Jan 2026 - Mar 2026",
      id: "C15Y2026M061356183",
      aicteId: "STU688ba136395331753981238",
      domain: "Java, Spring Boot, Hibernate, MySQL",
      summary: "10-Week AICTE recognized program covering REST APIs, enterprise Java, and persistence layer.",
      badge: "AICTE Verified",
      color: "purple",
    },
    {
      company: "EduSkills / AICTE Virtual Internship",
      role: "Ethical Hacking Intern",
      date: "25-Jul-2026",
      id: "GLTY2026M074294",
      domain: "Security, Penetration Testing & Kali Linux",
      summary: "8-Week program on security fundamentals, web vulnerability assessment, and penetration testing.",
      badge: "AICTE Verified",
      color: "blue",
    },
    {
      company: "CodSoft",
      role: "Web Development Intern",
      date: "10 Dec 2025 - 10 Jan 2026",
      id: "BY25RY248067",
      domain: "Web Development & Frontend Architectures",
      summary: "Virtual internship focusing on responsive Web design, interactive components, and clean UI.",
      badge: "Offer Letter",
      color: "teal",
    },
    {
      company: "Cognifyz Technologies",
      role: "Full Stack Development Intern",
      date: "10-12-2025",
      id: "CTI/A1/C267889",
      domain: "Full Stack Architecture",
      summary: "Selected for comprehensive full-stack tasks, API development, and data handling.",
      badge: "Offer Letter",
      color: "teal",
    },
  ];

  const certificates = [
    {
      title: "Java Full Stack Internship Credential",
      issuer: "EduSkills Academy & AICTE",
      issuedDate: "Mar 29, 2026",
      credentialId: "2026-D230CCD4D7",
      topics: ["Core & Advanced Java", "Spring Boot", "Hibernate", "MySQL", "Git & Version Control"],
    },
    {
      title: "Python Fullstack Developer Virtual Internship",
      issuer: "EduSkills & AICTE / St. Vincent Pallotti College",
      issuedDate: "Oct 8, 2025 (July - Sept 2025)",
      credentialId: "be2d36b43aab4a5cb1640abe004fbef4",
      topics: ["Python Web Development", "Database Architecture", "Fullstack Engineering"],
    },
    {
      title: "Object Oriented Programming - 24CE403T",
      issuer: "CodeTantra / St. Vincent Pallotti College",
      issuedDate: "May 8, 2026",
      credentialId: "CT1678-vgtJbHP-ctk",
      topics: ["Java OOP Concepts", "Design Patterns", "Polymorphism & Abstraction"],
    },
    {
      title: "Ethical Hacking & Vulnerability Assessment",
      issuer: "EduSkills / AICTE",
      issuedDate: "2026",
      credentialId: "GLTY2026M074294",
      topics: ["Network Security", "Kali Linux", "Web App Penetration Testing"],
    },
    {
      title: "Introduction to Generative AI",
      issuer: "Industry Credential",
      issuedDate: "2026",
      credentialId: "GENAI-CERT-2026",
      topics: ["LLM Fundamentals", "Prompt Engineering", "AI Integration"],
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl bg-[#0B0F19]/95 border border-teal-500/20 backdrop-blur-xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="glow">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" />
              Verified Credentials & Achievements
            </Badge>
          </div>
          <DialogTitle className="text-2xl font-black text-white mt-1">
            Anish Kishor Bezalwar — Professional Portfolio Credentials
          </DialogTitle>
          <DialogDescription className="text-neutral-400 text-sm">
            Official internship offer letters, certifications, and academic performance credentials.
          </DialogDescription>
        </DialogHeader>

        {/* Academic Highlight Banner */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-teal-500/10 via-purple-500/10 to-blue-500/10 border border-teal-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-teal-500/20 text-teal-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                B.Tech in Computer Science & Engineering
              </h4>
              <p className="text-xs text-neutral-400">
                St. Vincent Pallotti College of Engineering & Technology, Nagpur (Expected 2028)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-teal-500/30 text-center">
              <p className="text-[10px] text-neutral-400 uppercase font-semibold">4th Sem SGPA</p>
              <p className="text-base font-extrabold text-teal-400">9.2</p>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-purple-500/30 text-center">
              <p className="text-[10px] text-neutral-400 uppercase font-semibold">Overall CGPA</p>
              <p className="text-base font-extrabold text-purple-400">8.00 / 10</p>
            </div>
          </div>
        </div>

        {/* Credentials Tabs */}
        <Tabs defaultValue="offers" className="w-full mt-2">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="offers" className="gap-2">
              <FileCheck className="h-4 w-4" />
              Offer Letters ({offerLetters.length})
            </TabsTrigger>
            <TabsTrigger value="certs" className="gap-2">
              <Award className="h-4 w-4" />
              Certifications ({certificates.length})
            </TabsTrigger>
          </TabsList>

          {/* Offer Letters Content */}
          <TabsContent value="offers" className="space-y-3 mt-4">
            {offerLetters.map((offer, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-teal-500/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-white">{offer.role}</span>
                      <Badge variant="glow">{offer.badge}</Badge>
                    </div>
                    <p className="text-xs font-medium text-teal-400 mt-0.5">{offer.company}</p>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 bg-neutral-800 px-2.5 py-1 rounded-md w-fit">
                    {offer.date}
                  </span>
                </div>

                <p className="text-xs text-neutral-300 mt-2 leading-relaxed">{offer.summary}</p>

                <div className="mt-3 pt-2 border-t border-neutral-800/60 flex items-center justify-between text-xs text-neutral-400">
                  <span className="font-mono">ID: <strong className="text-neutral-200">{offer.id}</strong></span>
                  <span className="flex items-center gap-1 text-teal-400 hover:underline cursor-pointer">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verified Document
                  </span>
                </div>
              </div>
            ))}
          </TabsContent>

          {/* Certifications Content */}
          <TabsContent value="certs" className="space-y-3 mt-4">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-purple-500/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-white">{cert.title}</h4>
                    <p className="text-xs font-medium text-purple-400">{cert.issuer}</p>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 bg-neutral-800 px-2.5 py-1 rounded-md w-fit">
                    {cert.issuedDate}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {cert.topics.map((t, i) => (
                    <Badge key={i} variant="secondary" className="text-[11px]">
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="mt-3 pt-2 border-t border-neutral-800/60 flex items-center justify-between text-xs text-neutral-400">
                  <span className="font-mono text-[11px] truncate max-w-[250px]">
                    ID: {cert.credentialId}
                  </span>
                  <span className="flex items-center gap-1 text-purple-400">
                    <ShieldCheck className="h-3.5 w-3.5" /> Authenticated
                  </span>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
