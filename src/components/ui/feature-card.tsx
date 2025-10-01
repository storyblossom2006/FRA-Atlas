import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  variant?: "default" | "primary" | "accent";
  className?: string;
}

export function FeatureCard({ 
  title, 
  description, 
  icon, 
  variant = "default",
  className 
}: FeatureCardProps) {
  const variants = {
    default: "border-border hover:border-primary/30",
    primary: "border-primary/20 hover:border-primary/50 hover:bg-primary/5",
    accent: "border-accent/20 hover:border-accent/50 hover:bg-accent/5"
  };

  return (
    <Card className={cn(
      "transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in group",
      variants[variant],
      className
    )}>
      <CardHeader className="text-center pb-4">
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-forest text-primary-foreground group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}