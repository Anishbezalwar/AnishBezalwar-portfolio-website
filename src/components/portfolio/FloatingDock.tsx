"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";
import { profileData } from "../../data/profile";
import { GithubIcon, LinkedinIcon } from "../ui/icons";
import { Dock, DockIcon } from "../ui/dock";

export default function FloatingDock() {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const socialLinks = [
    {
      name: "GitHub",
      url: profileData.github,
      icon: <GithubIcon className="w-5 h-5 text-purple-400" />,
      color: "hover:border-purple-500/60 hover:shadow-purple-500/20",
    },
    {
      name: "LinkedIn",
      url: profileData.linkedin,
      icon: <LinkedinIcon className="w-5 h-5 text-blue-400" />,
      color: "hover:border-blue-500/60 hover:shadow-blue-500/20",
    },
    {
      name: "Email",
      url: `mailto:${profileData.email}`,
      icon: <Mail className="w-5 h-5 text-teal-400" />,
      color: "hover:border-teal-500/60 hover:shadow-teal-500/20",
    },
  ];

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center pointer-events-none">
      {/* Tooltip Popup */}
      <div
        className={`mb-2 px-3 py-1 rounded-lg bg-neutral-900/90 border border-white/10 text-xs font-semibold text-teal-300 shadow-xl backdrop-blur-md transition-all duration-200 ${
          hoveredLabel ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-1 scale-95"
        }`}
      >
        {hoveredLabel}
      </div>

      {/* Floating Magic UI Dock */}
      <Dock className="relative shadow-2xl">
        {socialLinks.map((item) => (
          <DockIcon key={item.name} className={item.color}>
            <a
              href={item.url}
              target={item.name === "Email" ? undefined : "_blank"}
              rel={item.name === "Email" ? undefined : "noopener noreferrer"}
              onMouseEnter={() => setHoveredLabel(item.name)}
              onMouseLeave={() => setHoveredLabel(null)}
              aria-label={item.name}
              className="flex h-full w-full items-center justify-center cursor-pointer"
            >
              {item.icon}
            </a>
          </DockIcon>
        ))}
      </Dock>
    </div>
  );
}
