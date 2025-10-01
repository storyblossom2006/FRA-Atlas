import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

export function ProblemSolutionSection() {
  const { t } = useTranslation();

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <section id="problem-solution" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Problem Section */}
          <motion.div {...fadeInUp}>
            <Card className="h-full border-destructive/20 bg-destructive/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-destructive" />
                  </div>
                  <h2 className="text-2xl font-bold text-destructive">
                    {t('problem.title')}
                  </h2>
                </div>
                
                <p className="text-lg text-muted-foreground mb-6">
                  {t('problem.description')}
                </p>
                
                <ul className="space-y-4 mb-6">
                  {(t('problem.points', { returnObjects: true }) as string[]).map((point: string, index: number) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{point}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                  <p className="text-sm font-medium text-destructive">
                    {t('problem.impact')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Solution Section */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <Card className="h-full border-primary/20 bg-primary/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-forest rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">
                    {t('solution.title')}
                  </h2>
                </div>
                
                <p className="text-lg text-muted-foreground mb-6">
                  {t('solution.description')}
                </p>
                
                <ul className="space-y-4 mb-6">
                  {(t('solution.points', { returnObjects: true }) as string[]).map((point: string, index: number) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{point}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <div className="p-4 bg-gradient-forest rounded-lg">
                  <p className="text-sm font-medium text-primary-foreground">
                    {t('solution.outcomes')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}