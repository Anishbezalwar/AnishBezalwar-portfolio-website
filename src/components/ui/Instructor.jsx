"use client";

import React from "react";
import Link from "next/link";
import { WavyBackground } from "./wavy-background";
import { AnimatedTooltip } from "../ui/animated-tooltip";

const instructors = [
  {
    id: 1,
    name: "Sophia Carter",
    designation: "Senior Piano Instructor",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Daniel Brooks",
    designation: "Lead Guitar Mentor",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Emma Williams",
    designation: "Classical Violin Expert",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Michael Anderson",
    designation: "Music Production Coach",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Olivia Bennett",
    designation: "Vocal Training Specialist",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "James Walker",
    designation: "Drums & Percussion Instructor",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=400&auto=format&fit=crop",
  },
];

function Instructor() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black py-24">
      
      {/* Wavy Background */}
      <WavyBackground className="absolute inset-0 h-full w-full" />

      {/* Extra Glow Effects */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 text-center md:px-10">
        
        {/* Small Heading */}
        <div className="mb-5 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 backdrop-blur-md">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300 md:text-sm">
            World Class Mentors
          </p>
        </div>

        {/* Main Heading */}
        <h2 className="max-w-5xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Meet Our{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Instructors
          </span>
        </h2>

        {/* Description */}
        <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg md:text-xl">
          Learn from passionate musicians and industry experts dedicated to
          helping you unlock your full musical potential through world-class
          mentorship and hands-on guidance.
        </p>

        {/* Instructor Images */}
        <div className="mt-16 flex w-full items-center justify-center">
          <div
            className="
              rounded-3xl border border-white/10
              bg-white/5 px-8 py-10
              shadow-[0_0_50px_rgba(0,255,255,0.08)]
              backdrop-blur-xl
            "
          >
            <AnimatedTooltip items={instructors} />
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/10">
            <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
            <p className="mt-2 text-sm text-neutral-300">
              Years of Teaching Experience
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/10">
            <h3 className="text-3xl font-bold text-cyan-400">5000+</h3>
            <p className="mt-2 text-sm text-neutral-300">
              Students Mentored Worldwide
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/10">
            <h3 className="text-3xl font-bold text-cyan-400">25+</h3>
            <p className="mt-2 text-sm text-neutral-300">
              Professional Music Programs
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-16">
          <Link href="/contact">
            <button
              className="
                group relative overflow-hidden rounded-full
                border border-cyan-400/30
                bg-white/5 px-8 py-4
                text-sm font-semibold tracking-wide text-white
                backdrop-blur-md transition-all duration-300
                hover:scale-105 hover:border-cyan-400
                hover:shadow-[0_0_35px_rgba(34,211,238,0.45)]
              "
            >
              <span className="relative z-10 flex items-center gap-2">
                Register Now
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>

              {/* Animated Hover Background */}
              <div
                className="
                  absolute inset-0 -z-0
                  translate-y-full
                  bg-gradient-to-r from-cyan-500 to-blue-500
                  transition-transform duration-300
                  group-hover:translate-y-0
                "
              />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Instructor;