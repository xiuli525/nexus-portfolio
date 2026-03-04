# Nexus Portfolio

A modern, responsive personal portfolio website built with React 19 and the latest frontend best practices.

![React](https://img.shields.io/badge/React-19.2-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-06b6d4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.3-646cff?logo=vite)

## Features

- **6 Full Pages** — Home, Projects, Project Detail, About, Blog, Contact
- **Dark / Light Theme** — Persistent theme switching with Zustand + localStorage
- **Responsive Design** — Mobile-first layout with hamburger menu navigation
- **Animated UI** — Smooth page transitions and scroll animations via Framer Motion
- **Form Validation** — Contact form with react-hook-form + Zod schema validation
- **Project Filtering** — Filter projects by category (Frontend / Backend / Fullstack / Design)
- **Glassmorphism Navbar** — Frosted glass effect header with scroll-aware visibility

## Tech Stack

| Category   | Technology                        |
| ---------- | --------------------------------- |
| Framework  | React 19 + TypeScript 5.9         |
| Build Tool | Vite 7.3                          |
| Routing    | React Router DOM 7                |
| Styling    | Tailwind CSS 4 (CSS-first config) |
| Animation  | Framer Motion 12                  |
| State      | Zustand 5                         |
| Forms      | react-hook-form + Zod 4           |
| Icons      | Lucide React                      |
| Utilities  | clsx + tailwind-merge             |

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout wrapper
│   └── ui/              # Button, Card, Badge, Input, Textarea, SectionHeading
├── pages/               # Home, Projects, ProjectDetail, About, Blog, Contact
├── data/                # Static data (projects, blog posts, skills)
├── stores/              # Zustand theme store
├── lib/                 # Utility functions (cn helper)
├── App.tsx              # Router configuration
├── main.tsx             # Entry point
└── index.css            # Tailwind CSS v4 theme + custom properties
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/) (recommended)

### Install & Run

```bash
# Clone the repository
git clone https://github.com/xiuli525/nexus-portfolio.git
cd nexus-portfolio

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The dev server starts at **http://localhost:5173/**.

## Pages Overview

| Route             | Page           | Description                                           |
| ----------------- | -------------- | ----------------------------------------------------- |
| `/`               | Home           | Hero section, featured projects, tech stack grid      |
| `/projects`       | Projects       | All projects with category filtering                  |
| `/projects/:slug` | Project Detail | Individual project with description and links         |
| `/about`          | About          | Personal intro, skills (3 groups), work timeline      |
| `/blog`           | Blog           | Article cards with tags, dates, reading time          |
| `/contact`        | Contact        | Contact info + validated form (Zod + react-hook-form) |

## License

MIT
