import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Layers, 
  ZoomIn, 
  Filter, 
  Download, 
  Eye,
  ToggleLeft,
  Map as MapIcon
} from "lucide-react";
import gisImage from "@/assets/gis-mockup.jpg";

export function GISPreviewSection() {
  const layers = [
    { name: "FRA Claims", count: "2.4M", active: true, color: "bg-primary" },
    { name: "Village Boundaries", count: "15K", active: true, color: "bg-accent" },
    { name: "Land Classification", count: "45M", active: false, color: "bg-highlight" },
    { name: "Water Bodies", count: "8.2K", active: true, color: "bg-info" },
    { name: "CFR Areas", count: "1.8K", active: false, color: "bg-secondary" },
  ];

  const tools = [
    { icon: <ZoomIn className="w-4 h-4" />, label: "Zoom" },
    { icon: <Filter className="w-4 h-4" />, label: "Filter" },
    { icon: <Download className="w-4 h-4" />, label: "Export" },
    { icon: <Eye className="w-4 h-4" />, label: "Measure" },
  ];

  return (
    <section id="atlas" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Interactive{" "}
            <span className="text-primary">WebGIS Atlas</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore forest rights data through powerful mapping tools with real-time satellite imagery, 
            multi-layer visualization, and advanced spatial analysis capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Layer Controls */}
          <div className="lg:col-span-1">
            <Card className="h-fit">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Map Layers</h3>
                </div>
                
                <div className="space-y-3">
                  {layers.map((layer, index) => (
                    <div 
                      key={layer.name}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors animate-slide-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${layer.color}`}></div>
                        <div>
                          <div className="text-sm font-medium">{layer.name}</div>
                          <div className="text-xs text-muted-foreground">{layer.count} features</div>
                        </div>
                      </div>
                      <ToggleLeft className={`w-5 h-5 transition-colors ${
                        layer.active ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                    </div>
                  ))}
                </div>

                {/* Tools */}
                <div className="mt-6 pt-4 border-t border-border">
                  <h4 className="text-sm font-medium mb-3">Map Tools</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {tools.map((tool, index) => (
                      <Button 
                        key={tool.label}
                        variant="outline" 
                        size="sm" 
                        className="justify-start text-xs animate-scale-in"
                        style={{ animationDelay: `${index * 0.1 + 0.5}s` }}
                      >
                        {tool.icon}
                        <span className="ml-1">{tool.label}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Mockup */}
          <div className="lg:col-span-3">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative group">
                  <img 
                    src={gisImage} 
                    alt="WebGIS Atlas Interface"
                    className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Map Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Map Controls Overlay */}
                  <div className="absolute top-4 right-4 space-y-2">
                    <div className="bg-background/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                      <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                        <MapIcon className="w-4 h-4 text-primary-foreground" />
                      </div>
                    </div>
                  </div>

                  {/* Feature Info Panel */}
                  <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-sm animate-slide-in">
                    <h4 className="font-semibold text-sm mb-2">Selected Feature</h4>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div>Village: Khargaon, Betul District</div>
                      <div>FRA Status: Title Granted</div>
                      <div>Area: 45.2 hectares</div>
                      <div>Beneficiaries: 23 families</div>
                    </div>
                    <Button size="sm" variant="outline" className="mt-3 text-xs">
                      View Details
                    </Button>
                  </div>

                  {/* Interactive Elements */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button size="lg" className="bg-primary/90 backdrop-blur-sm">
                      <MapIcon className="w-5 h-5 mr-2" />
                      Launch Full Atlas
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="animate-fade-in">
            <div className="text-2xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-muted-foreground">Data Layers Available</div>
          </div>
          <div className="animate-fade-in" style={{animationDelay: "0.1s"}}>
            <div className="text-2xl font-bold text-accent mb-2">Real-time</div>
            <div className="text-sm text-muted-foreground">Satellite Data Sync</div>
          </div>
          <div className="animate-fade-in" style={{animationDelay: "0.2s"}}>
            <div className="text-2xl font-bold text-highlight mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">System Availability</div>
          </div>
        </div>
      </div>
    </section>
  );
}