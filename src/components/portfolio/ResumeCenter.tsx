"use client";

import React, { useState } from "react";
import { FileText, Download, Eye, CheckCircle2, Award, Sparkles, MapPin, Mail, Phone, ExternalLink, Code2, Briefcase, GraduationCap, Globe } from "lucide-react";
import { profileData } from "../../data/profile";
import { educationData } from "../../data/education";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

export default function ResumeCenter() {
  const [viewMode, setViewMode] = useState<"pdf" | "dashboard">("pdf");

  return (
    <section id="resume" className="py-24 bg-[#080B11] text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold mb-3">
            <FileText className="w-3.5 h-3.5" /> Official Resume & Inspection Center
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Curriculum <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Vitae</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Inspect complete embedded resume details, print official record, or download verified PDF copy.
          </p>
        </div>

        {/* Action Bar matching user screenshot */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-[#0D111C] p-4 rounded-2xl border border-neutral-800 shadow-xl">
          <div className="flex items-center gap-3">
            <span className="text-xs sm:text-sm font-mono text-teal-400 font-bold flex items-center gap-2">
              <FileText className="w-4 h-4 text-teal-400" /> ANISH_BEZALWAR_RESUME.pdf
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-neutral-900 text-[11px] font-bold text-neutral-400 border border-neutral-800">
              Updated 2026
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === "pdf" ? "dashboard" : "pdf")}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-bold text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-teal-400" />
              <span>{viewMode === "pdf" ? "Dark Dashboard View" : "PDF Paper View"}</span>
            </button>

            <a
              href="/ANISH_BEZALWAR_RESUME.pdf"
              download="ANISH_BEZALWAR_RESUME.pdf"
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 text-xs font-bold text-white shadow-lg hover:opacity-95 transition-all hover:shadow-teal-500/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Request / Download PDF
            </a>
          </div>
        </div>

        {/* View Mode 1: PDF Document Paper View (Matches exact uploaded resume screenshot) */}
        {viewMode === "pdf" && (
          <div className="bg-white text-slate-900 shadow-2xl p-6 sm:p-12 rounded-2xl max-w-4xl mx-auto border border-neutral-200 font-sans leading-relaxed text-xs sm:text-sm">
            {/* Header */}
            <div className="text-center pb-4 border-b-2 border-slate-800">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-900 tracking-wide uppercase mb-1">
                ANISH BEZALWAR
              </h1>
              <p className="text-xs sm:text-sm font-bold text-slate-800">
                MERN Stack Developer | React.js · Node.js · Express.js · MongoDB
              </p>
              <p className="text-[11px] text-slate-600 mt-1">
                Nagpur, Maharashtra, India | +91 7666592371 | anishbezalwar17@gmail.com
              </p>
              <p className="text-[11px] text-blue-700 font-semibold mt-0.5">
                <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  linkedin.com/in/AnishBezalwar
                </a>{" "}
                |{" "}
                <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  github.com/Anishbezalwar
                </a>
              </p>
            </div>

            {/* PROFESSIONAL SUMMARY */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-blue-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-slate-700 leading-relaxed text-xs">
                MERN Stack Developer with hands-on experience building and deploying full-stack web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Skilled in designing secure RESTful APIs, JWT authentication, and responsive, production-ready interfaces with Tailwind CSS. Strong foundation in DSA, OOP, Operating Systems, Computer Networks, and Software Engineering, with internship exposure across full-stack, mobile, and ethical hacking domains.
              </p>
            </div>

            {/* TECHNICAL SKILLS */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-blue-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                TECHNICAL SKILLS
              </h2>
              <div className="space-y-1 text-xs text-slate-800">
                <p><strong>Languages:</strong> Java, C, JavaScript</p>
                <p><strong>Frontend:</strong> React, Next.js, HTML, CSS, Tailwind CSS</p>
                <p><strong>Backend:</strong> Node.js, Express.js, RESTful APIs, JWT Authentication</p>
                <p><strong>Database:</strong> MongoDB, Mongoose Pipeline, PostgreSQL, MongoDB Compass</p>
                <p><strong>Tools & Platforms:</strong> Git, GitHub, Postman</p>
                <p><strong>Core CS Concepts:</strong> DSA (C), OOPS (Java), Operating Systems, Computer Networks, Software Engineering</p>
              </div>
            </div>

            {/* PROJECTS */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-blue-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                PROJECTS
              </h2>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>Online Food Ordering Platform — MERN Stack</span>
                  </div>
                  <p className="italic text-slate-600 text-[11px] mb-1">Personal Project — Swiggy/Zomato-inspired full-stack ordering platform</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    <li>Architected and built a full-stack food ordering platform end-to-end using React.js, Node.js, Express.js, and MongoDB, covering restaurant discovery, cart management, and order placement.</li>
                    <li>Implemented secure user authentication and protected routes using JWT, reducing unauthorized access risk across all order and account endpoints.</li>
                    <li>Designed and deployed RESTful APIs with Express.js and optimized MongoDB queries using indexing and lean queries to improve data throughput.</li>
                    <li>Built a fully responsive UI with React.js and Tailwind CSS, tested across mobile, tablet, and desktop breakpoints for a consistent cross-device experience.</li>
                    <li>Structured the codebase using the MVC (Model-View-Controller) architecture pattern, improving maintainability and simplifying onboarding for new modules.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>MusicNext — Music Learning Platform</span>
                  </div>
                  <p className="italic text-slate-600 text-[11px] mb-1">Frontend Development — Educational platform with interactive learning tools</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    <li>Developed a feature-rich educational platform with course management and student testimonial modules using React.js.</li>
                    <li>Built custom frontend animations and interactive components to increase session engagement and improve navigation flow.</li>
                    <li>Implemented a dark-theme responsive interface, improving visual clarity and accessibility across devices and screen sizes.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* INTERNSHIPS */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-blue-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                INTERNSHIPS
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-800">
                <p>• Java Full Stack Development</p>
                <p>• Android App Development</p>
                <p>• MERN Stack Development</p>
                <p>• Ethical Hacking</p>
              </div>
            </div>

            {/* EDUCATION */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-blue-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                EDUCATION
              </h2>
              <div className="text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Bachelor of Technology (B.Tech), Computer Science & Engineering</span>
                  <span>Expected 2028</span>
                </div>
                <p className="text-slate-700 italic">St. Vincent Pallotti College of Engineering & Technology, Nagpur</p>
                <ul className="list-disc list-inside space-y-0.5 text-slate-700 mt-1">
                  <li><strong>CGPA:</strong> 8.00 / 10.00 (Current) — <strong>4th Semester SGPA:</strong> 9.2</li>
                  <li><strong>Key Coursework:</strong> Data Structures & Algorithms, OOP, Operating Systems, DBMS, Computer Networks, Software Engineering, Web Technologies</li>
                </ul>
              </div>
            </div>

            {/* CERTIFICATIONS */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-blue-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-800">
                <p>• Ethical Hacking</p>
                <p>• Introduction to Generative AI</p>
              </div>
            </div>

            {/* LANGUAGES */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-blue-900 uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                LANGUAGES
              </h2>
              <p className="text-xs text-slate-800">
                English (Fluent) | Hindi (Proficient) | Marathi (Proficient)
              </p>
            </div>
          </div>
        )}

        {/* View Mode 2: Interactive Dark Dashboard View (Includes 100% of all resume sections) */}
        {viewMode === "dashboard" && (
          <div className="rounded-3xl bg-[#0D111C] border border-neutral-800/80 shadow-2xl p-6 sm:p-10 space-y-8">
            {/* Header Block */}
            <div className="border-b border-neutral-800 pb-8 flex flex-col md:flex-row justify-between gap-6">
              <div>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white">{profileData.fullName}</h3>
                <p className="text-base font-bold text-teal-400 mt-1">{profileData.title}</p>
                <p className="text-xs text-neutral-400 mt-2 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-neutral-500" /> {profileData.location}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-neutral-500" /> {profileData.email}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-neutral-500" /> {profileData.phone}</span>
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300 hover:text-white"
                >
                  <GithubIcon className="w-4 h-4 text-purple-400" /> {profileData.github}
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300 hover:text-white"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-400" /> {profileData.linkedin}
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-2">Professional Summary</h4>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {profileData.bio}
              </p>
            </div>

            {/* Technical Skills Overview */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-3">Core Technical Skills</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Languages</span>
                  <span className="text-white font-semibold">Java, C, JavaScript</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Frontend</span>
                  <span className="text-white font-semibold">React.js, Next.js 16, HTML, CSS, Tailwind CSS</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Backend</span>
                  <span className="text-white font-semibold">Node.js, Express.js, RESTful APIs, JWT Auth</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Database</span>
                  <span className="text-white font-semibold">MongoDB, Mongoose Pipeline, PostgreSQL, MongoDB Compass</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Tools & Platforms</span>
                  <span className="text-white font-semibold">Git, GitHub, Postman</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Core CS Concepts</span>
                  <span className="text-white font-semibold">DSA (C), OOPS (Java), Operating Systems, DBMS, Computer Networks</span>
                </div>
              </div>
            </div>

            {/* Projects Section in Dashboard View */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-3">Key Projects</h4>
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-2">
                  <h5 className="font-bold text-white text-base">Online Food Ordering Platform — MERN Stack</h5>
                  <p className="text-xs text-teal-400 font-semibold">Personal Project — Swiggy/Zomato-inspired full-stack ordering platform</p>
                  <ul className="space-y-1 text-xs text-neutral-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>Architected and built a full-stack food ordering platform end-to-end using React.js, Node.js, Express.js, and MongoDB.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>Implemented secure user authentication and protected routes using JWT tokens.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>Optimized MongoDB queries using indexing and lean queries to improve data throughput.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-2">
                  <h5 className="font-bold text-white text-base">MusicNext — Music Learning Platform</h5>
                  <p className="text-xs text-cyan-400 font-semibold">Frontend Development — Educational platform with interactive learning tools</p>
                  <ul className="space-y-1 text-xs text-neutral-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Developed a feature-rich educational platform with course management and student testimonial modules using React.js.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Implemented a dark-theme responsive interface, improving visual clarity across all devices.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Internships in Dashboard View */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-3">Domain Internships</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center font-bold text-white">
                  Java Full Stack Development
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center font-bold text-white">
                  Android App Development
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center font-bold text-white">
                  MERN Stack Development
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center font-bold text-white">
                  Ethical Hacking
                </div>
              </div>
            </div>

            {/* Education & Academic Standings */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-3">Education</h4>
              <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-2">
                <div className="flex flex-wrap justify-between items-center text-xs">
                  <h5 className="font-bold text-white text-sm">{educationData.degree} — {educationData.branch}</h5>
                  <span className="text-teal-400 font-semibold">{educationData.timeline}</span>
                </div>
                <p className="text-xs text-neutral-400">{educationData.institution}</p>
                <div className="flex flex-wrap gap-4 text-xs pt-1 font-semibold text-neutral-300">
                  <span>Current CGPA: <strong className="text-white">{educationData.cgpa}</strong></span>
                  <span>•</span>
                  <span>4th Sem SGPA: <strong className="text-teal-400">{educationData.recentSgpa}</strong></span>
                </div>
              </div>
            </div>

            {/* Certifications & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-2">Certifications</h4>
                <p className="text-xs text-white font-semibold">• Ethical Hacking (EduSkills)</p>
                <p className="text-xs text-white font-semibold mt-1">• Introduction to Generative AI</p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-2">Languages</h4>
                <p className="text-xs text-white font-semibold">English (Fluent) | Hindi (Proficient) | Marathi (Proficient)</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
