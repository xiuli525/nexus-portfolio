export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: "frontend" | "backend" | "fullstack" | "design";
  tags: string[];
  image: string;
  liveUrl: string;
  sourceUrl: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "cloudsync-dashboard",
    title: "CloudSync Dashboard",
    description:
      "A real-time cloud resource monitoring dashboard with predictive analytics.",
    longDescription:
      "CloudSync Dashboard is a comprehensive solution for monitoring cloud infrastructure. It integrates with AWS, Azure, and GCP to provide a unified view of all resources. Key features include real-time metrics, cost analysis, and AI-driven anomaly detection.",
    category: "frontend",
    tags: ["React", "TypeScript", "Recharts", "Tailwind CSS"],
    image: "bg-gradient-to-br from-blue-500 to-indigo-600",
    liveUrl: "#",
    sourceUrl: "#",
    featured: true,
  },
  {
    slug: "neural-api-gateway",
    title: "Neural API Gateway",
    description:
      "High-performance API gateway with built-in rate limiting and analytics.",
    longDescription:
      "A scalable API gateway built with Node.js and Redis. It handles authentication, rate limiting, and request transformation. The system is designed to handle high throughput with low latency.",
    category: "backend",
    tags: ["Node.js", "Redis", "Docker", "K6"],
    image: "bg-gradient-to-br from-purple-500 to-pink-600",
    liveUrl: "#",
    sourceUrl: "#",
    featured: true,
  },
  {
    slug: "pixel-studio",
    title: "Pixel Studio",
    description: "Browser-based image editing tool with WebGL acceleration.",
    longDescription:
      "Pixel Studio brings desktop-class image editing to the browser. Utilizing WebGL for hardware acceleration, it supports layers, filters, and real-time effects.",
    category: "fullstack",
    tags: ["WebGL", "Rust", "WebAssembly", "React"],
    image: "bg-gradient-to-br from-orange-400 to-red-500",
    liveUrl: "#",
    sourceUrl: "#",
    featured: true,
  },
  {
    slug: "nexus-design-system",
    title: "Nexus Design System",
    description: "A comprehensive design system for enterprise applications.",
    longDescription:
      "A complete design system including Figma components, React implementation, and comprehensive documentation. Focused on accessibility and developer experience.",
    category: "design",
    tags: ["Figma", "Storybook", "Accessibility", "Tokens"],
    image: "bg-gradient-to-br from-emerald-400 to-teal-600",
    liveUrl: "#",
    sourceUrl: "#",
    featured: false,
  },
  {
    slug: "fintech-core",
    title: "FinTech Core",
    description:
      "Secure banking infrastructure handling millions of transactions.",
    longDescription:
      "Core banking backend system built with microservices architecture. Features include ACID compliance, event sourcing, and rigorous security auditing.",
    category: "backend",
    tags: ["Go", "PostgreSQL", "Kafka", "gRPC"],
    image: "bg-gradient-to-br from-slate-600 to-slate-800",
    liveUrl: "#",
    sourceUrl: "#",
    featured: false,
  },
  {
    slug: "eco-tracker",
    title: "Eco Tracker",
    description:
      "Mobile-first application for tracking personal carbon footprint.",
    longDescription:
      "A cross-platform mobile application that helps users track and reduce their carbon footprint. Features gamification elements and social sharing.",
    category: "fullstack",
    tags: ["React Native", "Firebase", "Expo"],
    image: "bg-gradient-to-br from-green-400 to-lime-500",
    liveUrl: "#",
    sourceUrl: "#",
    featured: false,
  },
];
