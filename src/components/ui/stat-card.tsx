import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: React.ReactNode;
  trend?: string;
  variant?: "default" | "primary" | "accent" | "highlight";
  className?: string;
}

export function StatCard({ 
  title, 
  value, 
  description, 
  icon, 
  trend,
  variant = "default",
  className 
}: StatCardProps) {
  const variants = {
    default: "border-border bg-card",
    primary: "border-primary/20 bg-gradient-forest text-primary-foreground",
    accent: "border-accent/20 bg-gradient-sky text-accent-foreground", 
    highlight: "border-highlight/20 bg-highlight/10 text-highlight-foreground"
  };

  return (
    <Card className={cn(
      "transition-all duration-300 hover:shadow-lg hover:scale-105 animate-fade-in",
      variants[variant],
      className
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {icon && <div className="text-lg">{icon}</div>}
              <p className="text-sm font-medium opacity-80">{title}</p>
            </div>
            <p className="text-3xl font-bold mb-1">{value}</p>
            {description && (
              <p className="text-sm opacity-70">{description}</p>
            )}
            {trend && (
              <p className="text-xs mt-2 font-medium opacity-60">{trend}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}