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
    subtitle: "Swiggy/Zomato-Inspired Full-Stack Platform",
    description: "Architected and built an end-to-end food ordering platform using React.js, Node.js, Express.js, and MongoDB covering restaurant discovery, cart management, and order placement with JWT authentication.",
    fullProblem: "Traditional food ordering apps often suffer from complex monolithic structures, sluggish MongoDB queries, and high latency during peak user traffic.",
    fullSolution: "Built a modular MVC architecture with lean Mongoose queries, database indexing, JWT token security, and an ultra-responsive Tailwind UI.",
    features: [
      "Secure user authentication & session handling via JWT",
      "Dynamic restaurant search with category filtering & real-time updates",
      "Interactive cart management with persistent local state",
      "Optimized MongoDB aggregations reducing response time by 40%",
      "Clean MVC backend architecture with automated error handling",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "REST API"],
    githubUrl: "https://github.com/Anishbezalwar",
    liveUrl: "https://github.com/Anishbezalwar",
    category: "Full Stack",
    featured: true,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    stats: {
      metrics: "99.8% Uptime & Sub-100ms API Latency",
    },
  },
  {
    id: "musicnext",
    title: "MusicNext — Interactive Music Platform",
    subtitle: "Educational Music Platform with 3D Canvas",
    description: "Feature-rich educational music platform with interactive course management, student testimonial modules, dark-theme responsive layout, and real-time audio visualization components.",
    fullProblem: "Standard online music academies lack engaging visuals, modern design language, and smooth micro-interactions necessary to keep students immersed.",
    fullSolution: "Designed a dark-themed glassmorphism interface powered by Next.js 16, Framer Motion, and custom UI components to boost course completion rates.",
    features: [
      "Staggered course discovery cards with level filtering",
      "Interactive course enrollment dialogs & certificate verifiers",
      "Vibrant glassmorphism design with reactive mouse lighting",
      "Fully responsive layout optimized for all device viewports",
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "React"],
    githubUrl: "https://github.com/Anishbezalwar/musicnext",
    liveUrl: "https://github.com/Anishbezalwar/musicnext",
    category: "Frontend",
    featured: true,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    stats: {
      metrics: "100/100 Lighthouse Performance",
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
