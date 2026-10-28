import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "../components/ui/ScrollProgress";
import { AuthProvider } from "../context/AuthContext";
import AuthModal from "../components/portfolio/AuthModal";
import JwtInspectorModal from "../components/portfolio/JwtInspectorModal";
import UserProfileModal from "../components/portfolio/UserProfileModal";

const inter = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anish Bezalwar — MERN Stack Developer & Full Stack Engineer",
  description:
    "Official portfolio of Anish Bezalwar — MERN Stack Developer, Full Stack Engineer & Computer Science Student at St. Vincent Pallotti College of Engineering & Technology, Nagpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} bg-black text-white antialiased overflow-x-hidden`} suppressHydrationWarning>
        <AuthProvider>
          <ScrollProgress />
          {children}
          <AuthModal />
          <JwtInspectorModal />
          <UserProfileModal />
        </AuthProvider>
      </body>
    </html>
  );
}

