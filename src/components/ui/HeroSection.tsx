"use client";

import React from "react";
import cn  from "../../utils/cn";
import { Spotlight } from "../ui/Spotlight";


function HeroSection() {
  return (
    

    <div className="relative h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden px-4">

        <Spotlight className ="absolute -top-40 left-0 md:left-60 md:top-20" />
      


      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-white text-center mb-4">
        Welcome to Master of the Art Music
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-lg md:text-xl text-center mb-10 max-w-2xl">
       
  Dive into our comprehensive music courses and transform your musical journey today. Whether you're a beginner or looking to refine your skills, join us to unlock your true potential.

      </p>

      {/* Animated Button */}
      <div className="relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1.5px] group">
        
        {/* Animated White Border Light */}
       <span className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#06b6d4_10%,#3b82f6_20%,#8b5cf6_30%,#ec4899_40%,transparent_50%)]"></span>

        {/* Button */}
        <button className="relative inline-flex items-center justify-center px-8 py-3 md:px-10 md:py-4 bg-black text-white text-sm md:text-base font-medium rounded-full border border-white/10 backdrop-blur-xl z-10 transition-all duration-300 group-hover:scale-105">
          Explore Courses
        </button>
      </div>

    </div>
  );
}

export default HeroSection;