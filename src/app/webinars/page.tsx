"use client";

import React, { useState } from "react";
import { Badge } from "../../components/ui/badge";
import Footer from "../../components/ui/Foooter";
import { Calendar, Clock, Video, Users, CheckCircle2, Send, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../components/ui/dialog";

interface WebinarItem {
  id: number;
  title: string;
  speaker: string;
  role: string;
  date: string;
  time: string;
  description: string;
  attendees: number;
  category: string;
}

const webinarsList: WebinarItem[] = [
  {
    id: 1,
    title: "Understanding Modern Music Theory",
    speaker: "Anish Bezalwar",
    role: "Fullstack & Audio Engineer",
    date: "Aug 15, 2026",
    time: "6:00 PM IST",
    description: "Explore scales, modes, harmonic progressions, and how to apply them directly into DAW arrangements.",
    attendees: 420,
    category: "Music Theory",
  },
  {
    id: 2,
    title: "The Art of Songwriting & Melody Crafting",
    speaker: "Sophia Carter",
    role: "Senior Piano & Composition Coach",
    date: "Aug 20, 2026",
    time: "7:30 PM IST",
    description: "Unpack emotional storytelling, hook creation, verse-chorus dynamic transitions, and lyric mapping.",
    attendees: 380,
    category: "Composition",
  },
  {
    id: 3,
    title: "Mastering Vocal Techniques & Breath Support",
    speaker: "Olivia Bennett",
    role: "Vocal Training Specialist",
    date: "Aug 25, 2026",
    time: "5:00 PM IST",
    description: "Learn posture alignment, vocal warmups, resonance control, and preventing vocal strain during live sets.",
    attendees: 510,
    category: "Vocals",
  },
  {
    id: 4,
    title: "Music Production Essentials in Ableton & Logic",
    speaker: "Michael Anderson",
    role: "Music Production Coach",
    date: "Sep 02, 2026",
    time: "8:00 PM IST",
    description: "Hands-on guide to mixing, sound design, EQ compression, synth manipulation, and master bus preparation.",
    attendees: 640,
    category: "Production",
  },
  {
    id: 5,
    title: "Live Performance & Stage Confidence",
    speaker: "Daniel Brooks",
    role: "Lead Guitar Mentor",
    date: "Sep 10, 2026",
    time: "6:30 PM IST",
    description: "Conquer stage fright, engage live audiences, set up stage gear, and deliver unforgettable solo performances.",
    attendees: 290,
    category: "Performance",
  },
];

export default function WebinarsPage() {
  const [selectedWebinar, setSelectedWebinar] = useState<WebinarItem | null>(null);
  const [registered, setRegistered] = useState(false);
  const [email, setEmail] = useState("");

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistered(true);
    setTimeout(() => {
      setRegistered(false);
      setSelectedWebinar(null);
      setEmail("");
    }, 2500);
  };

  return (
    <main className="min-h-screen bg-black text-white antialiased pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <Badge variant="glow" className="mb-3 px-3.5 py-1 text-xs">
          Interactive Live Sessions
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
          Upcoming <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">Live Webinars</span>
        </h1>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          Join free expert-led online masterclasses with live Q&A, practical demonstrations, and downloadable session notes.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {webinarsList.map((webinar) => (
          <div
            key={webinar.id}
            className="p-6 rounded-3xl bg-[#0B0F19] border border-neutral-800 hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="default" className="text-xs">
                  {webinar.category}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-teal-400 font-semibold">
                  <Video className="w-3.5 h-3.5" />
                  <span>Live Broadcast</span>
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-white group-hover:text-teal-300 transition-colors">
                {webinar.title}
              </h3>

              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {webinar.description}
              </p>

              <div className="mt-6 space-y-2 text-xs text-neutral-300 bg-neutral-900/60 p-4 rounded-2xl border border-neutral-800">
                <p className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="font-semibold text-white">Speaker:</span> {webinar.speaker} ({webinar.role})
                </p>

                <p className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span className="font-semibold text-white">Date:</span> {webinar.date}
                </p>

                <p className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="font-semibold text-white">Time:</span> {webinar.time}
                </p>

                <p className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span className="font-semibold text-white">Attending:</span> {webinar.attendees} Registered Learners
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedWebinar(webinar)}
              className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-teal-500/20 hover:from-teal-400 hover:to-cyan-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Reserve Free Seat
            </button>
          </div>
        ))}
      </div>

      {/* Registration Modal */}
      {selectedWebinar && (
        <Dialog open={!!selectedWebinar} onOpenChange={() => setSelectedWebinar(null)}>
          <DialogContent className="sm:max-w-md bg-[#0B0F19]/95 border border-teal-500/30 backdrop-blur-xl">
            <DialogHeader>
              <Badge variant="glow" className="w-fit">Free Webinar Registration</Badge>
              <DialogTitle className="text-xl font-bold text-white mt-1">
                {selectedWebinar.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-neutral-400">
                {selectedWebinar.date} at {selectedWebinar.time} — Hosted by {selectedWebinar.speaker}
              </DialogDescription>
            </DialogHeader>

            {registered ? (
              <div className="py-8 text-center flex flex-col items-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-teal-400 animate-bounce" />
                <h4 className="text-lg font-bold text-white">Seat Reserved Successfully!</h4>
                <p className="text-xs text-neutral-300">
                  We have emailed your calendar invitation and webinar entry link to <span className="text-teal-400 font-semibold">{email}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4 mt-2">
                <div>
                  <label className="text-xs font-medium text-neutral-300 block mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="learner@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-teal-500 text-sm font-bold text-white hover:bg-teal-400 transition-colors"
                >
                  Confirm Free Seat Registration
                </button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      )}

      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
