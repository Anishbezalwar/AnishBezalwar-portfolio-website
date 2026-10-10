export interface ExperienceItem {
  id: string;
  type: "Internship" | "Academic" | "Project";
  role: string;
  organization: string;
  duration: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  certificateId?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: "ethical-hacking-intern",
    type: "Internship",
    role: "Ethical Hacking Intern",
    organization: "EduSkills Academy (ISO 20000:2018 Certified)",
    duration: "8 Weeks",
    period: "2026",
    location: "Remote / Nagpur, India",
    description: "Hands-on penetration testing and security evaluation program using Kali Linux and vulnerability scanners.",
    responsibilities: [
      "Conducted weekly vulnerability assessments across web applications and network configurations",
      "Identified and mitigated common OWASP vulnerabilities including SQL Injection and XSS",
      "Performed hands-on penetration testing with Kali Linux tools and documented diagnostic reports",
    ],
    skills: ["Ethical Hacking", "Kali Linux", "Vulnerability Assessment", "Penetration Testing", "Network Security"],
    certificateId: "ethical-hacking",
  },
  {
    id: "python-fullstack-intern",
    type: "Internship",
    role: "Python Full Stack Developer Intern",
    organization: "EduSkills Academy",
    duration: "8 Weeks",
    period: "Oct 2025",
    location: "Remote / Nagpur, India",
    description: "Built scalable backend services and responsive frontends using Python, REST APIs, and database engines.",
    responsibilities: [
      "Engineered backend RESTful endpoints with structured error responses",
      "Integrated database queries with ORM mapping for clean data persistence",
      "Built responsive client interface templates connected to Python endpoints",
    ],
    skills: ["Python", "Full Stack Development", "REST APIs", "SQL / ORM"],
    certificateId: "python-fullstack",
  },
  {
    id: "mern-stack-intern",
    type: "Internship",
    role: "MERN Stack Developer Intern",
    organization: "Self-Directed / Industry Mentorship",
    duration: "12 Weeks",
    period: "2025 - 2026",
    location: "Nagpur, India",
    description: "Deep dive into full-stack JavaScript architecture, JWT security, and MongoDB schema design.",
    responsibilities: [
      "Built full-stack food ordering and educational web applications end-to-end",
      "Configured JWT access tokens and HTTP-only cookie authentication",
      "Optimized query performance using MongoDB indexing and aggregation pipelines",
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
  },
  {
    id: "android-dev-intern",
    type: "Internship",
    role: "Android App Development Intern",
    organization: "EduSkills Academy",
    duration: "6 Weeks",
    period: "2025",
    location: "Remote",
    description: "Mobile application development with Java/Kotlin, XML layouts, and API integration.",
    responsibilities: [
      "Designed responsive XML layout structures for mobile viewports",
      "Integrated background thread operations for smooth UI rendering",
    ],
    skills: ["Android Studio", "Java", "Mobile Dev", "XML Layouts"],
  },
  {
    id: "java-fullstack-intern",
    type: "Internship",
    role: "Java Full Stack Developer Intern",
    organization: "Academic Training / EduSkills",
    duration: "8 Weeks",
    period: "2025",
    location: "Nagpur, India",
    description: "Core Java OOP principles, JDBC database connectivity, and full-stack enterprise patterns.",
    responsibilities: [
      "Developed object-oriented Java modules following clean code principles",
      "Implemented database connection pools and transactional queries",
    ],
    skills: ["Java", "OOP", "JDBC", "Data Structures"],
    certificateId: "oop-java",
  },
];
