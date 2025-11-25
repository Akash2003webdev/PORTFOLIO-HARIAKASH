import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, Github } from "lucide-react";
import loanAppImage from "@/assets/project-loan-app.png";
import authImage from "@/assets/project-auth.png";
import todoImage from "@/assets/project-todo.png";
import portfolioImage from "@/assets/project-portfolio.png";

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Website ",
      description:
        "I created a clean and responsive e-commerce website using React. It displays products with images, prices, and categories, and includes a shopping cart to add, remove, and update items. The site has a product details page, along with search and filter features for easy browsing. It connects to APIs for real product data and uses Context API/Redux for state management. The UI works well on mobile, tablet, and desktop, and the project is deployed on Vercel.",
      image: loanAppImage,
      tech: ["React", "Rest Api ", "Tailwind", "Javascript"],
      liveUrl: "https://e-commerce-frontend-final-virid.vercel.app/",
      githubUrl: "https://github.com/Akash2003webdev/e-commerce-frontend-final",
    },
    {
      title: "MERN Auth System",
      description:
        "I built a full-stack authentication app using React, Express.js, and MongoDB with secure JWT-based login and signup. It includes password encryption, protected routes, and proper form validation. I also created an admin panel with full CRUD features to manage users easily. The project is deployed on Vercel, and the source code is available on GitHub.",
      image: authImage,
      tech: ["React", "Express", "MongoDB", "JWT"],
      liveUrl: "https://full-stack-authentication-eight.vercel.app/",
      githubUrl: "https://github.com/Akash2003webdev/FullStack-Authentication",
    },
    {
      title: "Todo App (MERN)",
      description:
        "I developed Toast-Play, a modern web application using React, which enables users to play and manage audio tracks. It features a clean, intuitive interface with a playlist view, playback controls, and real-time updates. The app connects to a backend API to fetch and sync audio data, while state management is handled via Context API or Redux. I optimized the UI for desktop and mobile devices, and deployed the project on Vercel for performant, scalable delivery.",
      image: todoImage,
      tech: ["React", "Hooks", "CSS", "Tailwind"],
      liveUrl: "https://toast-play.vercel.app/",
      githubUrl: "https://github.com/Akash2003webdev/Toast-play",
    },
    {
      title: "Wordle-Style Game “Plum”",
      description:
        "I developed a Wordle-style word game called “Plum” using React. Players can guess a five-letter word, receive feedback on each guess, and try to solve it in six attempts. I optimized the UI for web and mobile devices, implemented state management with Context API, and deployed the game on Vercel for reliable hosting.",
      image: portfolioImage,
      tech: ["React", "Tailwind CSS", "Animation", "Hooks"],
      liveUrl: "https://wordle-game-plum.vercel.app/",
      githubUrl: "https://github.com/Akash2003webdev/Wordle-Game",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-foreground/70 font-inter text-lg max-w-2xl mx-auto">
              A showcase of my recent work and technical capabilities
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-foreground font-outfit font-bold text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs font-inter font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground font-inter"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-inter"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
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

export default Projects;
