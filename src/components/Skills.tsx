import { Card } from "@/components/ui/card";
import { Code2, Database, Globe, GitBranch, Smartphone, Cloud } from "lucide-react";

const Skills = () => {
  const skills = [
    {
      icon: <Code2 className="h-8 w-8" />,
      name: "HTML & CSS",
      description: "Modern, semantic markup & responsive styling",
    },
    {
      icon: <Code2 className="h-8 w-8" />,
      name: "JavaScript",
      description: "ES6+, async programming & DOM manipulation",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      name: "React",
      description: "Hooks, Context API & component architecture",
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      name: "Node.js",
      description: "RESTful APIs & server-side development",
    },
    {
      icon: <Database className="h-8 w-8" />,
      name: "Express.js",
      description: "Middleware, routing & backend frameworks",
    },
    {
      icon: <Database className="h-8 w-8" />,
      name: "MongoDB",
      description: "NoSQL databases & Mongoose ODM",
    },
    {
      icon: <GitBranch className="h-8 w-8" />,
      name: "Git & GitHub",
      description: "Version control & collaborative development",
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      name: "REST APIs",
      description: "API design, integration & documentation",
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      name: "Responsive Design",
      description: "Mobile-first & cross-browser compatibility",
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold text-foreground mb-4">
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-foreground/70 font-inter text-lg max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, full-stack web applications
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="p-6 bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-primary group-hover:scale-110 transition-transform flex-shrink-0">
                    {skill.icon}
                  </div>
                  <div>
                    <h3 className="text-foreground font-outfit font-semibold text-lg mb-1">
                      {skill.name}
                    </h3>
                    <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
