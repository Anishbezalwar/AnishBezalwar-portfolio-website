"use client";

import React, { useState } from "react";
import { Badge } from "../../components/ui/badge";
import Footer from "../../components/ui/Foooter";
import Instructor from "../../components/ui/Instructor";
import CredentialsModal from "../../components/ui/CredentialsModal";
import ContactDialog from "../../components/ui/ContactDialog";
import { GraduationCap, Award, Sparkles, Send, Music2, Code, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  const [credentialsOpen, setCredentialsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white antialiased pt-28 pb-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <Badge variant="glow" className="mb-3 px-3.5 py-1 text-xs">
          About MusicNext & Leadership
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
          Where <span className="bg-gradient-to-r from-teal-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Music & Engineering</span> Converge
        </h1>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          MusicNext is built at the intersection of modern web technology, 3D interactive design, and premium musical education. Founded by Anish Kishor Bezalwar.
        </p>
      </div>

      {/* Developer / Founder Highlight Box */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="p-8 rounded-3xl bg-[#0B0F19] border border-teal-500/30 backdrop-blur-xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="glow">Founder & Lead Engineer</Badge>
                <Badge variant="secondary">Nagpur, India</Badge>
              </div>

              <h2 className="text-3xl font-black text-white">
                Anish Kishor Bezalwar
              </h2>

              <p className="text-sm text-neutral-300 leading-relaxed">
                Computer Science & Engineering student at St. Vincent Pallotti College of Engineering & Technology, Nagpur. Specialized in Full-Stack Web Development, Java Spring Boot, React/Next.js architectures, and Ethical Hacking.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2.5">
                  <GraduationCap className="w-4 h-4 text-teal-400" />
                  <div>
                    <p className="text-neutral-400 font-medium">Academic Record</p>
                    <p className="text-white font-bold">4th Sem SGPA: 9.2 | CGPA: 8.00</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  <div>
                    <p className="text-neutral-400 font-medium">Internships</p>
                    <p className="text-white font-bold">AICTE, CodVeda, CodSoft Verified</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={() => setCredentialsOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-teal-500 text-xs font-bold text-white shadow-lg shadow-teal-500/20 hover:bg-teal-400 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Award className="w-4 h-4" /> View Verified Badges & Offers
                </button>

                <button
                  onClick={() => setContactOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-neutral-900 border border-purple-500/40 text-xs font-bold text-purple-300 hover:bg-purple-500/20 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Contact Anish Directly
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructors Section */}
      <Instructor />

      {/* Modals */}
      <CredentialsModal open={credentialsOpen} onOpenChange={setCredentialsOpen} />
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />

      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
