"use client";

import React, { useState } from "react";
import cn from "../../utils/cn";
import { Spotlight } from "../ui/Spotlight";
import Hero3DCanvas from "./Hero3DCanvas";
import MagneticButton from "./MagneticButton";
import { Badge } from "./badge";
import ContactDialog from "./ContactDialog";
import CredentialsModal from "./CredentialsModal";
import { Award, Sparkles, Send } from "lucide-react";

function HeroSection() {
  const [contactOpen, setContactOpen] = useState(false);
  const [credentialsOpen, setCredentialsOpen] = useState(false);

  return (
    <div className="relative h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden px-4">
      {/* 3D Interactive Canvas Element */}
      <Hero3DCanvas />

      {/* Spotlight Effect */}
      <Spotlight className="absolute -top-40 left-0 md:left-60 md:top-20 z-10 pointer-events-none" />

      <div className="relative z-20 flex flex-col items-center max-w-4xl text-center">
        {/* Developer Badge */}
        <div className="mb-4">
          <Badge variant="glow" className="px-3.5 py-1 text-xs sm:text-sm font-semibold gap-1.5 cursor-pointer hover:scale-105 transition-transform" onClick={() => setCredentialsOpen(true)}>
            <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-spin-slow" />
            Anish Bezalwar — MERN Stack & Full-Stack Engineer
          </Badge>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white text-center mb-4 tracking-tight leading-tight">
          Master of the Art <span className="bg-gradient-to-r from-teal-400 via-purple-500 to-blue-500 bg-clip-text text-transparent">Music & Engineering</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-base md:text-xl text-center mb-8 max-w-2xl leading-relaxed">
          Dive into our comprehensive music courses and full-stack software experiences. Whether you're a beginner or looking to refine your skills, join us to unlock your true potential.
        </p>

        {/* CTAs with Magnetic Effect */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Primary CTA */}
          <MagneticButton>
            <div className="relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1.5px] group">
              <span className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#06b6d4_10%,#3b82f6_20%,#8b5cf6_30%,#ec4899_40%,transparent_50%)]"></span>
              <button
                onClick={() => {
                  const featuredSec = document.getElementById("featured-courses");
                  if (featuredSec) featuredSec.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative inline-flex items-center justify-center px-8 py-3.5 md:px-10 md:py-4 bg-black text-white text-sm md:text-base font-semibold rounded-full border border-white/10 backdrop-blur-xl z-10 transition-all duration-300 group-hover:scale-105"
              >
                Explore Courses
              </button>
            </div>
          </MagneticButton>

          {/* Credentials CTA */}
          <MagneticButton>
            <button
              onClick={() => setCredentialsOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 md:px-8 md:py-4 rounded-full bg-neutral-900/80 border border-teal-500/30 text-teal-300 hover:bg-teal-500/10 hover:border-teal-500/60 text-sm md:text-base font-semibold backdrop-blur-xl transition-all duration-300 shadow-[0_0_15px_rgba(20,184,166,0.15)]"
            >
              <Award className="w-4 h-4 text-teal-400" />
              View Verified Credentials
            </button>
          </MagneticButton>

          {/* Contact CTA */}
          <MagneticButton>
            <button
              onClick={() => setContactOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 md:px-8 md:py-4 rounded-full bg-neutral-900/80 border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-500/60 text-sm md:text-base font-semibold backdrop-blur-xl transition-all duration-300"
            >
              <Send className="w-4 h-4 text-purple-400" />
              Contact Me
            </button>
          </MagneticButton>
        </div>
      </div>

      {/* Modals */}
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      <CredentialsModal open={credentialsOpen} onOpenChange={setCredentialsOpen} />
    </div>
  );
}

export default HeroSection;