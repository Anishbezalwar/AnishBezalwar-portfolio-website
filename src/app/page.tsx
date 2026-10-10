"use client";

import React, { useState } from "react";
import Navbar from "../components/portfolio/Navbar";
import CommandPalette from "../components/portfolio/CommandPalette";
import HeroSection from "../components/portfolio/HeroSection";
import AboutSection from "../components/portfolio/AboutSection";
import DeveloperDashboard from "../components/portfolio/DeveloperDashboard";
import SkillsSection from "../components/portfolio/SkillsSection";
import ExperienceSection from "../components/portfolio/ExperienceSection";
import ProjectsSection from "../components/portfolio/ProjectsSection";
import CertificateGallery from "../components/portfolio/CertificateGallery";
import ResumeCenter from "../components/portfolio/ResumeCenter";
import GitHubSection from "../components/portfolio/GitHubSection";
import EducationSection from "../components/portfolio/EducationSection";
import AchievementsSection from "../components/portfolio/AchievementsSection";
import ContactSection from "../components/portfolio/ContactSection";
import FooterSection from "../components/portfolio/FooterSection";
import FloatingDock from "../components/portfolio/FloatingDock";

export default function Home() {

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white antialiased selection:bg-teal-500 selection:text-black">
      {/* Sticky Shrinking Glass Navigation Bar */}
      <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* Quick Navigation Command Palette (Ctrl + K) */}
      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
      />

      {/* 100vh Hero Section */}
      <HeroSection />

      {/* Storytelling About Section */}
      <AboutSection />

      {/* Developer Dashboard Admin Panel */}
      <DeveloperDashboard />

      {/* Skill Intelligence & Tech Stack */}
      <SkillsSection />

      {/* Internships & Work Experience */}
      <ExperienceSection />

      {/* Featured Engineering Projects */}
      <ProjectsSection />

      {/* Verified Certificates Gallery */}
      <CertificateGallery />

      {/* Interactive Resume Center */}
      <ResumeCenter />

      {/* Live GitHub Analytics */}
      <GitHubSection />

      {/* Academic Qualifications & Education */}
      <EducationSection />

      {/* Milestones & Achievement Metrics */}
      <AchievementsSection />

      {/* Direct Contact & Inquiry Form */}
      <ContactSection />

      {/* Footer */}
      <FooterSection />

      {/* Floating Magic UI Dock with Email, GitHub & LinkedIn */}
      <FloatingDock />
    </main>
  );
}

