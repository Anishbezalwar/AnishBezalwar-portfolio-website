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
            <div className="text-center pb-3 border-b-2 border-slate-900">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a8a] tracking-wide uppercase mb-1">
                ANISH BEZALWAR
              </h1>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                Full-Stack Engineer | MERN Stack & Next.js Developer
              </p>
              <p className="text-[11px] text-slate-600 mt-1">
                Nagpur, Maharashtra, India | +91 7666592371 | anishbezalwar17@gmail.com
              </p>
              <p className="text-[11px] text-blue-700 font-semibold mt-0.5">
                <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  linkedin.com/in/anishbezalwar
                </a>{" "}
                |{" "}
                <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  github.com/Anishbezalwar
                </a>{" "}
                |{" "}
                <a href={profileData.portfolio} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  anish-bezalwar-portfolio-website.vercel.app
                </a>
              </p>
            </div>

            {/* PROFESSIONAL SUMMARY */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-slate-800 leading-relaxed text-xs text-justify">
                B.Tech Computer Science & Engineering student (expected 2028) building full-stack web applications with React.js, Next.js, Node.js, Express.js, and MongoDB. Implemented JWT-secured REST APIs, MongoDB indexing, and responsive Tailwind CSS interfaces across two projects. Solid foundation in DSA, OOP, DBMS, and Operating Systems, with internship training in full-stack development and ethical hacking. Seeking a Full-Stack Engineer role in the MERN and Next.js ecosystem.
              </p>
            </div>

            {/* TECHNICAL SKILLS */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                TECHNICAL SKILLS
              </h2>
              <div className="space-y-1 text-xs text-slate-800">
                <p><strong>Languages:</strong> JavaScript (ES6+), TypeScript, Java, C</p>
                <p><strong>Frontend:</strong> React.js, Next.js, HTML5, CSS3, Tailwind CSS, Framer Motion</p>
                <p><strong>Backend:</strong> Node.js, Express.js, RESTful APIs, JWT Authentication, MVC Architecture</p>
                <p><strong>Databases:</strong> MongoDB, Mongoose (schema modeling, aggregation), PostgreSQL</p>
                <p><strong>Tools:</strong> Git, GitHub, Postman, Vercel, VS Code</p>
                <p><strong>CS Fundamentals:</strong> Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks</p>
              </div>
            </div>

            {/* PROJECTS */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                PROJECTS
              </h2>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>Online Food Ordering Platform | React.js, Node.js, Express.js, MongoDB, Tailwind CSS, JWT</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-800 mt-1">
                    <li>Built a full-stack food ordering application covering restaurant discovery, cart management, and order placement with a React.js frontend and Node.js/Express.js backend.</li>
                    <li>Implemented JWT authentication and protected routes to secure order and account endpoints.</li>
                    <li>Designed RESTful APIs using the MVC pattern and optimized MongoDB queries with indexing and lean queries.</li>
                    <li>Developed a responsive Tailwind CSS interface tested across mobile, tablet, and desktop breakpoints.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>
                      MusicNext – Music Learning Platform | Next.js, TypeScript, Tailwind CSS, Framer Motion |{" "}
                      <a href="https://github.com/Anishbezalwar/musicnext" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline font-bold">
                        GitHub
                      </a>
                    </span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-800 mt-1">
                    <li>Built an educational music platform in Next.js and TypeScript with course management and student testimonial modules.</li>
                    <li>Implemented animated, interactive UI components with Framer Motion to improve navigation flow.</li>
                    <li>Designed a dark-theme, responsive layout with Tailwind CSS for mobile, tablet, and desktop screens.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* INTERNSHIPS & TRAINING */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                INTERNSHIPS & TRAINING
              </h2>
              <div className="space-y-2 text-xs text-slate-800">
                <div>
                  <p className="font-bold text-slate-900">Python Full Stack Developer Intern | EduSkills Academy (Remote) | Oct 2025 (8 weeks)</p>
                  <p className="list-item list-inside ml-2">Built REST API endpoints with structured error responses and ORM-based database integration, connected to a responsive client interface.</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Ethical Hacking Intern | EduSkills Academy (Remote) | 2026 (8 weeks)</p>
                  <p className="list-item list-inside ml-2">Practiced vulnerability assessment and penetration testing with Kali Linux, covering OWASP issues such as SQL Injection and XSS.</p>
                </div>
                <p className="italic text-slate-700 pt-0.5">
                  Also completed Java Full Stack Development and Android App Development internship training (EduSkills, 2025).
                </p>
              </div>
            </div>

            {/* EDUCATION */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                EDUCATION
              </h2>
              <div className="text-xs text-slate-800">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Bachelor of Technology (B.Tech), Computer Science & Engineering | 2024 – 2028 (Expected)</span>
                </div>
                <p className="text-slate-700">St. Vincent Pallotti College of Engineering & Technology, Nagpur, Maharashtra</p>
                <p className="mt-0.5"><strong>CGPA:</strong> 8.00 / 10.00 (current) | <strong>Semester 4 SGPA:</strong> 9.2</p>
                <p className="mt-0.5"><strong>Coursework:</strong> Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Software Engineering, Web Technologies</p>
              </div>
            </div>

            {/* CERTIFICATIONS */}
            <div className="mt-4">
              <h2 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest border-b border-slate-300 pb-1 mb-2">
                CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-800">
                <p>• Object-Oriented Programming (Java) – CodeTantra, May 2026</p>
                <p>• Database Management Systems – CodeTantra, May 2026</p>
                <p>• Python Full Stack Completion Certificate – EduSkills Academy, Oct 2025</p>
                <p>• Introduction to Generative AI – EduSkills, 2025</p>
              </div>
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
                  <span className="text-white font-semibold">JavaScript (ES6+), TypeScript, Java, C</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Frontend</span>
                  <span className="text-white font-semibold">React.js, Next.js, HTML5, CSS3, Tailwind CSS, Framer Motion</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Backend</span>
                  <span className="text-white font-semibold">Node.js, Express.js, RESTful APIs, JWT Authentication, MVC</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Databases</span>
                  <span className="text-white font-semibold">MongoDB, Mongoose (schema modeling, aggregation), PostgreSQL</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">Tools</span>
                  <span className="text-white font-semibold">Git, GitHub, Postman, Vercel, VS Code</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <span className="text-neutral-500 font-bold block mb-1">CS Fundamentals</span>
                  <span className="text-white font-semibold">DSA, OOP, DBMS, Operating Systems, Computer Networks</span>
                </div>
              </div>
            </div>

            {/* Projects Section in Dashboard View */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-3">Key Projects</h4>
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-2">
                  <h5 className="font-bold text-white text-base">Online Food Ordering Platform | React.js, Node.js, Express.js, MongoDB, Tailwind CSS, JWT</h5>
                  <p className="text-xs text-teal-400 font-semibold">Full-Stack Application — Restaurant discovery, cart management & order placement</p>
                  <ul className="space-y-1 text-xs text-neutral-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>Built a full-stack food ordering application covering restaurant discovery, cart management, and order placement with React.js and Node.js/Express.js backend.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>Implemented JWT authentication and protected routes to secure order and account endpoints.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>Designed RESTful APIs using the MVC pattern and optimized MongoDB queries with indexing and lean queries.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>Developed a responsive Tailwind CSS interface tested across mobile, tablet, and desktop breakpoints.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-2">
                  <h5 className="font-bold text-white text-base">MusicNext – Music Learning Platform | Next.js, TypeScript, Tailwind CSS, Framer Motion</h5>
                  <p className="text-xs text-cyan-400 font-semibold">Educational Platform with course management and student testimonial modules</p>
                  <ul className="space-y-1 text-xs text-neutral-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Built an educational music platform in Next.js and TypeScript with course management and student testimonial modules.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Implemented animated, interactive UI components with Framer Motion to improve navigation flow.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Designed a dark-theme, responsive layout with Tailwind CSS for mobile, tablet, and desktop screens.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Internships in Dashboard View */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-3">Internships & Training</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-1">
                  <p className="font-bold text-white">Python Full Stack Developer Intern (Oct 2025)</p>
                  <p className="text-neutral-400">EduSkills Academy (Remote, 8 weeks) — Built REST API endpoints with structured error responses and ORM integration.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-1">
                  <p className="font-bold text-white">Ethical Hacking Intern (2026)</p>
                  <p className="text-neutral-400">EduSkills Academy (Remote, 8 weeks) — Practiced vulnerability assessment and penetration testing with Kali Linux (OWASP/SQLi/XSS).</p>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 col-span-1 sm:col-span-2">
                  <p className="text-neutral-300 font-medium">Also completed Java Full Stack Development and Android App Development internship training (EduSkills, 2025).</p>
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
                  <span>Semester 4 SGPA: <strong className="text-teal-400">{educationData.recentSgpa}</strong></span>
                </div>
              </div>
            </div>

            {/* Verified Certifications */}
            <div>
              <h4 className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-3">Verified Certifications</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 font-semibold text-white">
                  • Object-Oriented Programming (Java) – CodeTantra (May 2026)
                </div>
                <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 font-semibold text-white">
                  • Database Management Systems – CodeTantra (May 2026)
                </div>
                <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 font-semibold text-white">
                  • Python Full Stack Completion Certificate – EduSkills (Oct 2025)
                </div>
                <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 font-semibold text-white">
                  • Introduction to Generative AI – EduSkills (2025)
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
