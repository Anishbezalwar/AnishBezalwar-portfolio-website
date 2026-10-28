export interface SkillItem {
  name: string;
  category: "Languages" | "Frontend" | "Backend" | "Databases" | "Tools" | "CS Fundamentals";
  experienceYears: string;
  iconName: string;
  description: string;
}

export const skillsData: SkillItem[] = [
  // Languages
  { name: "JavaScript (ES6+)", category: "Languages", experienceYears: "2+ yrs", iconName: "Code2", description: "Modern ES6+, async/await & DOM" },
  { name: "TypeScript", category: "Languages", experienceYears: "1.5 yrs", iconName: "FileCode", description: "Static typing, interfaces & type safety" },
  { name: "Java", category: "Languages", experienceYears: "2+ yrs", iconName: "Coffee", description: "Object-oriented programming & DSA" },
  { name: "C", category: "Languages", experienceYears: "2 yrs", iconName: "Binary", description: "Memory management & core algorithms" },

  // Frontend
  { name: "React.js", category: "Frontend", experienceYears: "2 yrs", iconName: "Atom", description: "Hooks, state management & reusable components" },
  { name: "Next.js", category: "Frontend", experienceYears: "1.5 yrs", iconName: "Zap", description: "App Router, SSR & performance optimization" },
  { name: "HTML5", category: "Frontend", experienceYears: "2+ yrs", iconName: "Globe", description: "Semantic structure & modern web standards" },
  { name: "CSS3", category: "Frontend", experienceYears: "2+ yrs", iconName: "Sparkles", description: "Flexbox, Grid, keyframes & animations" },
  { name: "Tailwind CSS", category: "Frontend", experienceYears: "2 yrs", iconName: "Sparkles", description: "Utility-first responsive layouts" },
  { name: "Framer Motion", category: "Frontend", experienceYears: "1.5 yrs", iconName: "Activity", description: "Interactive micro-interactions & fluid animations" },

  // Backend
  { name: "Node.js", category: "Backend", experienceYears: "2 yrs", iconName: "Server", description: "Event-driven runtime & asynchronous backend logic" },
  { name: "Express.js", category: "Backend", experienceYears: "2 yrs", iconName: "Cpu", description: "REST API routing, middleware & error handling" },
  { name: "RESTful APIs", category: "Backend", experienceYears: "2 yrs", iconName: "Globe", description: "REST architecture, HTTP protocols & status codes" },
  { name: "JWT Authentication", category: "Backend", experienceYears: "1.5 yrs", iconName: "Lock", description: "Stateless security, token signing & protected routes" },
  { name: "MVC Architecture", category: "Backend", experienceYears: "1.5 yrs", iconName: "Workflow", description: "Modular code organization & separation of concerns" },

  // Databases
  { name: "MongoDB", category: "Databases", experienceYears: "2 yrs", iconName: "Database", description: "NoSQL document modeling, indexing & performance" },
  { name: "Mongoose", category: "Databases", experienceYears: "1.5 yrs", iconName: "GitBranch", description: "Schema modeling, aggregation & lean queries" },
  { name: "PostgreSQL", category: "Databases", experienceYears: "1 yr", iconName: "HardDrive", description: "Relational database management & SQL queries" },

  // Tools
  { name: "Git", category: "Tools", experienceYears: "2+ yrs", iconName: "GitCommit", description: "Distributed version control & branch workflows" },
  { name: "GitHub", category: "Tools", experienceYears: "2+ yrs", iconName: "Github", description: "Repository hosting, PRs & code collaboration" },
  { name: "Postman", category: "Tools", experienceYears: "2 yrs", iconName: "Send", description: "API testing, collections & endpoint validation" },
  { name: "Vercel", category: "Tools", experienceYears: "1.5 yrs", iconName: "Cloud", description: "CI/CD cloud deployment & edge hosting" },
  { name: "VS Code", category: "Tools", experienceYears: "3 yrs", iconName: "Monitor", description: "Primary IDE, debugging & developer tooling" },

  // CS Fundamentals
  { name: "Data Structures & Algorithms", category: "CS Fundamentals", experienceYears: "2 yrs", iconName: "Binary", description: "Problem solving, algorithmic efficiency & analysis" },
  { name: "OOP", category: "CS Fundamentals", experienceYears: "2 yrs", iconName: "Box", description: "Encapsulation, inheritance, polymorphism & abstraction" },
  { name: "DBMS", category: "CS Fundamentals", experienceYears: "2 yrs", iconName: "Database", description: "Relational algebra, normalization & ACID properties" },
  { name: "Operating Systems", category: "CS Fundamentals", experienceYears: "1.5 yrs", iconName: "Activity", description: "Processes, threads, synchronization & memory management" },
  { name: "Computer Networks", category: "CS Fundamentals", experienceYears: "1.5 yrs", iconName: "Wifi", description: "TCP/IP, HTTP/HTTPS & network layers" },
];

