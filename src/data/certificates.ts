export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  skillsGained: string[];
  description: string;
  verifyUrl: string;
  previewType: "image" | "pdf";
  imagePreview?: string;
  pdfUrl?: string;
}

export const certificatesData: CertificateItem[] = [
  {
    id: "ethical-hacking",
    title: "Ethical Hacking Internship Certificate",
    issuer: "EduSkills Academy & ISO Certified",
    issueDate: "July 2026",
    credentialId: "GLTY2026M074294 / Student ID: 778544",
    skillsGained: ["Ethical Hacking", "Kali Linux", "Vulnerability Assessment", "Penetration Testing", "Network Security"],
    description: "8-Week intensive program covering security fundamentals, social engineering prevention, malware analysis, networking essentials, and Kali Linux penetration testing.",
    verifyUrl: "https://eduskillsfoundation.org",
    previewType: "pdf",
    pdfUrl: "/api/certificate/ethical-hacking",
    imagePreview: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "python-fullstack",
    title: "Python Full Stack Completion Certificate",
    issuer: "EduSkills Academy",
    issueDate: "8 October 2025",
    credentialId: "e0fd282557c9378e456ae9a32d6adc6",
    skillsGained: ["Python", "Django/Flask", "REST APIs", "Full Stack Development", "Database Integration"],
    description: "Comprehensive certification demonstrating industry-relevant full stack Python mastery and backend application design.",
    verifyUrl: "https://eduskillsfoundation.org",
    previewType: "image",
    pdfUrl: "/api/certificate/python-fullstack",
    imagePreview: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "oop-java",
    title: "Object Oriented Programming (Java)",
    issuer: "CodeTantra & St. Vincent Pallotti College",
    issueDate: "May 8, 2026",
    credentialId: "CT1678-vgtJbHP-ctk",
    skillsGained: ["Java", "OOP Principles", "Inheritance", "Polymorphism", "Abstraction", "Encapsulation"],
    description: "Official academic course completion certificate (24CE403T - IV Sem) certifying deep proficiency in Java Object-Oriented Programming.",
    verifyUrl: "https://stvincentngp.codetantra.com/cert/certificate.jsp?certId=CT1678-vgtJbHP-ctk",
    previewType: "pdf",
    pdfUrl: "/api/certificate/oop-java",
    imagePreview: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    issuer: "CodeTantra & St. Vincent Pallotti College",
    issueDate: "May 8, 2026",
    credentialId: "CT1678-vgtJbHP-crU",
    skillsGained: ["DBMS", "SQL Queries", "Normalization", "Relational Algebra", "Indexing", "Transactions"],
    description: "Official course completion certificate (24CE402T - IV Sem) certifying core mastery of database architecture and query optimization.",
    verifyUrl: "https://stvincentngp.codetantra.com/cert/certificate.jsp?certId=CT1678-vgtJbHP-crU",
    previewType: "pdf",
    pdfUrl: "/api/certificate/dbms",
    imagePreview: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "gen-ai",
    title: "Introduction to Generative AI",
    issuer: "EduSkills / Google Cloud",
    issueDate: "2025",
    credentialId: "GENAI-2025-BEZALWAR",
    skillsGained: ["Generative AI", "LLM Foundations", "Prompt Engineering", "Neural Networks"],
    description: "Foundation certification covering Large Language Models, generative image/text synthesis, and AI application workflows.",
    verifyUrl: "https://eduskillsfoundation.org",
    previewType: "image",
    pdfUrl: "/api/certificate/gen-ai",
    imagePreview: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80",
  },
];
