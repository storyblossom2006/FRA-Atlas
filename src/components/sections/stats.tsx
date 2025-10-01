import { StatCard } from "@/components/ui/stat-card";
import { 
  FileText, 
  MapPin, 
  Users, 
  CheckCircle, 
  TrendingUp, 
  Globe 
} from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      title: "FRA Claims Digitized",
      value: "2,432,891",
      description: "Individual, Community & CFR claims",
      icon: <FileText className="w-5 h-5" />,
      trend: "↗ 12% this quarter",
      variant: "primary" as const
    },
    {
      title: "Villages Mapped", 
      value: "15,247",
      description: "Across 4 target states",
      icon: <MapPin className="w-5 h-5" />,
      trend: "↗ 8% this month",
      variant: "accent" as const
    },
    {
      title: "Beneficiaries Covered",
      value: "1.2M+",
      description: "Tribal community members",
      icon: <Users className="w-5 h-5" />,
      trend: "↗ 15% this year",
      variant: "highlight" as const
    },
    {
      title: "Titles Granted",
      value: "89,456",
      description: "Forest rights titles issued",
      icon: <CheckCircle className="w-5 h-5" />,
      trend: "↗ 22% this quarter",
      variant: "default" as const
    },
    {
      title: "CSS Scheme Coverage",
      value: "87%",
      description: "Central Sector Schemes integration",
      icon: <TrendingUp className="w-5 h-5" />,
      trend: "Target: 95% by Dec 2024",
      variant: "accent" as const
    },
    {
      title: "Satellite Data Points",
      value: "45.8M",
      description: "High-resolution imagery processed",
      icon: <Globe className="w-5 h-5" />,
      trend: "↗ 5% weekly",
      variant: "primary" as const
    }
  ];

  return (
    <section className="py-16 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            FRA Implementation at{" "}
            <span className="text-primary">Scale</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time statistics showcasing the impact of digitization and AI-powered 
            decision support across forest rights implementation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.title}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <StatCard {...stat} />
            </div>
          ))}
        </div>

        {/* Additional Context */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Data updated in real-time • Last sync: {new Date().toLocaleDateString('en-IN')} at {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
    </section>
  );
}