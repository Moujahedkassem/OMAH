import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Services } from '../../services/components/Services';
import { About } from '../../shared/components/About';
import { Projects } from '../../shared/components/Projects';
import { Contact } from '../../shared/components/Contact';
import { LearningModal } from '../../shared/components/LearningModal';
import { ProjectNavigator } from '../../shared/components/ProjectNavigator';
import { AnimatedSection } from '../../shared/components/ui/animated-section';
import { GradientButton } from '../../shared/components/ui/gradient-button';
import { motion } from 'framer-motion';
import { Users, Building, ArrowRight, Sparkles, CheckCircle, Briefcase, User, Settings, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../../shared/contexts/AuthContext';
import { useToast } from '../../shared/components/ui/toast';
import { Button } from '../../shared/components/ui/button';
import React from 'react';

export function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const [showLearningModal, setShowLearningModal] = useState(false);
  const [learningModalDismissed, setLearningModalDismissed] = useState(false);


  // Ensure HubSpot forms render on the Home page as well
  useEffect(() => {
    function loadHs() {
      // @ts-ignore
      if (window.hbspt) {
        try {
          document.querySelectorAll('.hs-form-frame').forEach((container, i) => {
            const el = container as HTMLElement;
            const portalId = el.getAttribute('data-portal-id') || '145992374';
            const formId = el.getAttribute('data-form-id') || '8a91e9cb-3891-442c-a06a-38894e7eafdb';
            const region = el.getAttribute('data-region') || 'eu1';
            // Clear container before render to avoid duplicates
            el.innerHTML = '';
            // Assign unique id for target selector
            if (!el.id) {
              el.id = `hs-form-${formId}-${i}`;
            }
            // @ts-ignore
            window.hbspt.forms.create({
              region,
              portalId,
              formId,
              target: `#${el.id}`,
              css:
                ".hubspot-link__container, .hs-branding, .hs-form-privacy-policy, .hs-form__branding, .hs_legal_links, .legal-consent-container, .hs-form__powered-by, .hs-form-powered-by, .powered-by { display:none !important; }" +
                ".hs-form .hs-submit .hs-button{ width:100% !important; padding:12px 20px !important; border-radius:16px !important; font-weight:600 !important; font-size:16px !important; color:#fff !important; background-image:linear-gradient(90deg, var(--primary,#0f022d) 0%, var(--accent,#100330) 100%) !important; box-shadow:0 10px 25px -10px rgba(16,3,48,.5) !important; border:0 !important; }" +
                ".hs-form .hs-submit .hs-button:hover{ filter:brightness(1.05) !important; transform:translateY(-1px) !important; }",
              onFormReady: function($form: any){
                try {
                  $form.find('.hubspot-link__container, .hs-branding, .hs-form-privacy-policy, .hs-form__branding, .hs_legal_links, .legal-consent-container').remove();
                } catch (_) {}
              }
            });
          });
        } catch (_) {}
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://js-eu1.hsforms.net/forms/v2.js';
      script.async = true;
      script.onload = loadHs;
      document.head.appendChild(script);
    }

    loadHs();
    return () => {
      document.querySelectorAll('.hs-form-iframe, iframe[src*="hubspot"]').forEach((n) => n.remove());
    };
  }, []);

  useEffect(() => {
    // Check if learning modal was dismissed this session
    const dismissed = sessionStorage.getItem('learningModalDismissed');
    if (dismissed) {
      setLearningModalDismissed(true);
    } else {
      // Show learning modal after 7 seconds
      const timer = setTimeout(() => {
        setShowLearningModal(true);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, []);


  const handleLearningModalDismiss = () => {
    setLearningModalDismissed(true);
    sessionStorage.setItem('learningModalDismissed', 'true');
  };


  return (
    <div className="relative">
      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      {/* Welcome Section for Logged-in Users */}
      {user && (
        <section className="py-16 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <AnimatedSection className="text-center mb-8" direction="up">
              <div className="bg-white/30 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20 max-w-4xl mx-auto">
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  Welcome back, {user.name || 'User'}!
                </h3>
                <p className="text-muted-foreground mb-6 text-lg">
                  Explore our comprehensive AI and business services to transform your operations.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <GradientButton
                    onClick={() => navigate('/services')}
                    className="bg-gradient-to-r from-primary to-accent text-white hover:from-primary/90 hover:to-accent/90"
                  >
                    <Settings className="w-5 h-5 mr-2" />
                    <span className="ml-2">Browse Services</span>
                  </GradientButton>
                  <GradientButton
                    onClick={() => navigate('/contact')}
                    className="bg-gradient-to-r from-primary to-accent text-white hover:from-primary/90 hover:to-accent/90"
                  >
                    <User className="w-5 h-5 mr-2" />
                    <span className="ml-2">Get Consultation</span>
                  </GradientButton>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Call-to-Action Section for Guest Users */}
      {!user && (
        <section className="py-16 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <AnimatedSection className="text-center mb-8" direction="up">
              <div className="bg-white/30 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-white/20 max-w-4xl mx-auto">
                <h3 className="text-3xl font-display font-bold text-foreground mb-4">
                  Ready to Transform Your Business?
                </h3>
                <p className="text-muted-foreground mb-8 text-lg">
                  Join our platform and access cutting-edge AI solutions and business services. 
                  Create your account to explore our comprehensive service offerings and get personalized consultation.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <GradientButton
                    onClick={() => navigate('/register')}
                    className="bg-gradient-to-r from-primary to-accent text-white hover:from-primary/90 hover:to-accent/90 px-8 py-3 text-lg"
                  >
                    <Users className="w-5 h-5 mr-2" />
                    Get Started
                  </GradientButton>
                  <Button
                    variant="outline"
                    onClick={() => navigate('/login')}
                    className="px-8 py-3 text-lg border-2 hover:bg-primary hover:text-white transition-all duration-200"
                  >
                    <LogIn className="w-5 h-5 mr-2" />
                    Sign In
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Already have an account? <button onClick={() => navigate('/login')} className="text-primary hover:underline">Sign in here</button>
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Services Overview Section */}
      <section className="py-32 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          {/* Header */}
          <AnimatedSection className="text-center mb-24" direction="up">
            <div className="inline-block mb-6">
              <span className="px-6 py-3 bg-accent/15 text-accent font-semibold rounded-full text-base shadow-lg flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Business Solutions
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-foreground mb-8 leading-tight">
              Comprehensive <span className="text-gradient">AI Services</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-medium">
              Discover our full range of AI-powered business solutions designed to optimize operations and drive growth.
            </p>
          </AnimatedSection>

          {/* Services Preview Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-24">
            {/* AI Development */}
            <AnimatedSection direction="up" delay={0.2}>
              <motion.div
                whileHover={{ scale: 1.02, y: -8 }}
                className="bg-white/50 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                  <Settings className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">AI Development</h3>
                <p className="text-muted-foreground mb-6">
                  Custom AI solutions tailored to your business needs and objectives.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            </AnimatedSection>

            {/* Business Automation */}
            <AnimatedSection direction="up" delay={0.4}>
              <motion.div
                whileHover={{ scale: 1.02, y: -8 }}
                className="bg-white/50 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-6">
                  <Briefcase className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Business Automation</h3>
                <p className="text-muted-foreground mb-6">
                  Streamline operations with intelligent automation and workflow optimization.
                </p>
                <div className="flex items-center gap-2 text-accent font-semibold">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            </AnimatedSection>

            {/* Consulting */}
            <AnimatedSection direction="up" delay={0.6}>
              <motion.div
                whileHover={{ scale: 1.02, y: -8 }}
                className="bg-white/50 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Expert Consulting</h3>
                <p className="text-muted-foreground mb-6">
                  Strategic guidance from AI experts to maximize your technology investments.
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            </AnimatedSection>
          </div>

          {/* CTA Section */}
          <AnimatedSection className="text-center" direction="up" delay={0.8}>
            <div className="bg-white/30 backdrop-blur-md rounded-3xl p-12 shadow-lg border border-white/20 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Briefcase className="w-8 h-8 text-accent" />
                <h3 className="text-2xl font-display font-bold text-foreground">
                  Ready to Get Started?
                </h3>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Transform your business with our comprehensive AI solutions. 
                Get personalized consultation and discover how we can optimize your operations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <GradientButton
                  onClick={() => navigate('/services')}
                  className="bg-gradient-to-r from-primary to-accent text-white hover:from-primary/90 hover:to-accent/90 px-8 py-3"
                >
                  <Settings className="w-5 h-5 mr-2" />
                  Explore Services
                </GradientButton>
                <Button
                  variant="outline"
                  onClick={() => navigate('/contact')}
                  className="px-8 py-3 border-2 hover:bg-primary hover:text-white transition-all duration-200"
                >
                  <User className="w-5 h-5 mr-2" />
                  Get Consultation
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Project Navigator Section */}
      <section id="platforms">
        <ProjectNavigator />
      </section>

      {/* Services Section */}
      <section id="services">
        <Services />
      </section>

      {/* About Section */}
      <section id="about">
        <About />
      </section>

      {/* Projects Section */}
      <section id="projects">
        <Projects />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>

      {/* Learning Modal */}
      <LearningModal
        isOpen={showLearningModal && !learningModalDismissed}
        onClose={() => setShowLearningModal(false)}
        onDismiss={handleLearningModalDismiss}
      />
    </div>
  );
}
