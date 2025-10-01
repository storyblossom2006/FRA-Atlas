import { Button } from "@/components/ui/button";
import { ArrowRight, Map, Zap, Users } from "lucide-react";
import heroImage from "@/assets/hero-forest.jpg";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Forest Rights Act Digital Platform" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-gradient-forest rounded-lg flex items-center justify-center">
                <Map className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-primary-foreground/80 font-medium">Government of India Initiative</span>
            </div>

            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t('hero.title')}{" "}
              <br />
              <span className="text-highlight">{t('hero.subtitle')}</span>
            </motion.h1>

            <motion.p 
              className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed max-w-3xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t('hero.description')}
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button size="lg" className="bg-highlight text-highlight-foreground hover:bg-highlight/90 text-lg px-8">
                <Map className="w-5 h-5 mr-2" />
                {t('hero.exploreAtlas')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 backdrop-blur-sm bg-white/10"
                onClick={() => {
                  const problemSection = document.getElementById('problem-solution');
                  problemSection?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Users className="w-5 h-5 mr-2" />
                {t('hero.learnMore')}
              </Button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-highlight mb-1">
                  <AnimatedCounter value={2400000} suffix="+" />
                </div>
                <div className="text-sm text-primary-foreground/80">{t('stats.claimsDigitized')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-highlight mb-1">
                  <AnimatedCounter value={15000} suffix="+" />
                </div>
                <div className="text-sm text-primary-foreground/80">{t('stats.villagesMapped')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-highlight mb-1">
                  <AnimatedCounter value={87} suffix="%" />
                </div>
                <div className="text-sm text-primary-foreground/80">{t('stats.cssoCoverage')}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-8 right-8 hidden lg:block animate-pulse-gentle">
        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Zap className="w-8 h-8 text-accent" />
        </div>
      </div>
    </section>
  );
}