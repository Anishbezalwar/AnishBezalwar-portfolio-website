const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const doc = new PDFDocument({ size: "A4", margin: 38 });
const outputPath = path.join(__dirname, "../public/ANISH_BEZALWAR_RESUME.pdf");

doc.pipe(fs.createWriteStream(outputPath));

// Colors
const PRIMARY_COLOR = "#1e3a8a"; // Deep Navy Blue
const TEXT_DARK = "#111827"; // Dark slate
const TEXT_MUTED = "#374151"; // Charcoal body
const LINK_COLOR = "#1d4ed8"; // Professional link blue
const LINE_COLOR = "#1e3a8a"; // Section rule line

// HEADER
doc.font("Helvetica-Bold").fontSize(20).fillColor(PRIMARY_COLOR).text("ANISH BEZALWAR", { align: "center" });
doc.moveDown(0.18);

doc.font("Helvetica-Bold").fontSize(10).fillColor(TEXT_DARK).text("Full-Stack Engineer | MERN Stack & Next.js Developer", { align: "center" });
doc.moveDown(0.18);

doc.font("Helvetica").fontSize(8.5).fillColor(TEXT_MUTED).text("Nagpur, Maharashtra, India | +91 7666592371 | anishbezalwar17@gmail.com", { align: "center" });
doc.moveDown(0.12);

// Clickable Links Line
doc.font("Helvetica-Bold").fontSize(8.5).fillColor(LINK_COLOR);
doc.text("linkedin.com/in/anishbezalwar", {
  align: "center",
  link: "https://www.linkedin.com/in/anishbezalwar",
  continued: true,
});
doc.font("Helvetica").fillColor(TEXT_MUTED).text(" | ", { link: null, continued: true });
doc.font("Helvetica-Bold").fillColor(LINK_COLOR).text("github.com/Anishbezalwar", {
  link: "https://github.com/Anishbezalwar",
  continued: true,
});
doc.font("Helvetica").fillColor(TEXT_MUTED).text(" | ", { link: null, continued: true });
doc.font("Helvetica-Bold").fillColor(LINK_COLOR).text("anish-bezalwar-portfolio-website.vercel.app", {
  link: "https://anish-bezalwar-portfolio-website.vercel.app",
});
doc.moveDown(0.35);

// Helper for section headings
function addSectionHeader(title) {
  doc.fontSize(9.5).font("Helvetica-Bold").fillColor(PRIMARY_COLOR).text(title.toUpperCase());
  doc.moveDown(0.1);
  doc.lineWidth(0.75).strokeColor(LINE_COLOR).moveTo(38, doc.y).lineTo(557, doc.y).stroke();
  doc.moveDown(0.28);
}

// 1. PROFESSIONAL SUMMARY
addSectionHeader("PROFESSIONAL SUMMARY");
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(
  "B.Tech Computer Science & Engineering student (expected 2028) building full-stack web applications with React.js, Next.js, Node.js, Express.js, and MongoDB. Implemented JWT-secured REST APIs, MongoDB indexing, and responsive Tailwind CSS interfaces across two projects. Solid foundation in DSA, OOP, DBMS, and Operating Systems, with internship training in full-stack development and ethical hacking. Seeking a Full-Stack Engineer role in the MERN and Next.js ecosystem.",
  { align: "justify", lineGap: 1.8 }
);
doc.moveDown(0.4);

// 2. TECHNICAL SKILLS
addSectionHeader("TECHNICAL SKILLS");
const skillsList = [
  { label: "Languages", val: "JavaScript (ES6+), TypeScript, Java, C" },
  { label: "Frontend", val: "React.js, Next.js, HTML5, CSS3, Tailwind CSS, Framer Motion" },
  { label: "Backend", val: "Node.js, Express.js, RESTful APIs, JWT Authentication, MVC Architecture" },
  { label: "Databases", val: "MongoDB, Mongoose (schema modeling, aggregation), PostgreSQL" },
  { label: "Tools", val: "Git, GitHub, Postman, Vercel, VS Code" },
  { label: "CS Fundamentals", val: "Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks" },
];

skillsList.forEach((s) => {
  doc.fontSize(8.5).font("Helvetica-Bold").fillColor(TEXT_DARK).text(`${s.label}: `, { continued: true });
  doc.font("Helvetica").text(s.val, { lineGap: 1.4 });
});
doc.moveDown(0.4);

// 3. PROJECTS
addSectionHeader("PROJECTS");

// Project 1
doc.fontSize(9).font("Helvetica-Bold").fillColor(TEXT_DARK).text("Online Food Ordering Platform ", { continued: true });
doc.font("Helvetica").text("| React.js, Node.js, Express.js, MongoDB, Tailwind CSS, JWT");
doc.moveDown(0.15);

const p1Bullets = [
  "Built a full-stack food ordering application covering restaurant discovery, cart management, and order placement with a React.js frontend and Node.js/Express.js backend.",
  "Implemented JWT authentication and protected routes to secure order and account endpoints.",
  "Designed RESTful APIs using the MVC pattern and optimized MongoDB queries with indexing and lean queries.",
  "Developed a responsive Tailwind CSS interface tested across mobile, tablet, and desktop breakpoints.",
];

p1Bullets.forEach((bullet) => {
  doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(`•  ${bullet}`, { indent: 8, lineGap: 1.4, align: "justify" });
});
doc.moveDown(0.35);

// Project 2
doc.fontSize(9).font("Helvetica-Bold").fillColor(TEXT_DARK).text("MusicNext – Music Learning Platform ", { continued: true });
doc.font("Helvetica").text("| Next.js, TypeScript, Tailwind CSS, Framer Motion | ", { continued: true });
doc.font("Helvetica-Bold").fillColor(LINK_COLOR).text("GitHub", { link: "https://github.com/Anishbezalwar/musicnext" });
doc.moveDown(0.15);

const p2Bullets = [
  "Built an educational music platform in Next.js and TypeScript with course management and student testimonial modules.",
  "Implemented animated, interactive UI components with Framer Motion to improve navigation flow.",
  "Designed a dark-theme, responsive layout with Tailwind CSS for mobile, tablet, and desktop screens.",
];

p2Bullets.forEach((bullet) => {
  doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(`•  ${bullet}`, { indent: 8, lineGap: 1.4, align: "justify" });
});
doc.moveDown(0.4);

// 4. INTERNSHIPS & TRAINING
addSectionHeader("INTERNSHIPS & TRAINING");

// Python Full Stack Intern
doc.fontSize(9).font("Helvetica-Bold").fillColor(TEXT_DARK).text("Python Full Stack Developer Intern ", { continued: true });
doc.font("Helvetica").text("| EduSkills Academy (Remote) | Oct 2025 (8 weeks)");
doc.moveDown(0.15);
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(
  "•  Built REST API endpoints with structured error responses and ORM-based database integration, connected to a responsive client interface.",
  { indent: 8, lineGap: 1.4, align: "justify" }
);
doc.moveDown(0.3);

// Ethical Hacking Intern
doc.fontSize(9).font("Helvetica-Bold").fillColor(TEXT_DARK).text("Ethical Hacking Intern ", { continued: true });
doc.font("Helvetica").text("| EduSkills Academy (Remote) | 2026 (8 weeks)");
doc.moveDown(0.15);
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(
  "•  Practiced vulnerability assessment and penetration testing with Kali Linux, covering OWASP issues such as SQL Injection and XSS.",
  { indent: 8, lineGap: 1.4, align: "justify" }
);
doc.moveDown(0.2);

doc.fontSize(8.5).font("Helvetica-Oblique").fillColor(TEXT_MUTED).text(
  "Also completed Java Full Stack Development and Android App Development internship training (EduSkills, 2025).",
  { indent: 8, lineGap: 1.4 }
);
doc.moveDown(0.4);

// 5. EDUCATION
addSectionHeader("EDUCATION");
doc.fontSize(9).font("Helvetica-Bold").fillColor(TEXT_DARK).text(
  "Bachelor of Technology (B.Tech), Computer Science & Engineering ",
  { continued: true }
);
doc.font("Helvetica").text("| 2024 – 2028 (Expected)");
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_MUTED).text("St. Vincent Pallotti College of Engineering & Technology, Nagpur, Maharashtra");
doc.moveDown(0.15);
doc.fontSize(8.5).font("Helvetica-Bold").fillColor(TEXT_DARK).text(
  "CGPA: 8.00 / 10.00 (current) ",
  { continued: true }
);
doc.font("Helvetica-Bold").fillColor(PRIMARY_COLOR).text("| Semester 4 SGPA: 9.2");
doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(
  "Coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Software Engineering, Web Technologies",
  { lineGap: 1.4 }
);
doc.moveDown(0.4);

// 6. CERTIFICATIONS
addSectionHeader("CERTIFICATIONS");
const certs = [
  "Object-Oriented Programming (Java) – CodeTantra, May 2026",
  "Database Management Systems – CodeTantra, May 2026",
  "Python Full Stack Completion Certificate – EduSkills Academy, Oct 2025",
  "Introduction to Generative AI – EduSkills, 2025",
];

certs.forEach((c) => {
  doc.fontSize(8.5).font("Helvetica").fillColor(TEXT_DARK).text(`•  ${c}`, { indent: 8, lineGap: 1.4 });
});

doc.end();
console.log("New verified resume generated successfully at:", outputPath);
