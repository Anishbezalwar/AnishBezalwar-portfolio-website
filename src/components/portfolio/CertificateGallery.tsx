"use client";

import React, { useState } from "react";
import { Award, ShieldCheck, Eye, Copy, Check, Filter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { certificatesData, CertificateItem } from "../../data/certificates";
import CertificateModal from "./CertificateModal";
import { CardContainer, CardBody, CardItem } from "../ui/3d-card";

export default function CertificateGallery() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const categories = ["All", "EduSkills", "CodeTantra"];

  const filteredCerts = certificatesData.filter((cert) => {
    if (filterCategory === "All") return true;
    return cert.issuer.toLowerCase().includes(filterCategory.toLowerCase());
  });

  const handleOpenCert = (cert: CertificateItem) => {
    setSelectedCert(cert);
    setModalOpen(true);
  };

  const handleCopyId = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="certifications" className="py-24 bg-[#070A11] text-white relative border-t border-neutral-900 overflow-hidden">
      {/* Background Ambient Glow & Mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-purple-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold mb-3 shadow-sm">
            <Award className="w-3.5 h-3.5" /> Special Certificate & Credentials Gallery
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Verified <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Verified academic and industry credentials from EduSkills Academy, CodeTantra, and St. Vincent Pallotti College.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  filterCategory === cat
                    ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-black shadow-[0_0_20px_rgba(20,184,166,0.4)] scale-105"
                    : "bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                }`}
              >
                <Filter className="w-3 h-3" />
                <span>{cat === "All" ? "All Verified Credentials" : cat}</span>
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-black/40 text-[10px]">
                  {cat === "All" ? certificatesData.length : certificatesData.filter(c => c.issuer.toLowerCase().includes(cat.toLowerCase())).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3D Certificate Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredCerts.map((cert) => {
              const isHovered = hoveredCardId === cert.id;
              const isCopied = copiedId === cert.credentialId;

              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onMouseEnter={() => setHoveredCardId(cert.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  className="w-full"
                >
                  <CardContainer className="inter-var w-full">
                    <CardBody className="bg-[#0B0F19]/90 relative group/card border border-neutral-800/90 hover:border-teal-500/60 dark:hover:shadow-2xl dark:hover:shadow-teal-500/[0.2] w-full h-auto rounded-3xl p-6 border flex flex-col justify-between overflow-hidden transition-all duration-300">
                      {/* Laser Scanning Accent Top Line */}
                      <CardItem translateZ="20" className="w-full">
                        <div className="h-1 w-full bg-gradient-to-r from-teal-500 via-cyan-400 to-purple-500 opacity-80 group-hover/card:opacity-100 transition-opacity rounded-full mb-3" />
                      </CardItem>

                      {/* 3D Floating Certificate Preview Image (translateZ="100") */}
                      <CardItem translateZ="100" className="w-full">
                        <div
                          className="relative h-48 w-full overflow-hidden rounded-2xl bg-neutral-950 cursor-pointer group/img"
                          onClick={() => handleOpenCert(cert)}
                        >
                          <img
                            src={cert.imagePreview}
                            alt={cert.title}
                            className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500 opacity-85 group-hover/card:opacity-100 rounded-2xl"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/30 to-transparent" />

                          {/* Top Verified Status Badge (Clean & Natural) */}
                          <div className="absolute top-3 left-3 z-20 pointer-events-none">
                            <span className="px-2.5 py-1 rounded-full bg-black/80 border border-teal-500/40 text-teal-300 text-[10px] font-extrabold backdrop-blur-md flex items-center gap-1 shadow-lg">
                              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" /> Verified Credential
                            </span>
                          </div>

                          {/* Hover Floating Inspect Overlay */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                            <div className="px-4 py-2 rounded-2xl bg-teal-500 text-black font-extrabold text-xs flex items-center gap-2 shadow-2xl">
                              <Eye className="w-4 h-4" /> Inspect Document
                            </div>
                          </div>
                        </div>
                      </CardItem>

                      {/* 3D Floating Title (translateZ="50") */}
                      <CardItem
                        translateZ="50"
                        className="text-lg font-extrabold text-white group-hover/card:text-teal-300 transition-colors leading-snug mt-4"
                      >
                        {cert.title}
                      </CardItem>

                      {/* 3D Floating Issuer & Date (translateZ="60") */}
                      <CardItem translateZ="60" className="text-xs text-neutral-400 mt-1 font-medium">
                        {cert.issuer} • <span className="text-teal-400/90 font-semibold">{cert.issueDate}</span>
                      </CardItem>

                      {/* 3D Floating Credential Reference Copy Badge (translateZ="75") */}
                      <CardItem translateZ="75" className="w-full mt-3">
                        <div
                          onClick={(e) => handleCopyId(e, cert.credentialId)}
                          className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-teal-500/40 text-[11px] font-mono text-neutral-300 w-full cursor-pointer transition-all group/btn"
                          title="Click to copy credential ID"
                        >
                          <span className="truncate max-w-[200px] text-neutral-300">ID: {cert.credentialId}</span>
                          {isCopied ? (
                            <span className="text-teal-400 font-bold flex items-center gap-1 text-[10px]">
                              <Check className="w-3 h-3" /> Copied!
                            </span>
                          ) : (
                            <Copy className="w-3 h-3 text-neutral-500 group-hover/btn:text-teal-400 transition-colors" />
                          )}
                        </div>
                      </CardItem>

                      {/* 3D Floating Skill Tags (translateZ="40") */}
                      <CardItem translateZ="40" className="w-full mt-3 flex flex-wrap gap-1.5">
                        {cert.skillsGained.slice(0, 3).map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-0.5 rounded-lg bg-teal-950/40 border border-teal-500/20 text-[10px] font-bold text-teal-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </CardItem>

                      {/* 3D Floating Action Button (translateZ="30") */}
                      <CardItem translateZ="30" className="w-full mt-5 pt-3 border-t border-neutral-800/80">
                        <button
                          onClick={() => handleOpenCert(cert)}
                          className="w-full py-3 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs font-extrabold text-white hover:border-teal-500/60 hover:bg-gradient-to-r hover:from-teal-500/20 hover:to-cyan-500/20 hover:text-teal-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                        >
                          <Eye className="w-4 h-4 text-teal-400" /> Inspect & Verify Credential
                        </button>
                      </CardItem>
                    </CardBody>
                  </CardContainer>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
