import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Tag } from "lucide-react";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="container flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-4xl font-bold">Project Not Found</h2>
        <p className="text-muted-foreground">
          The project you are looking for does not exist.
        </p>
        <Link to="/projects">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-24 px-4 sm:px-6 lg:px-8">
      <Link to="/projects">
        <Button variant="ghost" className="mb-8 gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Button>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className={`aspect-video w-full rounded-xl ${project.image} mb-8`}
        />

        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold">{project.title}</h1>
            <p className="text-lg text-muted-foreground">
              {project.longDescription}
            </p>
          </div>

          <div className="space-y-6 rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Tag className="h-5 w-5" /> Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <Button className="w-full gap-2">
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </Button>
              </a>
              <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                <Button variant="outline" className="w-full gap-2">
                  <Github className="h-4 w-4" /> Source Code
                </Button>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
