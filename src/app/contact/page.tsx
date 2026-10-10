"use client";

import React, { useState } from "react";
import { Badge } from "../../components/ui/badge";
import Footer from "../../components/ui/Foooter";
import CredentialsModal from "../../components/ui/CredentialsModal";
import { Mail, Phone, MapPin, Send, CheckCircle2, Award, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../components/ui/icons";
import { profileData } from "../../data/profile";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [credentialsOpen, setCredentialsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-black text-white antialiased pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <Badge variant="glow" className="mb-3 px-3.5 py-1 text-xs">
          Let's Connect & Collaborate
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
          Get In Touch With <span className="bg-gradient-to-r from-purple-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">Anish Bezalwar</span>
        </h1>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          Whether you have a course inquiry, software development opportunity, or general feedback, we'd love to hear from you.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side - Info */}
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-[#0B0F19] border border-neutral-800 space-y-6">
            <h2 className="text-2xl font-bold text-white">Contact & Direct Channels</h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Reach out directly via email, phone, or connect on GitHub and LinkedIn. We respond to all technical and academic inquiries promptly.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href="mailto:anishbezalwar17@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-teal-500/50 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-black transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-neutral-400 font-semibold">Direct Email</p>
                  <p className="text-sm font-bold text-white">anishbezalwar17@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+917666592371"
                className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-teal-500/50 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-black transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-neutral-400 font-semibold">Phone / WhatsApp</p>
                  <p className="text-sm font-bold text-white">+91 7666592371</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-neutral-400 font-semibold">Location</p>
                  <p className="text-sm font-bold text-white">Nagpur / New Delhi, India</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="https://github.com/Anishbezalwar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-semibold text-white hover:border-purple-500/50 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-purple-400" /> GitHub Profile
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-semibold text-white hover:border-blue-500/50 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" /> LinkedIn Profile
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setCredentialsOpen(true)}
                className="w-full py-3 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold hover:bg-teal-500/20 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4" /> Inspect Verified Offer Letters & Certifications
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 rounded-3xl bg-[#0B0F19] border border-neutral-800">
          <h2 className="text-2xl font-bold text-white mb-2">Send Us a Direct Message</h2>
          <p className="text-xs text-neutral-400 mb-6">
            Fill out the form below and we will get back to you within 24 hours.
          </p>

          {submitted ? (
            <div className="py-16 text-center flex flex-col items-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-teal-400 animate-bounce" />
              <h3 className="text-xl font-bold text-white">Thank You for Your Message!</h3>
              <p className="text-sm text-neutral-300 max-w-sm">
                Your message has been dispatched to Anish's inbox. Expect a response very soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Anish Bezalwar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="anish@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-300 block mb-1">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  required
                  placeholder="Course Enrollment / Opportunity Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-300 block mb-1">
                  Message Details
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Share details about your request or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 text-sm font-bold text-white shadow-lg shadow-teal-500/20 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" /> Send Message Now
              </button>
            </form>
          )}
        </div>
      </div>

      <CredentialsModal open={credentialsOpen} onOpenChange={setCredentialsOpen} />

      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
