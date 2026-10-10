"use client";

import React from "react";
import { GraduationCap, BookOpen, Award, CheckCircle2, Star } from "lucide-react";
import { educationData } from "../../data/education";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 bg-[#080B11] text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold mb-3">
            <GraduationCap className="w-3.5 h-3.5" /> Academic Qualifications & Standings
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Education & <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Academics</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Undergraduate Computer Science & Engineering degree coursework, SGPA standings, and academic credentials.
          </p>
        </div>

        {/* Education Highlight Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0D111C] border border-neutral-800 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-800 pb-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 text-xs font-bold border border-teal-500/30">
                {educationData.timeline}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                {educationData.degree} in {educationData.branch}
              </h3>
              <p className="text-sm font-semibold text-neutral-300 mt-1">
                {educationData.institution}
              </p>
            </div>

            <div className="text-left md:text-right bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
              <p className="text-xs text-neutral-400 font-semibold">Semester 4 SGPA</p>
              <p className="text-3xl font-black text-teal-400">{educationData.recentSgpa}</p>
              <p className="text-[11px] text-neutral-400 mt-0.5">Current Cumulative CGPA: <strong className="text-white">{educationData.cgpa}</strong></p>
            </div>
          </div>

          {/* Key Coursework Tags */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-teal-400" /> Essential Coursework & Computer Science Core
            </h4>
            <div className="flex flex-wrap gap-2">
              {educationData.keyCoursework.map((course, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-medium text-neutral-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Academic Highlights */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-purple-400" /> Academic Distinction & Certificates
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {educationData.academicAchievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 flex items-start gap-2.5 text-xs text-neutral-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
