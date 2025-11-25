import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    emailjs
      .send(
        "service_h9tpssq", // your EmailJS service ID
        "template_i224e2f", // your EmailJS template ID
        templateParams,
        "O3bzTePxzglEpBwbj" // your EmailJS public key
      )
      .then(() => {
        toast.success("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to send message. Please try again.");
      });
  };

  const socialLinks = [
    {
      icon: <Github className="h-6 w-6" />,
      label: "GitHub",
      url: "https://github.com/Akash2003webdev",
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/akash-pandi-238a73376?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      url: "mailto:hariakash418@gmail.com",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold text-foreground mb-4">
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-foreground/80 font-inter text-lg max-w-2xl mx-auto mb-2">
              Available for freelance projects & collaborations
            </p>
            <p className="text-muted-foreground font-inter text-base">
              Let's work together to bring your ideas to life
            </p>
          </div>

          {/* Contact Form & Social Links */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Form */}
            <Card className="md:col-span-2 p-6 md:p-8 bg-card/80 backdrop-blur-sm border-border animate-fade-in">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-foreground font-inter font-medium mb-2"
                  >
                    Your Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="bg-background/50 border-border focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-foreground font-inter font-medium mb-2"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="bg-background/50 border-border focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-foreground font-inter font-medium mb-2"
                  >
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={6}
                    className="bg-background/50 border-border focus:border-primary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-inter font-semibold shadow-lg hover:shadow-primary/50 transition-all"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Social Links */}
            <div className="space-y-4 animate-slide-in-right">
              <Card className="p-6 bg-card/80 backdrop-blur-sm border-border">
                <h3 className="text-foreground font-outfit font-semibold text-lg mb-4">
                  Connect With Me
                </h3>
                <div className="space-y-3">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 hover:bg-primary/10 border border-border hover:border-primary/50 transition-all group"
                    >
                      <span className="text-primary group-hover:scale-110 transition-transform">
                        {link.icon}
                      </span>
                      <span className="text-foreground font-inter font-medium group-hover:text-primary transition-colors">
                        {link.label}
                      </span>
                    </a>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-card/80 backdrop-blur-sm border-border">
                <h3 className="text-foreground font-outfit font-semibold text-lg mb-3">
                  Quick Response
                </h3>
                <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                  I typically respond within 24 hours. Looking forward to
                  discussing your project!
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
