"use client";

import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">

        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo & About */}
          <div>

            {/* Logo */}
            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl
                  bg-gradient-to-r from-cyan-500 to-blue-500
                  text-lg font-bold text-white
                  shadow-lg
                "
              >
                M
              </div>

              <h2 className="text-2xl font-bold tracking-tight">
                Music School
              </h2>

            </div>

            {/* Description */}
            <p className="mt-6 text-sm leading-7 text-zinc-400">
              Learn music from expert instructors and improve your
              creativity, confidence, and musical skills.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">

              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Courses", href: "/courses" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>

                  <Link
                    href={link.href}
                    className="
                      text-zinc-400
                      transition-colors duration-300
                      hover:text-cyan-400
                    "
                  >
                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Social Media */}
          <div>

            <h3 className="text-lg font-semibold text-white">
              Follow Us
            </h3>

            <p className="mt-6 text-sm leading-7 text-zinc-400">
              Stay connected with us on social media for updates
              and new music courses.
            </p>

            {/* Social Buttons */}
            <div className="mt-6 flex items-center gap-4">

              <Link
                href="#"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl border border-white/10
                  bg-white/5 text-sm font-semibold
                  transition-all duration-300
                  hover:bg-cyan-400 hover:text-black
                "
              >
                F
              </Link>

              <Link
                href="#"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl border border-white/10
                  bg-white/5 text-sm font-semibold
                  transition-all duration-300
                  hover:bg-cyan-400 hover:text-black
                "
              >
                I
              </Link>

              <Link
                href="#"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl border border-white/10
                  bg-white/5 text-sm font-semibold
                  transition-all duration-300
                  hover:bg-cyan-400 hover:text-black
                "
              >
                T
              </Link>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-lg font-semibold text-white">
              Contact
            </h3>

            <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-400">

              <p>New Delhi, India</p>

              <p>info@musicschool.com</p>

              <p>+91 98765 43210</p>

            </div>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-14 border-t border-white/10 pt-6 text-center">

          <p className="text-sm text-zinc-500">
            © 2026 Music School. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;