"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Award, Sparkles, MessageSquare } from "lucide-react";
import { profileData } from "../../data/profile";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#080B11] text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold mb-3">
            <Mail className="w-3.5 h-3.5" /> Let's Connect & Collaborate
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Get In <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Have a project opportunity, software engineering role, or technical inquiry? Send a direct message below.
          </p>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left Column: Direct Info & Social Cards */}
          <div className="p-8 rounded-3xl bg-[#0D111C] border border-neutral-800 space-y-6 shadow-2xl">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Direct Contact Details</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Reach out directly via email, phone, or connect on GitHub and LinkedIn. We respond to all professional opportunities promptly.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-3">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-teal-500/50 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-black transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-neutral-400 font-semibold uppercase">Email Address</p>
                  <p className="text-sm font-bold text-white">{profileData.email}</p>
                </div>
              </a>

              <a
                href={`tel:${profileData.phone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-neutral-400 font-semibold uppercase">Phone / WhatsApp</p>
                  <p className="text-sm font-bold text-white">{profileData.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-neutral-400 font-semibold uppercase">Location</p>
                  <p className="text-sm font-bold text-white">{profileData.location}</p>
                </div>
              </div>
            </div>

            {/* Social Profile Buttons (GitHub, LinkedIn, Email) */}
            <div className="pt-2 grid grid-cols-3 gap-2.5">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-bold text-white hover:border-purple-500/60 hover:shadow-[0_0_15px_rgba(168,85,247,0.35)] hover:scale-[1.03] active:scale-95 transition-all group"
              >
                <GithubIcon className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" /> GitHub
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-bold text-white hover:border-blue-500/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)] hover:scale-[1.03] active:scale-95 transition-all group"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" /> LinkedIn
              </a>

              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-bold text-white hover:border-teal-500/60 hover:shadow-[0_0_15px_rgba(20,184,166,0.35)] hover:scale-[1.03] active:scale-95 transition-all group"
              >
                <Mail className="w-4 h-4 text-teal-400 group-hover:scale-110 transition-transform" /> Email
              </a>
            </div>

          </div>

          {/* Right Column: Direct Messaging Form */}
          <div className="p-8 rounded-3xl bg-[#0D111C] border border-neutral-800 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
            <p className="text-xs text-neutral-400 mb-6">
              Fill out the form below to deliver your request directly to my inbox.
            </p>

            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-teal-400 animate-bounce" />
                <h4 className="text-xl font-bold text-white">Thank You for Reaching Out!</h4>
                <p className="text-xs text-neutral-300 max-w-sm">
                  Your message has been dispatched successfully. Expect a response very soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name..."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Software Engineering Opportunity / Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Message Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your request or opportunity details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 text-xs font-bold text-white shadow-lg shadow-teal-500/20 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Send Direct Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
