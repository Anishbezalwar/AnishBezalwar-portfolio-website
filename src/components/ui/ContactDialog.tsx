"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./dialog";
import { Badge } from "./badge";
import { Mail, Phone, Send, CheckCircle2 } from "lucide-react";
import { profileData } from "../../data/profile";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ContactDialog({
  open,
  onOpenChange,
}: ContactDialogProps) {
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
      onOpenChange(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl bg-[#0d121f]/95 border border-teal-500/20 backdrop-blur-xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="glow">Available for Hire & Collaboration</Badge>
          </div>
          <DialogTitle className="text-2xl font-extrabold text-white mt-2">
            Get In Touch with Anish Bezalwar
          </DialogTitle>
          <DialogDescription className="text-neutral-400 text-sm">
            Have a project, opportunity, or question? Send a message directly or connect via social profiles.
          </DialogDescription>
        </DialogHeader>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-2">
          <a
            href="mailto:anishbezalwar17@gmail.com"
            className="flex items-center gap-3 p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-teal-500/40 transition-colors group"
          >
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-black transition-colors">
              <Mail className="h-4 w-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs text-neutral-400 font-medium">Email</p>
              <p className="text-xs font-semibold text-white truncate">
                anishbezalwar17@gmail.com
              </p>
            </div>
          </a>

          <a
            href="tel:+917666592371"
            className="flex items-center gap-3 p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-teal-500/40 transition-colors group"
          >
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-black transition-colors">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-neutral-400 font-medium">Phone</p>
              <p className="text-xs font-semibold text-white">+91 7666592371</p>
            </div>
          </a>

          <a
            href="https://github.com/Anishbezalwar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-purple-500/40 transition-colors group"
          >
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-black transition-colors">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-neutral-400 font-medium">GitHub</p>
              <p className="text-xs font-semibold text-white">Anishbezalwar</p>
            </div>
          </a>

          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-blue-500/40 transition-colors group"
          >
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-black transition-colors">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-neutral-400 font-medium">LinkedIn</p>
              <p className="text-xs font-semibold text-white">AnishBezalwar</p>
            </div>
          </a>
        </div>

        {/* Message Form */}
        {submitted ? (
          <div className="py-8 text-center flex flex-col items-center justify-center space-y-3">
            <CheckCircle2 className="h-12 w-12 text-teal-400 animate-bounce" />
            <h4 className="text-lg font-bold text-white">Message Sent Successfully!</h4>
            <p className="text-sm text-neutral-400 max-w-xs">
              Thank you for reaching out. Anish will respond to your message shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-neutral-300 block mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-300 block mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-neutral-300 block mb-1">
                Subject
              </label>
              <input
                type="text"
                required
                placeholder="Inquiry / Collaboration"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-neutral-300 block mb-1">
                Message
              </label>
              <textarea
                rows={3}
                required
                placeholder="Write your message here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 hover:from-teal-400 hover:to-teal-500 transition-all flex items-center justify-center gap-2"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
