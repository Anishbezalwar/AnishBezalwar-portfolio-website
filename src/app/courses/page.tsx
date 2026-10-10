"use client";

import React, { useState, useMemo } from "react";
import courseData from "../../data/music_course.json";
import { BackgroundGradient } from "../../components/ui/background-gradient";
import { Badge } from "../../components/ui/badge";
import EnrollmentModal, { Course } from "../../components/ui/EnrollmentModal";
import Footer from "../../components/ui/Foooter";
import { Star, Clock, Users, Globe, User, Search, Filter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CoursesPage() {
  const allCourses: Course[] = courseData.course;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);

  const categories = ["All", ...Array.from(new Set(allCourses.map((c) => c.category)))];
  const levels = ["All", ...Array.from(new Set(allCourses.map((c) => c.level)))];

  const filteredCourses = useMemo(() => {
    return allCourses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "All" || course.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [allCourses, searchQuery, selectedCategory, selectedLevel]);

  const handleEnroll = (course: Course) => {
    setSelectedCourse(course);
    setEnrollModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-black text-white antialiased pt-28 pb-16">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <Badge variant="glow" className="mb-3 px-3.5 py-1 text-xs">
          Comprehensive Music Curriculum
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
          Explore Our <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">Music Courses</span>
        </h1>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          Master everything from basic music theory to advanced digital audio workstations, vocal techniques, and solo performances.
        </p>

        {/* Search & Filter Bar */}
        <div className="mt-8 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-3 bg-neutral-900/90 border border-neutral-800 p-3 rounded-2xl shadow-xl backdrop-blur-xl">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses, instructors, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-1.5 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-gray-300">
              <Filter className="w-3.5 h-3.5 text-teal-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent focus:outline-none text-xs text-white cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-neutral-900 text-white">
                    Category: {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-gray-300">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="bg-transparent focus:outline-none text-xs text-white cursor-pointer"
              >
                {levels.map((lvl) => (
                  <option key={lvl} value={lvl} className="bg-neutral-900 text-white">
                    Level: {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[400px]">
        {filteredCourses.length === 0 ? (
          <div className="text-center py-20 bg-neutral-900/40 rounded-3xl border border-neutral-800">
            <p className="text-lg font-semibold text-gray-300">No courses match your search criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedLevel("All");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-teal-500 text-xs font-bold text-white hover:bg-teal-400 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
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
                          onClick={() => handleEnroll(course)}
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
        )}
      </div>

      <EnrollmentModal
        course={selectedCourse}
        open={enrollModalOpen}
        onOpenChange={setEnrollModalOpen}
      />

      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
