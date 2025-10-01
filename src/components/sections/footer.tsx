import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Mail, 
  Phone, 
  ExternalLink,
  FileText,
  Users,
  Shield,
  Globe
} from "lucide-react";

export function Footer() {
  const quickLinks = [
    { name: "FRA Guidelines", href: "#" },
    { name: "User Manual", href: "#" },
    { name: "API Documentation", href: "#" },
    { name: "Training Resources", href: "#" },
    { name: "Support Portal", href: "#" },
    { name: "Data Privacy Policy", href: "#" }
  ];

  const resources = [
    { name: "Community Portal", href: "#", icon: <Users className="w-4 h-4" /> },
    { name: "Analytics Dashboard", href: "#", icon: <FileText className="w-4 h-4" /> },
    { name: "Mobile App", href: "#", icon: <Globe className="w-4 h-4" /> },
    { name: "Security Center", href: "#", icon: <Shield className="w-4 h-4" /> }
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-forest rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">GeoSyncGIS</h3>
                <p className="text-sm opacity-80">AI-powered WebGIS DSS</p>
              </div>
            </div>
            
            <p className="text-sm opacity-90 leading-relaxed mb-6 max-w-md">
              Comprehensive digital platform for monitoring and implementing the Forest Rights Act 
              with cutting-edge AI insights, interactive mapping, and decision support systems.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 opacity-70" />
                <span>fra.atlas@gov.in</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 opacity-70" />
                <span>+91-11-2467-XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 opacity-70" />
                <span>Shastri Bhawan, New Delhi - 110001</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors flex items-center gap-2"
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <div className="space-y-3">
              {resources.map((resource) => (
                <a 
                  key={resource.name}
                  href={resource.href}
                  className="flex items-center gap-3 text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors group"
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    {resource.icon}
                  </div>
                  {resource.name}
                </a>
              ))}
            </div>

            {/* Language Selection */}
            <div className="mt-6">
              <h5 className="text-sm font-medium mb-2">Language</h5>
              <Button variant="outline" size="sm" className="text-xs border-white/50 text-white hover:bg-white hover:text-primary bg-white/10">
                <Globe className="w-3 h-3 mr-2" />
                English ▼
              </Button>
            </div>
          </div>
        </div>

        {/* Government Logos Section */}
        <div className="border-t border-secondary-foreground/20 py-8">
          <div className="text-center mb-6">
            <h4 className="text-sm font-medium opacity-80 mb-4">Government of India Initiative</h4>
            <div className="flex flex-wrap justify-center items-center gap-8">
              <div className="bg-background/10 px-4 py-2 rounded-lg text-xs font-medium">
                Ministry of Tribal Affairs
              </div>
              <div className="bg-background/10 px-4 py-2 rounded-lg text-xs font-medium">
                Digital India
              </div>
              <div className="bg-background/10 px-4 py-2 rounded-lg text-xs font-medium">
                National Informatics Centre
              </div>
              <div className="bg-background/10 px-4 py-2 rounded-lg text-xs font-medium">
                ISRO
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-secondary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-80">
            <div>
              © 2024 Government of India. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
              <a href="#" className="hover:text-primary transition-colors">RTI</a>
            </div>
          </div>
          
          <div className="text-center mt-4 text-xs opacity-60">
            Last updated: {new Date().toLocaleDateString('en-IN')} | Version 2.1.0
          </div>
        </div>
      </div>
    </footer>
  );
}