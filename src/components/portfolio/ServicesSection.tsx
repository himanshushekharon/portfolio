import { Code2, Layout, Server, Database, Cpu } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full Stack Web Development",
    description:
      "End-to-end application development using MERN stack and PHP/MySQL. From database design to responsive frontend.",
  },
  {
    icon: Layout,
    title: "Frontend Development",
    description:
      "Responsive, high-performance user interfaces using React, Tailwind CSS, and Bootstrap with modern best practices.",
  },
  {
    icon: Server,
    title: "Backend & API Development",
    description:
      "Scalable REST APIs with Node.js, Express, and optimized database queries for robust backend solutions.",
  },
  {
    icon: Database,
    title: "Database Design & Management",
    description:
      "Efficient schema design, data modeling, and database optimization with MySQL and MongoDB.",
  },
  {
    icon: Cpu,
    title: "Algorithmic Optimization",
    description:
      "Performance-focused solutions powered by strong DSA fundamentals and competitive programming experience.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            What I can help you build
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover-glow"
            >
              <div className="mb-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
              </div>

              <h3 className="text-lg font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
