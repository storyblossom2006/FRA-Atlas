import { Button } from "@/components/ui/button";
import { MapPin, Menu, User } from "lucide-react";
import { useState } from "react";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useTranslation } from 'react-i18next';
import { motion } from "framer-motion";

export function Header() {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-forest rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex items-center justify-center">
              <h1 className="text-xl font-bold text-primary">GeoSyncGIS</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#atlas" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.atlas')}
            </a>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.features')}
            </a>
            <a href="#impact" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.impact')}
            </a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.about')}
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <ThemeToggle />
            <Button variant="outline" size="sm" className="hidden sm:flex" asChild>
              <a href="/login">
                <User className="w-4 h-4 mr-2" />
                {t('nav.login')}
              </a>
            </Button>
            <Button size="sm" className="bg-gradient-forest">
              {t('hero.exploreAtlas')}
            </Button>
            
            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-3">
              <a href="#atlas" className="text-sm font-medium hover:text-primary transition-colors py-2">
                Atlas
              </a>
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors py-2">
                Features
              </a>
              <a href="#impact" className="text-sm font-medium hover:text-primary transition-colors py-2">
                Impact
              </a>
              <a href="#about" className="text-sm font-medium hover:text-primary transition-colors py-2">
                About
              </a>
              <Button variant="outline" size="sm" className="self-start mt-2" asChild>
                <a href="/login">
                  <User className="w-4 h-4 mr-2" />
                  Login
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}