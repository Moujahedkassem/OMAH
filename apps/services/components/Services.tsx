import { 
  Globe, 
  Code, 
  Bot, 
  Lightbulb, 
  Headphones
} from "lucide-react";
import { AnimatedSection } from "../../shared/components/ui/animated-section";
import { AnimatedCard } from "../../shared/components/ui/animated-card";

export function Services() {

  const services = [
    {
      iconType: 'globe',
      title: "Website & App Development",
      description: "Custom websites, e-commerce platforms, and mobile apps. Scalable, user-friendly, and tailored to your brand.",
      features: ["Custom websites", "E-commerce platforms", "Mobile applications", "Responsive design"]
    },
    {
      iconType: 'code',
      title: "Software Solutions",
      description: "Business software designed around your processes. Integration with existing tools for seamless workflows.",
      features: ["Custom software", "Process automation", "Tool integration", "Workflow optimization"]
    },
    {
      iconType: 'bot',
      title: "AI & Workflow Automation",
      description: "Implementing AI tools to save time and reduce costs. Automating repetitive tasks to boost efficiency.",
      features: ["AI implementation", "Task automation", "Cost reduction", "Efficiency boost"]
    },
    {
      iconType: 'lightbulb',
      title: "Business Strategy & Consulting",
      description: "Building the 'heart' of the company with clear vision & processes. Helping leaders set strategies, fix internal issues, and scale effectively.",
      features: ["Strategic planning", "Process optimization", "Leadership guidance", "Growth scaling"]
    },
    {
      iconType: 'headphones',
      title: "Ongoing Support & Optimization",
      description: "Continuous monitoring, updates, and problem-solving. Ensuring your systems and strategy keep evolving with your business.",
      features: ["24/7 monitoring", "Regular updates", "Problem resolution", "Continuous improvement"]
    }
  ];

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'globe':
        return <Globe className="w-8 h-8" />;
      case 'code':
        return <Code className="w-8 h-8" />;
      case 'bot':
        return <Bot className="w-8 h-8" />;
      case 'lightbulb':
        return <Lightbulb className="w-8 h-8" />;
      case 'headphones':
        return <Headphones className="w-8 h-8" />;
      default:
        return <Globe className="w-8 h-8" />;
    }
  };


  return (
    <section id="services" className="py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header Section */}
        <AnimatedSection className="text-center mb-24" direction="up">
          <div className="inline-block mb-6">
            <span className="px-6 py-3 bg-accent/15 text-accent font-semibold rounded-2xl text-base shadow-md">
              Our Services
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-foreground mb-8 leading-tight">
            Professional <span className="text-gradient">Solutions</span> for Your Business
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-medium">
            We specialize in creating custom solutions that drive growth, efficiency, and innovation. 
            From development to strategy, we're here to help your business thrive.
          </p>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {services.map((service, index) => (
            <AnimatedCard
              key={index}
              delay={index * 0.1}
              icon={getIcon(service.iconType)}
              title={service.title}
              description={service.description}
              features={service.features}
              className={`group hover:shadow-2xl transition-all duration-300 ${
                index === services.length - 1 && services.length % 2 === 1 ? 'md:col-span-2 lg:col-span-1 md:mx-auto md:max-w-md' : ''
              }`}
            >
              {null}
            </AnimatedCard>
          ))}
        </div>

        {/* Contact Section removed from Services page */}
      </div>
    </section>
  );
}