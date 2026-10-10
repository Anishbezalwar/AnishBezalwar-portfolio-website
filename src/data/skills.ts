export interface SkillItem {
  name: string;
  category: "Languages" | "Frontend" | "Backend" | "Database" | "Tools" | "Core CS";
  experienceYears: string;
  iconName: string;
  description: string;
}

export const skillsData: SkillItem[] = [
  // Languages
  { name: "Java", category: "Languages", experienceYears: "2+ yrs", iconName: "Coffee", description: "Object-oriented development & DSA" },
  { name: "JavaScript", category: "Languages", experienceYears: "2+ yrs", iconName: "Code2", description: "ES6+, Async logic & Modern JS" },
  { name: "TypeScript", category: "Languages", experienceYears: "1.5 yrs", iconName: "FileCode", description: "Static typing, Interfaces & Generics" },

  // Frontend
  { name: "React.js", category: "Frontend", experienceYears: "2 yrs", iconName: "Atom", description: "Hooks, Context API & Components" },
  { name: "Next.js 16", category: "Frontend", experienceYears: "1.5 yrs", iconName: "Zap", description: "App Router, SSR & Server Components" },
  { name: "Tailwind CSS", category: "Frontend", experienceYears: "2 yrs", iconName: "Sparkles", description: "Utility-first design & Responsive UI" },

  // Backend
  { name: "Node.js", category: "Backend", experienceYears: "2 yrs", iconName: "Server", description: "Event-driven runtime & Microservices" },
  { name: "Express.js", category: "Backend", experienceYears: "2 yrs", iconName: "Cpu", description: "REST API routing & Middleware" },
  { name: "RESTful APIs", category: "Backend", experienceYears: "2 yrs", iconName: "Globe", description: "API design, JSON & HTTP protocols" },
  { name: "JWT Auth", category: "Backend", experienceYears: "1.5 yrs", iconName: "Lock", description: "Stateless security & Token auth" },

  // Database
  { name: "MongoDB", category: "Database", experienceYears: "2 yrs", iconName: "Database", description: "NoSQL document storage & Indexing" },
  { name: "Mongoose Pipeline", category: "Database", experienceYears: "1.5 yrs", iconName: "GitBranch", description: "Aggregation & Schema modeling" },
  { name: "PostgreSQL", category: "Database", experienceYears: "1 yr", iconName: "HardDrive", description: "Relational database & SQL queries" },

  // Tools
  { name: "Git", category: "Tools", experienceYears: "2+ yrs", iconName: "GitCommit", description: "Version control & Branch workflows" },
  { name: "GitHub", category: "Tools", experienceYears: "2+ yrs", iconName: "Github", description: "CI/CD actions & Code collaboration" },
  { name: "Postman", category: "Tools", experienceYears: "2 yrs", iconName: "Send", description: "API testing, Collections & Docs" },
  { name: "VS Code", category: "Tools", experienceYears: "3 yrs", iconName: "Monitor", description: "Primary IDE & Custom extensions" },
  { name: "Vercel", category: "Tools", experienceYears: "1.5 yrs", iconName: "Cloud", description: "Cloud hosting & Serverless deploy" },

  // Core CS
  { name: "DSA & Algorithms", category: "Core CS", experienceYears: "2 yrs", iconName: "Binary", description: "Trees, Graphs & Dynamic Programming" },
  { name: "OOP Principles", category: "Core CS", experienceYears: "2 yrs", iconName: "Box", description: "Inheritance, Polymorphism & Abstraction" },
  { name: "Operating Systems", category: "Core CS", experienceYears: "1.5 yrs", iconName: "Activity", description: "Processes, Threads & Memory Mgmt" },
  { name: "Computer Networks", category: "Core CS", experienceYears: "1.5 yrs", iconName: "Wifi", description: "TCP/IP, OSI Layers & HTTP/HTTPS" },
  { name: "Software Engineering", category: "Core CS", experienceYears: "2 yrs", iconName: "Workflow", description: "Agile, SDLC & Clean Code Practices" },
];
