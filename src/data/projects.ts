export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullProblem: string;
  fullSolution: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  category: "Full Stack" | "Frontend" | "Backend" | "Security";
  featured: boolean;
  image: string;
  stats: {
    stars?: number;
    forks?: number;
    metrics?: string;
  };
}

export const projectsData: ProjectItem[] = [
  {
    id: "online-food-ordering",
    title: "Online Food Ordering Platform",
    subtitle: "React.js, Node.js, Express.js, MongoDB, Tailwind CSS, JWT",
    description: "Built a full-stack food ordering application covering restaurant discovery, cart management, and order placement with a React.js frontend and Node.js/Express.js backend.",
    fullProblem: "Traditional food ordering apps often suffer from complex monolithic structures, sluggish MongoDB queries, and high latency during peak user traffic.",
    fullSolution: "Built a modular MVC architecture with lean Mongoose queries, database indexing, JWT token security, and a responsive Tailwind CSS interface tested across mobile, tablet, and desktop breakpoints.",
    features: [
      "Built a full-stack food ordering application covering restaurant discovery, cart management, and order placement with a React.js frontend and Node.js/Express.js backend.",
      "Implemented JWT authentication and protected routes to secure order and account endpoints.",
      "Designed RESTful APIs using the MVC pattern and optimized MongoDB queries with indexing and lean queries.",
      "Developed a responsive Tailwind CSS interface tested across mobile, tablet, and desktop breakpoints.",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "RESTful APIs", "MVC"],
    githubUrl: "https://github.com/Anishbezalwar",
    liveUrl: "https://github.com/Anishbezalwar",
    category: "Full Stack",
    featured: true,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    stats: {
      metrics: "Indexed Queries & MVC REST Architecture",
    },
  },
  {
    id: "musicnext",
    title: "MusicNext – Music Learning Platform",
    subtitle: "Next.js, TypeScript, Tailwind CSS, Framer Motion",
    description: "Built an educational music platform in Next.js and TypeScript with course management and student testimonial modules.",
    fullProblem: "Standard online music platforms lack engaging visuals, modern design language, and smooth micro-interactions necessary to keep students immersed.",
    fullSolution: "Designed a dark-theme, responsive layout with Tailwind CSS for mobile, tablet, and desktop screens, with animated UI components using Framer Motion.",
    features: [
      "Built an educational music platform in Next.js and TypeScript with course management and student testimonial modules.",
      "Implemented animated, interactive UI components with Framer Motion to improve navigation flow.",
      "Designed a dark-theme, responsive layout with Tailwind CSS for mobile, tablet, and desktop screens.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React.js"],
    githubUrl: "https://github.com/Anishbezalwar/musicnext",
    liveUrl: "https://github.com/Anishbezalwar/musicnext",
    category: "Frontend",
    featured: true,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    stats: {
      metrics: "Next.js App Router & Framer Motion UI",
    },
  },
  {
    id: "ethical-hacking-scanner",
    title: "Vulnerability Assessment Toolkit",
    subtitle: "Penetration Testing & Web Vulnerability Suite",
    description: "Hands-on vulnerability scanner and penetration testing utility built during EduSkills Ethical Hacking internship utilizing Kali Linux security tools.",
    fullProblem: "Web applications frequently succumb to unpatched OWASP Top 10 vulnerabilities like SQL Injection and Cross-Site Scripting (XSS).",
    fullSolution: "Developed automated security audit scripts to assess endpoint vulnerability and generate detailed PDF diagnostic reports.",
    features: [
      "Automated HTTP header audit and SSL/TLS configuration checker",
      "Network port scanning integration with Nmap/Kali Linux API",
      "Interactive threat severity heatmap and remediation guidelines",
    ],
    techStack: ["Python", "Kali Linux", "Bash", "Ethical Hacking", "Networking"],
    githubUrl: "https://github.com/Anishbezalwar",
    liveUrl: "https://github.com/Anishbezalwar",
    category: "Security",
    featured: true,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    stats: {
      metrics: "Audited 50+ Simulated Endpoints",
    },
  },
];
