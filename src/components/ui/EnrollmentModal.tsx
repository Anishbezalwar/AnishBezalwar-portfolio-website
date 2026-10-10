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
import { CheckCircle2, Clock, User, Globe, Users, Star, Sparkles, CreditCard } from "lucide-react";

export interface Course {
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
  thumbnail?: string;
  description: string;
  features?: string[];
}

interface EnrollmentModalProps {
  course: Course | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EnrollmentModal({
  course,
  open,
  onOpenChange,
}: EnrollmentModalProps) {
  const [enrolled, setEnrolled] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    paymentMethod: "card",
  });

  if (!course) return null;

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    setEnrolled(true);
    setTimeout(() => {
      setEnrolled(false);
      onOpenChange(false);
      setFormData({ fullName: "", email: "", phone: "", paymentMethod: "card" });
    }, 2500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-[#0B0F19]/95 border border-teal-500/30 backdrop-blur-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="glow">Instant Access Course</Badge>
            <Badge variant="secondary" className="text-xs">{course.level}</Badge>
          </div>
          <DialogTitle className="text-2xl font-black text-white mt-1">
            {course.title}
          </DialogTitle>
          <DialogDescription className="text-neutral-400 text-sm">
            {course.description}
          </DialogDescription>
        </DialogHeader>

        {enrolled ? (
          <div className="py-10 text-center flex flex-col items-center justify-center space-y-4">
            <div className="p-4 rounded-full bg-teal-500/20 text-teal-400 animate-bounce">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h4 className="text-xl font-bold text-white">Enrollment Successful! 🎉</h4>
            <p className="text-sm text-neutral-300 max-w-xs">
              Welcome aboard! Confirmation details for <span className="text-teal-400 font-semibold">{course.title}</span> have been sent to your email.
            </p>
          </div>
        ) : (
          <div className="space-y-4 mt-2">
            {/* Course Summary Box */}
            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs text-neutral-300">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-teal-400" />
                  <span>Mentor: <strong>{course.instructor}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>Duration: <strong>{course.duration}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  <span>Language: <strong>{course.language}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>Rating: <strong>{course.rating} / 5.0</strong></span>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                <span className="text-xs text-neutral-400">Total Course Fee:</span>
                <span className="text-2xl font-black text-teal-400">₹{course.price}</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleEnroll} className="space-y-3">
              <div>
                <label className="text-xs font-medium text-neutral-300 block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anish Bezalwar"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-300 block mb-1">
                  Payment Method
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                >
                  <option value="upi">UPI / GPay / PhonePe</option>
                  <option value="card">Credit / Debit Card</option>
                  <option value="netbanking">Net Banking</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-teal-500/25 hover:from-teal-400 hover:to-cyan-400 transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                Confirm & Enroll Now (₹{course.price})
              </button>
            </form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
