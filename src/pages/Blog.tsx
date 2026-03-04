import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const Blog = () => {
  return (
    <div className="container py-24 px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Latest Articles"
        subtitle="Thoughts on technology, design, and web development."
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col p-6 hover:border-primary transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <Badge variant="outline">{post.category}</Badge>
                <div className="flex items-center text-xs text-muted-foreground gap-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readingTime}
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow">
                {post.excerpt}
              </p>
              <Button
                variant="ghost"
                className="mt-auto w-full group-hover:bg-primary/5"
              >
                Read Article{" "}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
