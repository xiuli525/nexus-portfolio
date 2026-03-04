import { motion } from "framer-motion";
import {
  ArrowRight,
  Code,
  Database,
  Layout,
  Server,
  Smartphone,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export const Home = () => {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="flex flex-col">
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-4 text-center md:px-6">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background opacity-50 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <h1 className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl">
            Building Digital <br className="hidden sm:inline" />
            <span className="text-primary">Experiences</span>
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
            Full-stack developer crafting elegant solutions with modern
            technologies. Turning complex problems into simple, beautiful
            interfaces.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/projects">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                View Projects <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Get in Touch
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container">
          <SectionHeading
            title="Featured Projects"
            subtitle="A selection of my recent work and experiments."
          />
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {featuredProjects.map((project) => (
              <motion.div key={project.slug} variants={itemVariants}>
                <Link to={`/projects/${project.slug}`}>
                  <Card className="h-full overflow-hidden group cursor-pointer">
                    <div
                      className={`aspect-video w-full ${project.image} transition-transform duration-500 group-hover:scale-105`}
                    />
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-12 text-center">
            <Link to="/projects">
              <Button variant="ghost" className="gap-2">
                View All Projects <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <SectionHeading
            title="Tech Stack"
            subtitle="The tools and technologies I use to build."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6"
          >
            {[
              { icon: Layout, label: "Frontend", desc: "React, Vue, Tailwind" },
              { icon: Server, label: "Backend", desc: "Node.js, Go, Rust" },
              { icon: Database, label: "Database", desc: "PostgreSQL, Redis" },
              { icon: Globe, label: "DevOps", desc: "Docker, AWS, CI/CD" },
              { icon: Smartphone, label: "Mobile", desc: "React Native, Expo" },
              {
                icon: Code,
                label: "Architecture",
                desc: "Microservices, System Design",
              },
            ].map((skill, index) => (
              <Card
                key={index}
                className="flex flex-col items-center justify-center p-6 text-center hover:bg-muted/50 transition-colors"
              >
                <skill.icon className="h-10 w-10 mb-4 text-primary" />
                <h3 className="font-semibold mb-1">{skill.label}</h3>
                <p className="text-xs text-muted-foreground">{skill.desc}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};
