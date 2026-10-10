const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const doc = new PDFDocument({ size: "A4", margin: 40 });
const outputPath = path.join(__dirname, "../public/ANISH_BEZALWAR_RESUME.pdf");

doc.pipe(fs.createWriteStream(outputPath));

// Colors
const PRIMARY_COLOR = "#1e3a8a"; // Dark blue
const TEXT_DARK = "#1f2937"; // Slate dark
const TEXT_MUTED = "#4b5563"; // Gray text
const LINE_COLOR = "#cbd5e1"; // Slate border line

// Fonts & Styles
doc.font("Helvetica");

// HEADER
doc.fontSize(20).font("Helvetica-Bold").fillColor(PRIMARY_COLOR).text("ANISH BEZALWAR", { align: "center" });
doc.moveDown(0.2);

doc.fontSize(10).font("Helvetica-Bold").fillColor(TEXT_DARK).text("MERN Stack Developer  |  React.js • Node.js • Express.js • MongoDB", { align: "center" });
doc.moveDown(0.2);

doc.fontSize(9).font("Helvetica").fillColor(TEXT_MUTED).text("Nagpur, Maharashtra, India  |  +91 7666592371  |  anishbezalwar17@gmail.com", { align: "center" });
doc.moveDown(0.1);

doc.fontSize(9).font("Helvetica-Bold").fillColor(PRIMARY_COLOR);
doc.text("linkedin.com/in/AnishBezalwar", { align: "center", link: "https://linkedin.com/in/AnishBezalwar", continued: true });
doc.text("  |  ", { link: null, continued: true });
doc.text("github.com/Anishbezalwar", { link: "https://github.com/Anishbezalwar" });
doc.moveDown(0.4);

// Helper for section headings
function addSectionHeader(title) {
  doc.fontSize(10).font("Helvetica-Bold").fillColor(PRIMARY_COLOR).text(title.toUpperCase());
  doc.moveDown(0.1);
  doc.lineWidth(0.75).strokeColor(PRIMARY_COLOR).moveTo(40, doc.y).lineTo(555, doc.y).stroke();
  doc.moveDown(0.3);
}

// PROFESSIONAL SUMMARY
addSectionHeader("PROFESSIONAL SUMMARY");
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(
  "MERN Stack Developer with hands-on experience building and deploying full-stack web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Skilled in designing secure RESTful APIs, JWT authentication, and responsive, production-ready interfaces with Tailwind CSS. Strong foundation in DSA, OOP, Operating Systems, Computer Networks, and Software Engineering, with internship exposure across full-stack, mobile, and ethical hacking domains.",
  { align: "justify", lineGap: 2 }
);
doc.moveDown(0.5);

// TECHNICAL SKILLS
addSectionHeader("TECHNICAL SKILLS");
const skills = [
  { label: "Languages", val: "Java, C, JavaScript" },
  { label: "Frontend", val: "React, Next.js, HTML, CSS, Tailwind CSS" },
  { label: "Backend", val: "Node.js, Express.js, RESTful APIs, JWT Authentication" },
  { label: "Database", val: "MongoDB, Mongoose Pipeline, PostgreSQL, MongoDB Compass" },
  { label: "Tools & Platforms", val: "Git, GitHub, Postman" },
  { label: "Core CS Concepts", val: "DSA (C), OOPS (Java), Operating Systems, Computer Networks, Software Engineering" },
];

skills.forEach((s) => {
  doc.fontSize(8.5).font("Helvetica-Bold").fillColor(TEXT_DARK).text(`${s.label}: `, { continued: true });
  doc.font("Helvetica").text(s.val, { lineGap: 1.5 });
});
doc.moveDown(0.5);

// PROJECTS
addSectionHeader("PROJECTS");

// Project 1
doc.fontSize(9.5).font("Helvetica-Bold").fillColor(TEXT_DARK).text("Online Food Ordering Platform — MERN Stack");
doc.fontSize(8.5).font("Helvetica-Oblique").fillColor(TEXT_MUTED).text("Personal Project — Swiggy/Zomato-inspired full-stack ordering platform");
doc.moveDown(0.2);

const p1Bullets = [
  "Architected and built a full-stack food ordering platform end-to-end using React.js, Node.js, Express.js, and MongoDB, covering restaurant discovery, cart management, and order placement.",
  "Implemented secure user authentication and protected routes using JWT, reducing unauthorized access risk across all order and account endpoints.",
  "Designed and deployed RESTful APIs with Express.js and optimized MongoDB queries using indexing and lean queries to improve data throughput.",
  "Built a fully responsive UI with React.js and Tailwind CSS, tested across mobile, tablet, and desktop breakpoints for a consistent cross-device experience.",
  "Structured the codebase using the MVC (Model-View-Controller) architecture pattern, improving maintainability and simplifying onboarding for new modules."
];

p1Bullets.forEach((bullet) => {
  doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(`•  ${bullet}`, { indent: 10, lineGap: 1.5, align: "justify" });
});
doc.moveDown(0.4);

// Project 2
doc.fontSize(9.5).font("Helvetica-Bold").fillColor(TEXT_DARK).text("MusicNext — Music Learning Platform");
doc.fontSize(8.5).font("Helvetica-Oblique").fillColor(TEXT_MUTED).text("Frontend Development — Educational platform with interactive learning tools");
doc.moveDown(0.2);

const p2Bullets = [
  "Developed a feature-rich educational platform with course management and student testimonial modules using React.js.",
  "Built custom frontend animations and interactive components to increase session engagement and improve navigation flow.",
  "Implemented a dark-theme responsive interface, improving visual clarity and accessibility across devices and screen sizes."
];

p2Bullets.forEach((bullet) => {
  doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(`•  ${bullet}`, { indent: 10, lineGap: 1.5, align: "justify" });
});
doc.moveDown(0.5);

// INTERNSHIPS
addSectionHeader("INTERNSHIPS");
const startY = doc.y;
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK);
doc.text("•  Java Full Stack Development", 50, startY);
doc.text("•  Android App Development", 300, startY);
doc.text("•  MERN Stack Development", 50, startY + 12);
doc.text("•  Ethical Hacking", 300, startY + 12);
doc.y = startY + 28;
doc.moveDown(0.5);

// EDUCATION
addSectionHeader("EDUCATION");
doc.fontSize(9.5).font("Helvetica-Bold").fillColor(TEXT_DARK).text("Bachelor of Technology (B.Tech), Computer Science & Engineering", { continued: true });
doc.fontSize(8.5).font("Helvetica-Bold").fillColor(TEXT_MUTED).text("Expected 2028", { align: "right" });
doc.fontSize(8.5).font("Helvetica-Oblique").fillColor(TEXT_MUTED).text("St. Vincent Pallotti College of Engineering & Technology, Nagpur");
doc.moveDown(0.2);

doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text("•  CGPA: 8.00 / 10.00 (Current) — 4th Semester SGPA: 9.2", { indent: 10 });
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text("•  Key Coursework: Data Structures & Algorithms, OOP, Operating Systems, DBMS, Computer Networks, Software Engineering, Web Technologies", { indent: 10, lineGap: 1.5 });
doc.moveDown(0.5);

// CERTIFICATIONS
addSectionHeader("CERTIFICATIONS");
const certY = doc.y;
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK);
doc.text("•  Ethical Hacking", 50, certY);
doc.text("•  Introduction to Generative AI", 300, certY);
doc.y = certY + 16;
doc.moveDown(0.4);

// LANGUAGES
addSectionHeader("LANGUAGES");
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text("English (Fluent) | Hindi (Proficient) | Marathi (Proficient)");

doc.end();
console.log("ANISH_BEZALWAR_RESUME.pdf generated successfully!");
