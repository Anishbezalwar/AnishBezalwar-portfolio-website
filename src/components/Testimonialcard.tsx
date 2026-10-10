"use client";

import React from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

export const musicSchoolTestimonials = [
  {
    quote:
      "Joining the music school completely changed my understanding of music. The mentors are incredibly supportive, and every lesson feels inspiring and professional.",
    name: "Alex Johnson",
    title: "Guitar Student",
  },
  {
    quote:
      "The piano program helped me build confidence on stage and improve my technical skills faster than I ever imagined possible.",
    name: "Sophia Williams",
    title: "Piano Student",
  },
  {
    quote:
      "From songwriting to vocal training, every class is thoughtfully designed. I finally feel confident performing live in front of audiences.",
    name: "Daniel Carter",
    title: "Vocal Student",
  },
  {
    quote:
      "The instructors truly care about every student’s growth. The environment is creative, energetic, and motivating every single day.",
    name: "Emily Davis",
    title: "Violin Student",
  },
  {
    quote:
      "I loved the hands-on approach and modern teaching style. The school gave me both technical knowledge and artistic confidence.",
    name: "Michael Brown",
    title: "Music Production Student",
  },
];

function MusiccardTestimonial() {
  return (
    <section className="relative overflow-hidden py-28 bg-white dark:bg-black">

      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 h-96 w-96 rounded-full bg-purple-500/20 blur-[120px]" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Badge */}
        

        {/* Heading */}
        <div className="mt-10 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            <span className="text-neutral-900 dark:text-white">
              Hear the Harmony:
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Voices of Success
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Thousands of aspiring musicians have transformed their passion
            into professional-level skills through our world-class instructors,
            interactive courses, and supportive learning community.
          </p>
        </div>

       
        </div>

        {/* Testimonials Slider */}
        <div className="mt-24">
          <InfiniteMovingCards
            items={musicSchoolTestimonials}
            direction="right"
            speed="slow"
            pauseOnHover={true}
          />
        </div>

      
    </section>
  );
}

export default MusiccardTestimonial;