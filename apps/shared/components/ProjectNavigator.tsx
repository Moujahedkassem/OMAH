import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Globe, 
  Briefcase, 
  ArrowRight, 
  Sparkles,
  Building,
  Users
} from 'lucide-react';
import { AnimatedSection } from './ui/animated-section';

export function ProjectNavigator() {
  const navigate = useNavigate();
  const location = useLocation();

  const projects = [
    {
      id: 'services',
      title: 'Services Platform',
      description: 'Professional business solutions and consulting services',
      icon: Globe,
      route: '/services-home',
      color: 'from-blue-500 to-purple-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-800',
      borderColor: 'border-blue-200',
      features: ['Custom Development', 'AI Solutions', 'Business Consulting', 'Ongoing Support']
    },
    {
      id: 'jobs',
      title: 'Jobs Platform',
      description: 'AI talent marketplace connecting freelancers with companies',
      icon: Briefcase,
      route: '/jobs-home',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-800',
      borderColor: 'border-purple-200',
      features: ['Smart Matching', 'Global Talent', 'Secure Platform', 'Fast Hiring']
    }
  ];

  const isCurrentProject = (projectRoute: string) => {
    return location.pathname.startsWith(projectRoute);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <AnimatedSection className="text-center mb-16" direction="up">
          <div className="inline-block mb-6">
            <span className="px-6 py-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full text-slate-700 font-semibold text-base shadow-lg flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-slate-600" />
              Choose Your Platform
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-900 mb-8 leading-tight">
            Two Powerful <span className="text-gradient">Platforms</span>, One Mission
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium">
            Whether you're looking for professional services or AI talent opportunities, 
            we have the perfect platform tailored to your needs.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} direction="up" delay={index * 0.2}>
              <motion.div
                whileHover={{ scale: 1.02, y: -8 }}
                whileTap={{ scale: 0.98 }}
                className={`relative bg-white/80 backdrop-blur-md rounded-3xl p-12 shadow-2xl border-2 transition-all duration-300 cursor-pointer group ${
                  isCurrentProject(project.route) 
                    ? `${project.borderColor} border-opacity-100 shadow-3xl` 
                    : 'border-white/40 hover:border-opacity-60'
                }`}
                onClick={() => navigate(project.route)}
              >
                {/* Current Project Badge */}
                {isCurrentProject(project.route) && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className={`px-4 py-2 ${project.bgColor} ${project.textColor} rounded-full text-sm font-semibold shadow-lg`}>
                      Currently Viewing
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <motion.div 
                    className={`w-20 h-20 bg-gradient-to-r ${project.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 5 }}
                  >
                    <project.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  
                  <h3 className="text-3xl font-display font-bold text-slate-900 mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-600 text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {project.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className={`w-6 h-6 ${project.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <div className={`w-2 h-2 bg-gradient-to-r ${project.color} rounded-full`}></div>
                      </div>
                      <span className="text-slate-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                  <div className={`inline-flex items-center gap-2 font-semibold text-lg transition-colors duration-300 ${
                    isCurrentProject(project.route) 
                      ? `${project.textColor}` 
                      : `text-slate-600 group-hover:${project.textColor}`
                  }`}>
                    <span>
                      {isCurrentProject(project.route) ? 'Currently Active' : 'Explore Platform'}
                    </span>
                    {!isCurrentProject(project.route) && (
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    )}
                  </div>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-3xl`}></div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Stats Section */}
        <AnimatedSection className="mt-24 text-center" direction="up" delay={0.6}>
          <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10">
              <h3 className="text-4xl md:text-5xl font-display font-black mb-8">
                Trusted by Thousands
              </h3>
              <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto">
                Join our thriving ecosystem where businesses find expert solutions 
                and professionals discover exciting opportunities.
              </p>
              <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                <div>
                  <div className="text-4xl font-display font-black mb-2">500+</div>
                  <div className="text-white/90 text-lg">Projects Completed</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-black mb-2">2,000+</div>
                  <div className="text-white/90 text-lg">AI Professionals</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-black mb-2">500+</div>
                  <div className="text-white/90 text-lg">Companies</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-black mb-2">95%</div>
                  <div className="text-white/90 text-lg">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
