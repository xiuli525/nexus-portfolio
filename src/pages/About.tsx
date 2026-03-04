import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const About = () => {
  return (
    <div className="container py-24 px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="About Me"
        subtitle="A little bit about who I am and what I do."
      />

      <div className="grid gap-12 md:grid-cols-2 lg:gap-24 mb-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="aspect-square w-full max-w-md mx-auto rounded-full bg-gradient-to-tr from-primary to-secondary mb-8 shadow-2xl" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-center space-y-6"
        >
          <h3 className="text-2xl font-bold">My Journey</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I started my coding journey 5 years ago, fascinated by how lines of
            code could create interactive experiences. Since then, I've worked
            with startups and established companies to build scalable web
            applications.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I specialize in the React ecosystem, but I'm always exploring new
            technologies like Rust and WebAssembly. When I'm not coding, you can
            find me hiking, reading sci-fi novels, or experimenting with digital
            art.
          </p>
        </motion.div>
      </div>

      <SectionHeading title="Skills & Technologies" className="mb-12" />

      <div className="grid gap-8 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-6 h-full">
            <h3 className="text-xl font-bold mb-4 text-primary">Frontend</h3>
            <div className="flex flex-wrap gap-2">
              {skills.frontend.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-6 h-full">
            <h3 className="text-xl font-bold mb-4 text-primary">Backend</h3>
            <div className="flex flex-wrap gap-2">
              {skills.backend.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="p-6 h-full">
            <h3 className="text-xl font-bold mb-4 text-primary">
              Tools & DevOps
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      <div className="mt-24">
        <SectionHeading title="Experience" className="mb-12" />
        <div className="space-y-8 max-w-3xl mx-auto">
          {[
            {
              role: "Senior Frontend Engineer",
              company: "TechFlow Solutions",
              period: "2023 - Present",
              description:
                "Leading the frontend team in rebuilding the core product dashboard using Next.js and Tailwind CSS. Improved performance by 40%.",
            },
            {
              role: "Full Stack Developer",
              company: "StartUp Inc",
              period: "2021 - 2023",
              description:
                "Developed and maintained multiple client projects. Implemented CI/CD pipelines and automated testing workflows.",
            },
            {
              role: "Junior Web Developer",
              company: "Digital Agency",
              period: "2020 - 2021",
              description:
                "Collaborated with designers to convert Figma mockups into responsive websites. optimized assets for faster load times.",
            },
          ].map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 border-l-2 border-primary/20 hover:border-primary transition-colors pb-8 last:pb-0"
            >
              <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-background border-2 border-primary" />
              <h3 className="text-xl font-bold">{job.role}</h3>
              <div className="flex justify-between items-center mb-2">
                <span className="text-primary font-medium">{job.company}</span>
                <span className="text-sm text-muted-foreground">
                  {job.period}
                </span>
              </div>
              <p className="text-muted-foreground">{job.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
