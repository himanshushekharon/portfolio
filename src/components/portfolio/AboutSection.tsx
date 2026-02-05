import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.Tech Computer Science & Engineering",
    institution: "Lovely Professional University",
    period: "2023 - 2027",
    grade: "CGPA: 7.5",
  },
  {
    degree: "12th Grade (Intermediate)",
    institution: "DNY College, Bihar",
    period: "2022",
    grade: "78%",
  },
  {
    degree: "10th Grade (Matriculation)",
    institution: "Regional Secondary School, Bihar",
    period: "2020",
    
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A passionate developer with a strong foundation in computer science and a love for solving complex problems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a 3rd-year B.Tech CSE student at Lovely Professional University with a deep passion 
              for full-stack web development and competitive programming. My journey in tech began with 
              curiosity about how things work, which evolved into a commitment to building scalable, 
              user-centric applications.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With expertise in the <span className="text-primary font-semibold">MERN stack</span> and 
              <span className="text-primary font-semibold"> PHP/MySQL</span>, I've developed multiple 
              full-stack applications that solve real-world problems. My competitive programming 
              background with <span className="text-primary font-semibold">300+ problems solved</span> has 
              sharpened my problem-solving abilities and algorithmic thinking.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I believe in writing clean, maintainable code and constantly learning new technologies 
              to stay at the forefront of web development. Currently seeking 
              <span className="text-primary font-semibold"> 2027 graduate roles</span> and 
              <span className="text-primary font-semibold"> internship opportunities</span>.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-2 mb-8">
              <GraduationCap className="w-6 h-6 text-primary" />
              Education
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary" />

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-12 group">
                    {/* Timeline Dot */}
                    <div className="absolute left-2 top-2 w-4 h-4 rounded-full bg-primary glow-cyan group-hover:scale-125 transition-transform" />
                    
                    <div className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-colors hover-glow">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-muted-foreground mb-2">{edu.institution}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {edu.period}
                        </span>
                        <span className="text-primary font-semibold">{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
