import { useEffect, useState, useRef } from "react";
import { Trophy, Target, Star, Award } from "lucide-react";

const stats = [
  {
    platform: "LeetCode",
    icon: Target,
    problems: 150,
    rating: "1400+",
    highlight: "Rating",
    color: "text-orange-400",
  },
  {
    platform: "HackerRank",
    icon: Star,
    problems: 80,
    rating: "5-Star",
    highlight: "C++",
    color: "text-green-400",
  },
  {
    platform: "CodeChef",
    icon: Trophy,
    problems: 40,
    rating: "1330",
    highlight: "Rating",
    color: "text-amber-400",
  },
  {
    platform: "Codeforces",
    icon: Award,
    problems: 30,
    rating: "1039",
    highlight: "Rating",
    color: "text-blue-400",
  },
];

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export function StatsSection() {
  return (
    <section id="stats" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Competitive <span className="text-gradient">Coding Stats</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building strong problem-solving skills through consistent practice
          </p>
        </div>

        {/* Total Problems Counter */}
        <div className="text-center mb-12">
          <div className="inline-block bg-card border border-primary/30 rounded-2xl p-8 glow-cyan">
            <p className="text-muted-foreground text-sm mb-2 uppercase tracking-wider">
              Total Problems Solved
            </p>
            <p className="text-6xl md:text-7xl font-bold text-gradient">
              <AnimatedCounter target={300} />+
            </p>
          </div>
        </div>

        {/* Platform Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.platform}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover-glow text-center"
            >
              <div className="mb-4 flex justify-center">
                <div className={`p-3 rounded-lg bg-muted/50 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-8 h-8" />
                </div>
              </div>

              <h3 className="text-lg font-bold mb-3">{stat.platform}</h3>

              <div className="space-y-2">
                <div>
                  <p className="text-3xl font-bold text-foreground">
                    <AnimatedCounter target={stat.problems} />+
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    Problems
                  </p>
                </div>

                <div className="pt-2 border-t border-border">
                  <p className={`text-xl font-bold ${stat.color}`}>{stat.rating}</p>
                  <p className="text-xs text-muted-foreground">{stat.highlight}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
