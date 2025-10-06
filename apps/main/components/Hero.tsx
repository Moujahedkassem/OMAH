import { motion } from 'framer-motion';
import { Star, ArrowRight, Play, Users, Building, Sparkles, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AnimatedSection } from '../../shared/components/ui/animated-section';
import { GradientButton } from '../../shared/components/ui/gradient-button';

export const Hero = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/services');
  };

  const handleBookDemo = () => {
    navigate('/contact');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#100330]">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-radial from-purple-600/20 via-purple-800/10 to-transparent"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Subtle Radial Background */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-600/10 via-purple-800/5 to-black/80" />
      
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top Left Glow */}
        <motion.div
          className="absolute -top-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Top Right Glow */}
        <motion.div
          className="absolute -top-32 -right-32 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        {/* Bottom Center Glow */}
        <motion.div
          className="absolute -bottom-40 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/60 rounded-full"
            style={{
              left: `${20 + (i * 15)}%`,
              top: `${30 + (i * 10)}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4],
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

        {/* Additional Glowing Orbs */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute w-2 h-2 bg-blue-400/40 rounded-full"
            style={{
              left: `${40 + (i * 20)}%`,
              top: `${20 + (i * 15)}%`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-6xl mx-auto">
          {/* Badge */}
          <AnimatedSection direction="up" delay={0.2}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white/90 mb-12 shadow-lg hover:border-purple-400/40 transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium">AI-Powered Business Solutions</span>
            </motion.div>
          </AnimatedSection>

          {/* Main Heading */}
          <AnimatedSection direction="up" delay={0.4}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white mb-8 leading-tight tracking-tight"
            >
              <span className="block">Empower Your</span>
              <span className="block">
                <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-gradient">
                  Business
                </span>
              </span>
            </motion.h1>
          </AnimatedSection>

          {/* Subtitle */}
          <AnimatedSection direction="up" delay={0.6}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xl md:text-2xl text-white/80 mb-16 max-w-3xl mx-auto leading-relaxed font-medium"
            >
              Smart Solutions. Seamless Automation.
              <br />
              Join our platform where forward-thinking companies connect with top professionals to optimize operations, drive efficiency, and deliver transformative services.
            </motion.p>
          </AnimatedSection>

          {/* CTA Buttons */}
          <AnimatedSection direction="up" delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              {/* Book a Demo Button */}
              <motion.button
                onClick={handleBookDemo}
                className="group relative px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg rounded-2xl overflow-hidden shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 border border-purple-400/30"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-3">
                  <Play className="w-5 h-5" />
                  Book a Demo
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              </motion.button>
              
              {/* Get Started Button */}
              <motion.button
                onClick={handleGetStarted}
                className="group relative px-10 py-5 bg-transparent text-white font-bold text-lg rounded-2xl border-2 border-white/30 hover:border-purple-400/60 transition-all duration-300 overflow-hidden hover:bg-white/5"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-3">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </motion.button>
            </div>
          </AnimatedSection>


          {/* Stats Section */}
          <AnimatedSection direction="up" delay={1.0}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { number: '1000+', label: 'AI Professionals', icon: Users, color: 'text-purple-400' },
                { number: '500+', label: 'Companies', icon: Building, color: 'text-blue-400' },
                { number: '2000+', label: 'Projects Completed', color: 'text-purple-400' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1.2 + (index * 0.1) }}
                  className="text-center p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group hover:bg-white/10"
                >
                  {stat.icon && (
                    <div className="flex justify-center mb-4">
                      <stat.icon className={`w-8 h-8 ${stat.color} group-hover:scale-110 transition-transform duration-300`} />
                    </div>
                  )}
                  <div className={`text-3xl md:text-4xl font-display font-black text-white mb-3`}>
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-base font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};