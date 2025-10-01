import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, ArrowRight, Users, Briefcase } from "lucide-react";
import communityImage from "@/assets/community-impact.jpg";

export function ImpactSection() {
  const testimonials = [
    {
      quote: "The digital platform has revolutionized how we process FRA claims. What used to take months now takes weeks, and the transparency has increased community trust significantly.",
      author: "Dr. Rajesh Kumar",
      role: "District Collector, Betul, MP",
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      quote: "For the first time, we can see the exact status of our forest rights application. The mobile interface makes it easy for our community elders to track progress.",
      author: "Sita Devi",
      role: "Gram Sabha Secretary, Khargaon Village",
      icon: <Users className="w-5 h-5" />
    },
    {
      quote: "The AI recommendations for scheme integration have helped us identify priority villages for water and livelihood interventions more effectively than ever before.",
      author: "Mr. A.K. Sharma",
      role: "Joint Secretary, Ministry of Tribal Affairs",
      icon: <Briefcase className="w-5 h-5" />
    }
  ];

  const impactMetrics = [
    { value: "45%", label: "Faster Claim Processing" },
    { value: "92%", label: "Data Accuracy Rate" },
    { value: "67%", label: "Reduced Paperwork" },
    { value: "156%", label: "Improved Transparency" }
  ];

  return (
    <section id="impact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Real{" "}
            <span className="text-primary">Impact Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transforming forest rights implementation through technology, creating positive 
            change for tribal communities and government departments across India.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Community Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-xl shadow-2xl group">
              <img 
                src={communityImage} 
                alt="Tribal community empowerment through forest rights"
                className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent"></div>
              
              {/* Overlay Text */}
              <div className="absolute bottom-6 left-6 text-primary-foreground">
                <h3 className="text-xl font-semibold mb-2">Community Empowerment</h3>
                <p className="text-sm opacity-90">Digital forest rights for inclusive development</p>
              </div>
            </div>

            {/* Floating Metrics */}
            <div className="absolute -top-4 -right-4 bg-gradient-forest rounded-lg p-4 shadow-lg text-primary-foreground animate-pulse-gentle">
              <div className="text-2xl font-bold">2.4M+</div>
              <div className="text-xs opacity-80">Lives Impacted</div>
            </div>
          </div>

          {/* Impact Metrics */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4">Measurable Impact</h3>
              <p className="text-muted-foreground mb-6">
                Our platform has delivered quantifiable improvements in efficiency, 
                accuracy, and transparency across the FRA implementation process.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {impactMetrics.map((metric, index) => (
                <Card 
                  key={metric.label}
                  className="text-center transition-all duration-300 hover:shadow-lg hover:scale-105 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button className="bg-gradient-forest w-full">
              <ArrowRight className="w-4 h-4 mr-2" />
              View Detailed Impact Report
            </Button>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.author}
              className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary mb-4" />
                <blockquote className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-forest rounded-full flex items-center justify-center text-primary-foreground">
                    {testimonial.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.author}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partner Logos Section */}
        <div className="mt-16 text-center">
          <h3 className="text-lg font-semibold mb-8 text-muted-foreground">
            Supported by Government of India Initiatives
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="bg-muted/50 px-6 py-3 rounded-lg text-sm font-medium">
              Ministry of Tribal Affairs
            </div>
            <div className="bg-muted/50 px-6 py-3 rounded-lg text-sm font-medium">
              Digital India
            </div>
            <div className="bg-muted/50 px-6 py-3 rounded-lg text-sm font-medium">
              ISRO
            </div>
            <div className="bg-muted/50 px-6 py-3 rounded-lg text-sm font-medium">
              National Informatics Centre
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}