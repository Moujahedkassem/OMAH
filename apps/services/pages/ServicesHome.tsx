import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Globe, 
  Code, 
  Bot, 
  Lightbulb, 
  Headphones,
  ArrowRight, 
  CheckCircle, 
  Star,
  Users,
  Building,
  Sparkles,
  Play,
  ExternalLink
} from 'lucide-react';
import { AnimatedSection } from '../../shared/components/ui/animated-section';
import { GradientButton } from '../../shared/components/ui/gradient-button';

export function ServicesHome() {
  const navigate = useNavigate();

  const services = [
    {
      icon: Globe,
      title: "Website & App Development",
      description: "Custom websites, e-commerce platforms, and mobile apps. Scalable, user-friendly, and tailored to your brand.",
      features: ["Custom websites", "E-commerce platforms", "Mobile applications", "Responsive design"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Code,
      title: "Software Solutions",
      description: "Business software designed around your processes. Integration with existing tools for seamless workflows.",
      features: ["Custom software", "Process automation", "Tool integration", "Workflow optimization"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Bot,
      title: "AI & Workflow Automation",
      description: "Implementing AI tools to save time and reduce costs. Automating repetitive tasks to boost efficiency.",
      features: ["AI implementation", "Task automation", "Cost reduction", "Efficiency boost"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Lightbulb,
      title: "Business Strategy & Consulting",
      description: "Building the 'heart' of the company with clear vision & processes. Helping leaders set strategies, fix internal issues, and scale effectively.",
      features: ["Strategic planning", "Process optimization", "Leadership guidance", "Growth scaling"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Headphones,
      title: "Ongoing Support & Optimization",
      description: "Continuous monitoring, updates, and problem-solving. Ensuring your systems and strategy keep evolving with your business.",
      features: ["24/7 monitoring", "Regular updates", "Problem resolution", "Continuous improvement"],
      color: "from-indigo-500 to-purple-500"
    }
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed', icon: CheckCircle },
    { number: '98%', label: 'Client Satisfaction', icon: Star },
    { number: '50+', label: 'Expert Team Members', icon: Users },
    { number: '5+', label: 'Years Experience', icon: Building }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-600/10 via-purple-800/5 to-transparent" />
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400/40 rounded-full"
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + (i * 8)}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="text-center max-w-6xl mx-auto">
            {/* Badge */}
            <AnimatedSection direction="up" delay={0.2}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-md border border-blue-200 rounded-full text-blue-800 mb-12 shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Professional Services & Solutions</span>
              </motion.div>
            </AnimatedSection>

            {/* Main Heading */}
            <AnimatedSection direction="up" delay={0.4}>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-slate-900 mb-8 leading-tight"
              >
                <span className="block">Transform Your</span>
                <span className="block">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    Business
                  </span>
                </span>
                <span className="block">with Expert Solutions</span>
              </motion.h1>
            </AnimatedSection>

            {/* Subtitle */}
            <AnimatedSection direction="up" delay={0.6}>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-xl md:text-2xl text-slate-600 mb-16 max-w-3xl mx-auto leading-relaxed font-medium"
              >
                We deliver cutting-edge technology solutions that drive growth, 
                efficiency, and innovation for businesses of all sizes.
              </motion.p>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection direction="up" delay={0.8}>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
                <motion.button
                  onClick={() => navigate('/contact')}
                  className="group relative px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-2xl overflow-hidden shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 flex items-center gap-3">
                    <Play className="w-5 h-5" />
                    Get Started Today
                  </span>
                </motion.button>
                
                <motion.button
                  onClick={() => navigate('/about')}
                  className="group relative px-10 py-5 bg-transparent text-slate-700 font-bold text-lg rounded-2xl border-2 border-slate-300 hover:border-blue-400 transition-all duration-300 overflow-hidden hover:bg-white/50"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Learn More
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
              </div>
            </AnimatedSection>

            {/* Stats Section */}
            <AnimatedSection direction="up" delay={1.0}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 1.2 + (index * 0.1) }}
                    className="text-center p-6 bg-white/60 backdrop-blur-md rounded-2xl border border-white/40 hover:border-blue-300 transition-all duration-300 group hover:bg-white/80"
                  >
                    <div className="flex justify-center mb-4">
                      <stat.icon className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-3xl md:text-4xl font-display font-black text-slate-900 mb-3">
                      {stat.number}
                    </div>
                    <div className="text-slate-600 text-base font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-white/50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <AnimatedSection className="text-center mb-24" direction="up">
            <div className="inline-block mb-6">
              <span className="px-6 py-3 bg-blue-100 text-blue-800 font-semibold rounded-2xl text-base shadow-md">
                Our Services
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-900 mb-8 leading-tight">
              Comprehensive <span className="text-gradient">Solutions</span> for Your Business
            </h2>
            
            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium">
              From development to strategy, we provide end-to-end solutions that 
              transform your business operations and drive sustainable growth.
            </p>
          </AnimatedSection>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white/40 hover:shadow-2xl transition-all duration-300 hover:bg-white/90"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3 text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  Learn More
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <AnimatedSection className="text-center" direction="up">
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-8">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto">
              Let's discuss how our expert solutions can drive your business forward. 
              Get a free consultation and see the difference we can make.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <GradientButton
                size="lg"
                className="bg-white text-blue-600 hover:bg-white/90"
                onClick={() => navigate('/contact')}
              >
                <span className="flex items-center gap-3">
                  <ExternalLink className="w-5 h-5" />
                  Get Free Consultation
                </span>
              </GradientButton>
              <GradientButton
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
                onClick={() => navigate('/about')}
              >
                Learn About Our Process
              </GradientButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
