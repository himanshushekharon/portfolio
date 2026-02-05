import { Code, Database, Settings, Brain } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: ["C++", "C", "Java", "JavaScript (ES6+)", "PHP", "TypeScript"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Settings,
    skills: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Bootstrap", "Next.js"],
  },
  {
    title: "Databases & Tools",
    icon: Database,
    skills: ["MongoDB", "MySQL", "Git", "GitHub", "VS Code", "Render", "Postman"],
  },
  {
    title: "Core CS Skills",
    icon: Brain,
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "System Design"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-muted/20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Skills & <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover-glow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-muted/50 border border-border rounded-full text-sm text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
