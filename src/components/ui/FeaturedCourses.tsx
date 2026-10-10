"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BackgroundGradient } from "../ui/background-gradient";
import courseData from "../../data/music_course.json";
import { Tabs, TabsList, TabsTrigger } from "./tabs";
import { Badge } from "./badge";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Clock, Users, Globe, User } from "lucide-react";
import EnrollmentModal, { Course } from "./EnrollmentModal";

function FeaturedCourses() {
  const featuredCourses: Course[] = courseData.course;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);

  const categories = [
    "All",
    ...Array.from(new Set(featuredCourses.map((c) => c.category))),
  ];

  const filteredCourses =
    selectedCategory === "All"
      ? featuredCourses
      : featuredCourses.filter((c) => c.category === selectedCategory);

  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
    setEnrollModalOpen(true);
  };

  return (
    <div id="featured-courses" className="py-20 bg-gray-950 min-h-screen relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center text-white mb-10 px-4 relative z-10">
        <Badge variant="glow" className="mb-3 px-3 py-1 text-xs">
          Explore Curriculum
        </Badge>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Learn With The Best
        </h2>

        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Explore our expertly designed music courses and elevate your skills
          with industry-leading instructors.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 mb-12 flex justify-center relative z-10">
        <Tabs
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          className="w-full max-w-xl"
        >
          <TabsList className="w-full grid grid-cols-2 sm:grid-cols-4 h-auto gap-1 p-1.5">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat} className="text-xs sm:text-sm py-2">
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Courses Grid with Staggered Entrance Animations */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex justify-center"
              >
                <BackgroundGradient
                  containerClassName="w-full max-w-sm hover:scale-[1.02] transition-transform duration-300"
                  className="bg-[#0B0F19] rounded-[22px] h-full"
                >
                  <div className="p-6 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="default" className="text-xs">
                          {course.category}
                        </Badge>
                        <Badge variant="secondary" className="text-[11px]">
                          {course.level}
                        </Badge>
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-white leading-snug">
                        {course.title}
                      </h3>

                      <p className="mt-3 text-sm text-gray-400 line-clamp-3">
                        {course.description}
                      </p>

                      <div className="mt-5 space-y-2 text-xs text-gray-300 border-t border-neutral-800/80 pt-4">
                        <p className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                          <span className="font-semibold text-white">Instructor:</span>{" "}
                          {course.instructor}
                        </p>

                        <p className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                          <span className="font-semibold text-white">Duration:</span>{" "}
                          {course.duration}
                        </p>

                        <p className="flex items-center gap-2">
                          <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span className="font-semibold text-white">Language:</span>{" "}
                          {course.language}
                        </p>

                        <p className="flex items-center gap-2">
                          <Users className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                          <span className="font-semibold text-white">Students:</span>{" "}
                          {course.studentsEnrolled.toLocaleString()}
                        </p>

                        <p className="flex items-center gap-1.5 text-amber-400 font-semibold pt-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{course.rating} / 5.0 Rating</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-4 border-t border-neutral-800/80">
                      <span className="text-2xl font-bold text-teal-400">
                        ₹{course.price}
                      </span>

                      <button
                        onClick={() => handleEnrollClick(course)}
                        className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-400 hover:shadow-[0_0_15px_rgba(20,184,166,0.4)] cursor-pointer"
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </BackgroundGradient>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Button */}
      <div className="mt-16 flex justify-center">
        <Link href="/courses">
          <button
            className="
              group relative inline-flex items-center justify-center
              overflow-hidden rounded-full
              border border-teal-400/30
              bg-white/5 px-8 py-4
              text-sm font-semibold tracking-wide text-white
              hover:bg-teal-500 hover:border-teal-400 transition-all duration-300
              shadow-[0_0_20px_rgba(20,184,166,0.15)]
              cursor-pointer
            "
          >
            <span className="flex items-center gap-2">
              Explore All Courses Directory
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </button>
        </Link>
      </div>

      {/* Enrollment Modal */}
      <EnrollmentModal
        course={selectedCourse}
        open={enrollModalOpen}
        onOpenChange={setEnrollModalOpen}
      />
    </div>
  );
}

export default FeaturedCourses;