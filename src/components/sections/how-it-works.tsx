import { Card, CardContent } from "@/components/ui/card";
import { Database, Brain, Activity, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

export function HowItWorksSection() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: Database,
      title: t('howItWorks.ingest.title'),
      description: t('howItWorks.ingest.description'),
      color: "bg-gradient-sky",
      delay: 0
    },
    {
      icon: Brain,
      title: t('howItWorks.analyze.title'), 
      description: t('howItWorks.analyze.description'),
      color: "bg-gradient-forest",
      delay: 0.2
    },
    {
      icon: Activity,
      title: t('howItWorks.act.title'),
      description: t('howItWorks.act.description'),
      color: "bg-gradient-earth",
      delay: 0.4
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('howItWorks.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: step.delay, duration: 0.6 }}
              className="relative"
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-primary/10">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 ${step.color} rounded-xl flex items-center justify-center mx-auto mb-6`}>
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 text-primary">
                    {step.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>

              {/* Arrow connector (except for last item) */}
              {index < steps.length - 1 && (
                <motion.div 
                  className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: step.delay + 0.3 }}
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}