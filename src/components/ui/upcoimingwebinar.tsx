"use client";

import React from "react";
import Link from "next/link";
import { HoverEffect } from "../ui/card-hover-effect";

interface Webinar {
  id: number;
  title: string;
  description: string;
  slug: string;
  featured: boolean;
}

const UpcomingWebinar = () => {
  const featuredWebinars: Webinar[] = [
    {
      id: 1,
      title: "Understanding Music Theory",
      description:
        "Dive deep into the fundamentals of music theory and enhance your musical skills.",
      slug: "understanding-music-theory",
      featured: true,
    },
    {
      id: 2,
      title: "The Art of Songwriting",
      description:
        "Learn the craft of songwriting from experienced musicians and industry experts.",
      slug: "the-art-of-songwriting",
      featured: true,
    },
    {
      id: 3,
      title: "Mastering Vocal Techniques",
      description:
        "Improve your vocal control, breathing, and stage performance techniques.",
      slug: "mastering-vocal-techniques",
      featured: true,
    },
    {
      id: 4,
      title: "Music Production Essentials",
      description:
        "Explore the basics of music production, mixing, and sound design.",
      slug: "music-production-essentials",
      featured: true,
    },
    {
      id: 5,
      title: "Live Performance Confidence",
      description:
        "Build stage confidence and learn professional live performance strategies.",
      slug: "live-performance-confidence",
      featured: true,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-black py-24">
      
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-120px] h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:6rem_6rem]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-20 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-teal-400/20 bg-teal-400/10 px-5 py-2 backdrop-blur-md">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-300 sm:text-sm">
              Featured Webinars
            </span>
          </div>

          {/* Heading */}
          <h2 className="mx-auto mt-8 max-w-5xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Enhance Your{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Musical Journey
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            Join expert-led webinars designed to sharpen your creativity,
            performance confidence, and technical mastery in music.
          </p>
        </div>

        {/* Cards Section */}
        <div className="relative">
          
          {/* Decorative Blur */}
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />

          <HoverEffect
            items={featuredWebinars.map((webinar) => ({
              title: webinar.title,
              description: webinar.description,
              link: `/webinars/${webinar.slug}`,
            }))}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          />
        </div>

        {/* Bottom Stats */}
        <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-3">
          
         
        </div>

        {/* CTA */}
        <div className="mt-20 flex justify-center">
          <Link href="/webinars">
            <button
              className="
                group relative inline-flex items-center justify-center overflow-hidden
                rounded-full border border-teal-400/30
                bg-white/5 px-8 py-4
                text-sm font-semibold tracking-wide text-white
                backdrop-blur-md transition-all duration-300
                hover:scale-105 hover:border-teal-400
                hover:shadow-[0_0_30px_rgba(45,212,191,0.45)]
              "
            >
          
              {/* Button Text */}
              <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-black">
                View All Webinars
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default UpcomingWebinar;