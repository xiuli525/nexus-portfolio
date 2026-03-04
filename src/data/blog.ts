export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    title: "The Future of Frontend Architecture",
    excerpt:
      "Exploring how server components and edge computing are reshaping web development.",
    date: "March 15, 2026",
    readingTime: "5 min read",
    category: "Architecture",
  },
  {
    title: "Mastering CSS Grid and Subgrid",
    excerpt:
      "A deep dive into advanced layout techniques for modern web design.",
    date: "March 10, 2026",
    readingTime: "8 min read",
    category: "CSS",
  },
  {
    title: "Building Scalable Node.js Microservices",
    excerpt:
      "Best practices for designing and deploying resilient backend services.",
    date: "February 28, 2026",
    readingTime: "10 min read",
    category: "Backend",
  },
  {
    title: "Accessibility First Design",
    excerpt:
      "Why accessibility should be a core part of your design process, not an afterthought.",
    date: "February 15, 2026",
    readingTime: "6 min read",
    category: "Design",
  },
  {
    title: "Rust for JavaScript Developers",
    excerpt:
      "An introduction to Rust concepts for developers coming from a JS background.",
    date: "January 30, 2026",
    readingTime: "12 min read",
    category: "Rust",
  },
];
