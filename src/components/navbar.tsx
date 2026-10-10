"use client";

import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem } from "./ui/navbar-menu";
import { cn } from "../utils/cn";
import Link from "next/link";
import ContactDialog from "./ui/ContactDialog";
import CredentialsModal from "./ui/CredentialsModal";
import { Sparkles } from "lucide-react";

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [credentialsOpen, setCredentialsOpen] = useState(false);

  return (
    <>
      <div
        className={cn(
          "fixed top-6 inset-x-0 max-w-2xl mx-auto z-50 px-4 sm:px-0",
          className
        )}
      >
        <Menu setActive={setActive}>
          <Link href="/">
            <MenuItem setActive={setActive} active={active} item="Home" />
          </Link>

          <MenuItem setActive={setActive} active={active} item="Our Courses">
            <div className="flex flex-col space-y-3 text-sm">
              <HoveredLink href="#featured-courses">All Courses</HoveredLink>
              <HoveredLink href="#featured-courses">Basic Music Theory</HoveredLink>
              <HoveredLink href="#featured-courses">Advanced Composition</HoveredLink>
              <HoveredLink href="#featured-courses">Music Production</HoveredLink>
            </div>
          </MenuItem>

          <div onClick={() => setCredentialsOpen(true)} className="cursor-pointer">
            <MenuItem setActive={setActive} active={active} item="Credentials">
              <div className="flex flex-col space-y-2 text-sm p-1">
                <span className="text-teal-400 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> View Verified Badges & Offers
                </span>
                <p className="text-xs text-neutral-400">
                  Inspect EduSkills, AICTE, and internship offer letters.
                </p>
              </div>
            </MenuItem>
          </div>

          <div onClick={() => setContactOpen(true)} className="cursor-pointer">
            <MenuItem setActive={setActive} active={active} item="Contact Us">
              <div className="flex flex-col space-y-2 text-sm p-1">
                <span className="text-purple-400 font-semibold">Get In Touch</span>
                <p className="text-xs text-neutral-400">
                  Email, phone, GitHub, LinkedIn, and direct inquiry form.
                </p>
              </div>
            </MenuItem>
          </div>
        </Menu>
      </div>

      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      <CredentialsModal open={credentialsOpen} onOpenChange={setCredentialsOpen} />
    </>
  );
}

export default Navbar;