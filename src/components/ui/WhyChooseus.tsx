"use client";
import React from "react";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import { cn } from "../../utils/cn";
import { GridBackgroundDemo } from "./Background";
 
export const musicSchoolFeatures = [
  {
    title: "Live Music Classes",
    description:
      "Join immersive live music sessions with expert mentors and industry musicians. Learn vocals, instruments, and performance techniques through highly interactive real-time classes.",

    content: (
      <div className="group relative h-full w-full overflow-hidden rounded-3xl">
        <img
          src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop"
          alt="Live Music Class"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute bottom-6 left-6 z-10">
          <p className="text-sm uppercase tracking-[0.3em] text-purple-300">
            Real-Time Learning
          </p>

          <h2 className="mt-2 text-4xl font-black text-white">
            Live Music Classes
          </h2>
        </div>
      </div>
    ),
  },

  {
    title: "Professional Studio Experience",
    description:
      "Train inside professional-grade recording environments and learn audio engineering, mixing, mastering, and modern music production workflows.",

    content: (
      <div className="group relative h-full w-full overflow-hidden rounded-3xl">
        <img
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop"
          alt="Music Studio"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/80 to-black/70" />

        <div className="absolute bottom-6 left-6">
          <h2 className="text-4xl font-black text-white">
            Studio Production
          </h2>

          <p className="mt-2 max-w-xs text-sm text-gray-300">
            Learn mixing, mastering & audio engineering professionally.
          </p>
        </div>
      </div>
    ),
  },

  {
    title: "Instrument Mastery",
    description:
      "Master Guitar, Piano, Drums, Violin, Keyboard, and more with structured training programs designed for beginners and advanced learners.",

    content: (
      <div className="relative flex h-full w-full overflow-hidden rounded-3xl bg-[linear-gradient(to_bottom_right,#7c3aed,#312e81)] p-8">
        <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-white/10 blur-3xl" />

        <div className="z-10 mt-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-purple-200">
            Professional Training
          </p>

          <h2 className="mt-3 text-5xl font-black leading-none text-white">
            Guitar
            <br />
            Piano
            <br />
            Drums
          </h2>
        </div>
      </div>
    ),
  },

  {
    title: "Stage Performance",
    description:
      "Build confidence through concerts, live performances, public showcases, and exclusive student jam sessions guided by professional performers.",

    content: (
      <div className="group relative h-full w-full overflow-hidden rounded-3xl">
        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop"
          alt="Live Concert"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="absolute bottom-8 left-8">
          <p className="text-sm uppercase tracking-[0.25em] text-yellow-300">
            Performance Culture
          </p>

          <h2 className="mt-2 text-5xl font-extrabold text-white">
            Own The Stage
          </h2>
        </div>
      </div>
    ),
  },

  {
    title: "Creative Music Community",
    description:
      "Collaborate with talented musicians, participate in community events, weekly jam sessions, competitions, and creative workshops.",

    content: (
      <div className="relative flex h-full w-full overflow-hidden rounded-3xl bg-[linear-gradient(to_bottom_right,#f59e0b,#ef4444)] p-8">
        <div className="absolute inset-0 bg-black/10" />

        <div className="z-10 flex flex-col justify-between">
          <div className="w-fit rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
            Community Driven
          </div>

          <div>
            <h2 className="text-5xl font-black text-white">
              Jam.
              <br />
              Connect.
              <br />
              Create.
            </h2>

            <p className="mt-4 max-w-sm text-sm text-orange-50">
              Learn together with passionate musicians worldwide.
            </p>
          </div>
        </div>
      </div>
    ),
  },

  {
    title: "Online & Offline Learning",
    description:
      "Flexible learning options with online live sessions, offline workshops, recorded classes, downloadable resources, and personalized mentorship.",

    content: (
      <div className="group relative h-full w-full overflow-hidden rounded-3xl">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
          alt="Online Learning"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-cyan-900/40" />

        <div className="absolute bottom-6 left-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Flexible Education
          </p>

          <h2 className="mt-2 text-4xl font-black text-white">
            Learn Anytime
          </h2>
        </div>
      </div>
    ),
  },
];

function WhyChooseUs() {
  return (
    <div>
         <StickyScroll  content={musicSchoolFeatures} contentClassName="rounded-lg" />
        
    </div>
    );
}

export default WhyChooseUs;