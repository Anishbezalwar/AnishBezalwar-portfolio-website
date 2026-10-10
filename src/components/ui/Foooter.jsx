"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Sparkles, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profileData } from "../../data/profile";
import ContactDialog from "./ContactDialog";
import CredentialsModal from "./CredentialsModal";

function Footer() {
  const [contactOpen, setContactOpen] = useState(false);
  const [credentialsOpen, setCredentialsOpen] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-lg font-bold text-white shadow-lg shadow-teal-500/20">
                M
              </div>
              <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-teal-300 bg-clip-text text-transparent">
                MusicNext
              </h2>
            </div>

            <p className="mt-6 text-sm leading-7 text-zinc-400">
              Master the art of music production, theory, composition, and performance with world-class mentors and interactive 3D learning experiences.
            </p>

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => setCredentialsOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold hover:bg-teal-500/20 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Verified Portfolio Credentials
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Navigation</h3>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <Link href="/" className="text-zinc-400 hover:text-teal-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-zinc-400 hover:text-teal-400 transition-colors">
                  All Courses & Curriculum
                </Link>
              </li>
              <li>
                <Link href="/webinars" className="text-zinc-400 hover:text-teal-400 transition-colors">
                  Featured Webinars
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-zinc-400 hover:text-teal-400 transition-colors">
                  About & Mentors
                </Link>
              </li>
              <li>
                <button
                  onClick={() => setContactOpen(true)}
                  className="text-zinc-400 hover:text-purple-400 transition-colors cursor-pointer text-left"
                >
                  Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div>
            <h3 className="text-lg font-semibold text-white">Developer & Contact</h3>
            <p className="mt-6 text-sm leading-6 text-zinc-400">
              Crafted by <strong className="text-white">Anish Kishor Bezalwar</strong>, Full-Stack Engineer & Music Tech Innovator.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://github.com/Anishbezalwar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-300 hover:bg-purple-500 hover:text-white hover:border-purple-400"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-300 hover:bg-blue-500 hover:text-white hover:border-blue-400"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href="mailto:anishbezalwar17@gmail.com"
                aria-label="Email Anish"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-300 hover:bg-teal-500 hover:text-white hover:border-teal-400"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Direct Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
            <div className="mt-6 space-y-3.5 text-sm text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                <span>Nagpur / New Delhi, India</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a href="mailto:anishbezalwar17@gmail.com" className="hover:text-white transition-colors">
                  anishbezalwar17@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+917666592371" className="hover:text-white transition-colors">
                  +91 7666592371
                </a>
              </div>

              <button
                onClick={() => setContactOpen(true)}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-purple-600 text-xs font-bold text-white shadow-md hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" /> Direct Message Form
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 MusicNext Academy — Developed by Anish Bezalwar. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setCredentialsOpen(true)} className="hover:text-teal-400 transition-colors">
              Credentials & Offer Letters
            </button>
            <button onClick={() => setContactOpen(true)} className="hover:text-teal-400 transition-colors">
              Support & Inquiries
            </button>
          </div>
        </div>
      </div>

      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      <CredentialsModal open={credentialsOpen} onOpenChange={setCredentialsOpen} />
    </footer>
  );
}

export default Footer;