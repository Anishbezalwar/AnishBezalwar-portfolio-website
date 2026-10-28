export interface ExperienceItem {
  id: string;
  type: "Internship" | "Training";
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
    id: "python-fullstack-intern",
    type: "Internship",
    role: "Python Full Stack Developer Intern",
    organization: "EduSkills Academy",
    duration: "8 Weeks",
    period: "Oct 2025",
    location: "Remote",
    description: "Built REST API endpoints with structured error responses and ORM-based database integration, connected to a responsive client interface.",
    responsibilities: [
      "Built REST API endpoints with structured error responses and reliable HTTP status codes",
      "Integrated database queries using ORM-based database integration for seamless persistence",
      "Connected backend endpoints to a responsive, user-friendly client interface",
    ],
    skills: ["Python", "REST APIs", "ORM", "Database Integration", "Full Stack Development"],
    certificateId: "python-fullstack",
  },
  {
    id: "ethical-hacking-intern",
    type: "Internship",
    role: "Ethical Hacking Intern",
    organization: "EduSkills Academy",
    duration: "8 Weeks",
    period: "2026",
    location: "Remote",
    description: "Practiced vulnerability assessment and penetration testing with Kali Linux, covering OWASP issues such as SQL Injection and XSS.",
    responsibilities: [
      "Practiced vulnerability assessment and web application penetration testing using Kali Linux",
      "Investigated and audited OWASP Top 10 vulnerabilities including SQL Injection and Cross-Site Scripting (XSS)",
      "Executed network diagnostics and security hardening tests on simulated web environments",
    ],
    skills: ["Ethical Hacking", "Kali Linux", "Vulnerability Assessment", "OWASP", "SQL Injection / XSS Mitigation"],
    certificateId: "ethical-hacking",
  },
  {
    id: "java-fullstack-training",
    type: "Training",
    role: "Java Full Stack Development Training",
    organization: "EduSkills Academy",
    duration: "Training Program",
    period: "2025",
    location: "Remote",
    description: "Completed intensive Java Full Stack Development internship training covering OOP concepts, database interaction, and full-stack architecture.",
    responsibilities: [
      "Studied enterprise Java application patterns and modular OOP architectures",
      "Implemented database connectivity and transactional queries",
      "Developed end-to-end full stack concepts with modern design practices",
    ],
    skills: ["Java", "OOP", "DBMS", "Enterprise Architecture"],
    certificateId: "oop-java",
  },
  {
    id: "android-app-training",
    type: "Training",
    role: "Android App Development Training",
    organization: "EduSkills Academy",
    duration: "Training Program",
    period: "2025",
    location: "Remote",
    description: "Completed Android App Development internship training focused on mobile layouts, API consumption, and Android architecture.",
    responsibilities: [
      "Constructed native Android user interfaces and responsive layouts",
      "Connected client mobile interfaces to REST endpoints for data synchronization",
      "Practiced component lifecycles and background task operations",
    ],
    skills: ["Android Studio", "Java", "Mobile UI Design", "REST APIs"],
  },
];

