import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Echo",
    subtitle: "Sentiment Analysis System",
    description:
      "Speech-to-Text + NLP-based sentiment classification system for analyzing incoming helpdesk calls. Features a real-time monitoring dashboard for sentiment trends.",
    tech: ["React.js", "Node.js", "Python", "NLP", "REST API"],
    metrics: ["Real-time Dashboard", "95% Accuracy", "Speech-to-Text"],
    github: "https://github.com/himanshu952354/Echo",
    demo: "#",
  },
  {
    title: "BookFlix",
    subtitle: "Movie Ticket Booking System",
    description:
      "Full-stack MERN application for online movie ticket booking with optimized user experience. Backend APIs built with Node.js & Express with MongoDB integration.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    metrics: ["35% Faster Booking", "Full MERN Stack", "REST APIs"],
    github: "https://github.com/himanshushekharon/CineBook---Online-Movie-Booking-System",
    demo: "#",
  },
  {
    title: "Quizzard",
    subtitle: "PHP-Based Quiz Platform",
    description:
      "A secure quiz platform with dynamic quiz handling, user authentication, and responsive design. Achieved 40% improvement in user engagement.",
    tech: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
    metrics: ["40% More Engagement", "Secure Auth", "Dynamic Quizzes"],
    github: "https://github.com/himanshushekharon/Quizzard",
    demo: "#",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my full-stack development skills
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover-glow flex flex-col"
            >
              {/* Project Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-gradient mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.metrics.map((metric) => (
                    <Badge
                      key={metric}
                      variant="outline"
                      className="border-primary/30 text-primary text-xs"
                    >
                      {metric}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="px-6 pb-4 flex-grow">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-muted/50 rounded text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 pt-0 flex gap-3 mt-auto">
                <Button asChild variant="outline" size="sm" className="flex-1 border-border hover:border-primary/50">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </Button>
                <Button asChild size="sm" className="flex-1 glow-cyan hover-glow">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
