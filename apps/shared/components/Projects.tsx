import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, Calendar, Users, Star, Building } from 'lucide-react';
import { AnimatedSection } from './ui/animated-section';
import { AnimatedCard } from './ui/animated-card';
import { GradientButton } from './ui/gradient-button';
import { useNavigate } from 'react-router-dom';

export function Projects() {
  const navigate = useNavigate();

  const projects = [
    {
      title: "AI-Powered Recommendation Engine",
      description: "Built a sophisticated recommendation system for an e-commerce platform, increasing sales by 35% through personalized product suggestions.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=400",
      tags: ["Machine Learning", "Python", "TensorFlow", "AWS"],
      stats: { views: "2.5k", likes: "180", date: "2024" },
      company: "TechCorp Inc.",
      rating: "4.9"
    },
    {
      title: "Intelligent Chatbot Platform",
      description: "Developed a conversational AI platform that handles customer support, reducing response times by 80% and improving satisfaction scores.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=400",
      tags: ["NLP", "Node.js", "MongoDB", "Docker"],
      stats: { views: "1.8k", likes: "142", date: "2024" },
      company: "SupportFlow",
      rating: "4.8"
    },
    {
      title: "Predictive Analytics Dashboard",
      description: "Created a real-time analytics dashboard for financial data with predictive modeling capabilities for investment decisions.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&h=400",
      tags: ["Data Science", "React", "Python", "PostgreSQL"],
      stats: { views: "3.2k", likes: "210", date: "2023" },
      company: "FinanceAI",
      rating: "4.9"
    },
    {
      title: "Computer Vision Quality Control",
      description: "Implemented computer vision algorithms for automated quality control in manufacturing, reducing defects by 60%.",
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=600&h=400",
      tags: ["Computer Vision", "OpenCV", "Python", "CUDA"],
      stats: { views: "1.5k", likes: "95", date: "2023" },
      company: "ManufactureTech",
      rating: "4.7"
    },
    {
      title: "Natural Language Processing API",
      description: "Developed a scalable NLP API for content analysis and sentiment detection, processing millions of text documents daily.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=400",
      tags: ["NLP", "FastAPI", "PostgreSQL", "Redis"],
      stats: { views: "2.1k", likes: "156", date: "2023" },
      company: "ContentAI",
      rating: "4.8"
    },
    {
      title: "Autonomous Vehicle Simulation",
      description: "Built a comprehensive simulation environment for testing autonomous vehicle algorithms in various driving scenarios.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&h=400",
      tags: ["Autonomous Systems", "Unity", "C#", "ROS"],
      stats: { views: "4.1k", likes: "320", date: "2023" },
      company: "AutoDrive",
      rating: "4.9"
    }
  ];

  const handleGetStarted = () => {
    navigate('/opportunities');
  };

  return (
    <section id="projects" className="py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <AnimatedSection className="text-center mb-24" direction="up">
          <div className="inline-block mb-6">
            <span className="px-6 py-3 bg-accent/15 text-accent font-semibold rounded-full text-base shadow-lg">
              Success Stories
            </span>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-foreground mb-8 leading-tight">
            Platform <span className="text-gradient">Success Stories</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-medium">
            Discover how our platform has connected talented AI professionals with innovative 
            companies to create groundbreaking solutions and drive business growth.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <AnimatedCard
              key={index}
              delay={index * 0.1}
              title={project.title}
              description={project.description}
              className="group"
            >
              {/* Company and Rating */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{project.company}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold text-foreground">{project.rating}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    <span>{project.stats.views}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{project.stats.likes}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{project.stats.date}</span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-6">
                <GradientButton
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-white transition-colors duration-300 font-semibold"
                  onClick={handleGetStarted}
                >
                  Find Similar Projects
                </GradientButton>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* CTA Section */}
        <AnimatedSection className="text-center mt-32" direction="up" delay={0.4}>
          <div className="bg-gradient-primary rounded-3xl p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h3 className="text-4xl md:text-5xl font-display font-black mb-6">
                Ready to Create Your Success Story?
              </h3>
              <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto font-medium">
                Join our platform and connect with the right opportunities or talent 
                to bring your AI projects to life and achieve remarkable results.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <GradientButton
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-primary font-bold px-12 py-6 text-xl"
                  onClick={handleGetStarted}
                >
                  Get Started Today
                </GradientButton>
                <GradientButton
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-primary font-bold px-12 py-6 text-xl"
                >
                  Browse Opportunities
                </GradientButton>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}