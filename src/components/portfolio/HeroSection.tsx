import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code2, Trophy, Briefcase } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const titles = [
  "Full Stack Developer",
  "Competitive Programmer",
  "Problem Solver",
  "MERN Stack Expert",
];

export function HeroSection() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentTitle = titles[currentTitleIndex];

    if (isTyping) {
      if (displayText.length < currentTitle.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setIsTyping(false), 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        setIsTyping(true);
      }
    }
  }, [displayText, isTyping, currentTitleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden grid-background"
    >
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float animate-delay-neg-3000" />

      <div className="container mx-auto px-4 pt-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block mb-4 opacity-0 animate-fade-in delay-100">
              <Badge variant="outline" className="border-primary/50 text-primary px-4 py-1">
                Open to 2027 Opportunities
              </Badge>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 opacity-0 animate-fade-in delay-200">
              Hi, I'm{" "}
              <span className="text-gradient">Himanshu Shekhar</span>
            </h1>

            <div className="h-16 md:h-20 flex items-center justify-center lg:justify-start mb-6 opacity-0 animate-fade-in delay-300">
              <span className="text-xl md:text-3xl font-mono text-muted-foreground">
                {displayText}
                <span className="animate-blink text-primary">|</span>
              </span>
            </div>

            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-8 opacity-0 animate-fade-in delay-500">
              B.Tech CSE Student specializing in building scalable, high-performance 
              web applications using the MERN stack with a strong foundation in Data Structures 
              & Algorithms.
            </p>

            {/* Highlight Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8 opacity-0 animate-fade-in delay-500">
              <div className="flex items-center gap-2 bg-muted/50 border border-border rounded-full px-4 py-2">
                <Trophy className="w-4 h-4 text-primary" />
                <span className="text-sm">300+ DSA Problems</span>
              </div>
              <div className="flex items-center gap-2 bg-muted/50 border border-border rounded-full px-4 py-2">
                <Code2 className="w-4 h-4 text-primary" />
                <span className="text-sm">MERN Expert</span>
              </div>
              <div className="flex items-center gap-2 bg-muted/50 border border-border rounded-full px-4 py-2">
                <Briefcase className="w-4 h-4 text-primary" />
                <span className="text-sm">Open to Roles</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in delay-700">
              <Button asChild size="lg" className="glow-cyan hover-glow group" aria-label="View Projects">
                <a href="#projects">
                  View Projects
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10" aria-label="Contact Me">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
          </div>

          {/* Profile Image Placeholder */}
          <div className="flex-shrink-0 opacity-0 animate-fade-in delay-700">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden glow-border animate-pulse-glow">
                <img 
                  src={profilePhoto} 
                  alt="Himanshu Shekhar" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-float animate-delay-neg-1500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
