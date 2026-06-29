"use client";

import React from "react";
import { BackgroundGradient } from "../ui/background-gradient";
import courseData from "../../data/music_course.json";

interface Course {
  id: number;
  title: string;
  category: string;
  level: string;
  instructor: string;
  duration: string;
  price: number;
  rating: number;
  studentsEnrolled: number;
  language: string;
  thumbnail: string;
  description: string;
  features: string[];
}

function FeaturedCourses() {
  const featuredCourses: Course[] = courseData.course;

  return (
    <div className="py-12 bg-gray-900 min-h-screen">
      {/* Heading */}
      <div className="text-center text-white mb-12">
        <h2 className="text-base text-teal-500 font-semibold tracking-wider uppercase">
          Featured Courses
        </h2>

        <p className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
          Learn With The Best
        </p>

        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Explore our expertly designed music courses and elevate your skills
          with industry-leading instructors.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredCourses.map((course) => (
  <div key={course.id} className="flex justify-center">
    <BackgroundGradient
      containerClassName="w-full max-w-sm"
      className="bg-[#0B0F19] rounded-[22px]"
    >
      <div className="p-6 flex flex-col h-full">
        <span className="inline-block w-fit px-3 py-1 text-xs font-semibold text-teal-400 bg-teal-400/10 rounded-full">
          {course.category}
        </span>

        <h3 className="mt-4 text-xl font-bold text-white">
          {course.title}
        </h3>

        <p className="mt-3 text-sm text-gray-400">
          {course.description}
        </p>

        <div className="mt-5 space-y-2 text-sm text-gray-300 flex-grow">
          <p>
            <span className="font-semibold text-white">
              Instructor:
            </span>{" "}
            {course.instructor}
          </p>

          <p>
            <span className="font-semibold text-white">
              Level:
            </span>{" "}
            {course.level}
          </p>

          <p>
            <span className="font-semibold text-white">
              Duration:
            </span>{" "}
            {course.duration}
          </p>

          <p>
            <span className="font-semibold text-white">
              Language:
            </span>{" "}
            {course.language}
          </p>

          <p>
            <span className="font-semibold text-white">
              Students:
            </span>{" "}
            {course.studentsEnrolled.toLocaleString()}
          </p>

          <p>
            <span className="font-semibold text-white">
              Rating:
            </span>{" "}
            ⭐ {course.rating}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-2xl font-bold text-teal-400">
            ₹{course.price}
          </span>

          <button className="rounded-lg bg-teal-500 px-4 py-2 text-white transition-all duration-300 hover:bg-teal-600">
            Enroll Now
          </button>
        </div>
      </div>
    </BackgroundGradient>
  </div>
))}
    
        </div>
      </div>

      {/* Bottom Button */}
      <div className="mt-16 flex justify-center">
        <button
          className="
            group relative inline-flex items-center justify-center
            overflow-hidden rounded-full
            border border-teal-400/30
            bg-white/5 px-8 py-4
            text-sm font-semibold tracking-wide text-white
            hover:bg-teal-500 transition-all duration-300
          "
        >
          <span className="flex items-center gap-2">
            Learn More About Courses
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}

export default FeaturedCourses;