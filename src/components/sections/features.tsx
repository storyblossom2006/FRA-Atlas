import { FeatureCard } from "@/components/ui/feature-card";
import { 
  Database, 
  Bot, 
  Map, 
  BarChart3, 
  Satellite, 
  Users,
  Shield,
  Zap 
} from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      title: "Digital Claim Processing",
      description: "Comprehensive digitization of IFR, CR, and CFR claims with automated validation and tracking systems.",
      icon: <Database className="w-8 h-8" />,
      variant: "primary" as const
    },
    {
      title: "AI Asset Mapping", 
      description: "Machine learning algorithms for automated identification of forest resources, water bodies, and agricultural land.",
      icon: <Bot className="w-8 h-8" />,
      variant: "accent" as const  
    },
    {
      title: "Interactive WebGIS",
      description: "High-resolution mapping with layer controls, satellite imagery, and real-time data visualization.",
      icon: <Map className="w-8 h-8" />,
      variant: "default" as const
    },
    {
      title: "Decision Support System",
      description: "AI-powered recommendations for Central Sector Schemes integration and priority interventions.",
      icon: <BarChart3 className="w-8 h-8" />,
      variant: "primary" as const
    },
    {
      title: "Satellite Integration",
      description: "Real-time processing of Sentinel and Landsat imagery for monitoring forest cover and land use changes.",
      icon: <Satellite className="w-8 h-8" />,
      variant: "accent" as const
    },
    {
      title: "Community Access",
      description: "Mobile-friendly interface for tribal communities to check claim status and access granted rights information.",
      icon: <Users className="w-8 h-8" />,
      variant: "default" as const
    },
    {
      title: "Secure Data Management",
      description: "Enterprise-grade security with role-based access controls and audit trails for sensitive FRA data.",
      icon: <Shield className="w-8 h-8" />,
      variant: "primary" as const
    },
    {
      title: "Real-time Analytics",
      description: "Live dashboards with progress tracking, performance metrics, and customizable reporting tools.",
      icon: <Zap className="w-8 h-8" />,
      variant: "accent" as const
    }
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Comprehensive{" "}
            <span className="text-primary">Platform Features</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our integrated solution combines cutting-edge technology with deep understanding 
            of forest rights implementation challenges to deliver a complete digital ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>

        {/* Technology Stack Info */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-subtle rounded-lg p-8 border border-border">
            <h3 className="text-xl font-semibold mb-4">Built with Enterprise Technology</h3>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span className="bg-primary/10 px-3 py-1 rounded-full">React + TypeScript</span>
              <span className="bg-accent/10 px-3 py-1 rounded-full">Mapbox GL JS</span>
              <span className="bg-highlight/10 px-3 py-1 rounded-full">TensorFlow</span>
              <span className="bg-secondary/10 px-3 py-1 rounded-full">PostgreSQL + PostGIS</span>
              <span className="bg-primary/10 px-3 py-1 rounded-full">Node.js + Express</span>
              <span className="bg-accent/10 px-3 py-1 rounded-full">Docker + Kubernetes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}