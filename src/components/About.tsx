import { Code2, Lightbulb, Zap, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "MERN Stack Developer",
      description: "Full-stack expertise in MongoDB, Express, React & Node.js",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Clean Code Enthusiast",
      description: "Writing maintainable and scalable code solutions",
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Problem Solver",
      description: "Creative approaches to complex technical challenges",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Quick Learner",
      description: "Rapidly adapting to new technologies and frameworks",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold text-foreground mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          </div>

          {/* Content */}
          <div className="space-y-12">
            {/* Bio */}
            <div className="text-center max-w-3xl mx-auto animate-fade-in">
              <p className="text-foreground/80 font-inter text-lg leading-relaxed mb-4">
                I’m a MERN Stack Developer with a strong interest in building clean and modern web applications. As a I’m a MERN Stack Developer who enjoys building clean, modern, and user-friendly web applications. I focus on creating responsive and scalable solutions, and I love turning ideas into real, functional digital products. I’m always open to new projects and opportunities to grow.
              </p>
              <p className="text-foreground/70 font-inter text-base leading-relaxed">
                I strive to support clients across the world by building effective digital solutions and continuously improving my technical expertise.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item, index) => (
                <Card
                  key={index}
                  className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-foreground font-outfit font-semibold text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
