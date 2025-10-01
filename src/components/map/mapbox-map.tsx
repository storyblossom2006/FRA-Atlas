import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Navigation,
  Satellite,
  Map as MapIcon,
  Download,
  Ruler,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { showToast } from '@/components/ui/toast-notifications';

// Mock Mapbox token - in production, this would come from environment variables
const MAPBOX_TOKEN = 'pk.your_mapbox_token_here';

interface MapboxMapProps {
  className?: string;
  onFeatureClick?: (feature: any) => void;
  selectedLayers?: string[];
  center?: [number, number];
  zoom?: number;
}

export function MapboxMap({ 
  className, 
  onFeatureClick,
  selectedLayers = [],
  center = [78.9629, 20.5937], // Center of India
  zoom = 5
}: MapboxMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentZoom, setCurrentZoom] = useState(zoom);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [basemap, setBasemap] = useState<'streets' | 'satellite'>('streets');

  useEffect(() => {
    if (!mapContainer.current) return;

    // For demo purposes, we'll show a warning about the Mapbox token
    if (MAPBOX_TOKEN === 'pk.your_mapbox_token_here') {
      showToast.warning('Mapbox Token Required', 'Add your Mapbox token to enable full map functionality');
      return;
    }

    mapboxgl.accessToken = MAPBOX_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: basemap === 'streets' ? 'mapbox://styles/mapbox/streets-v12' : 'mapbox://styles/mapbox/satellite-v9',
      center: center,
      zoom: zoom,
      projection: 'mercator'
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    map.current.addControl(new mapboxgl.ScaleControl(), 'bottom-left');

    map.current.on('load', () => {
      setIsLoaded(true);
      
      // Add mock FRA claims data
      map.current?.addSource('fra-claims', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              properties: {
                id: '1',
                village: 'Khargaon',
                district: 'Betul',
                state: 'Madhya Pradesh',
                claimType: 'IFR',
                status: 'Granted',
                area: 45.2,
                beneficiaries: 23
              },
              geometry: {
                type: 'Point',
                coordinates: [77.7064, 21.9077]
              }
            },
            {
              type: 'Feature',
              properties: {
                id: '2',
                village: 'Dhamtari',
                district: 'Dhamtari',
                state: 'Chhattisgarh',
                claimType: 'CFR',
                status: 'Pending',
                area: 128.5,
                beneficiaries: 67
              },
              geometry: {
                type: 'Point',
                coordinates: [81.5498, 20.7064]
              }
            }
          ]
        }
      });

      map.current?.addLayer({
        id: 'fra-claims-layer',
        type: 'circle',
        source: 'fra-claims',
        paint: {
          'circle-radius': 8,
          'circle-color': [
            'match',
            ['get', 'status'],
            'Granted', '#22c55e',
            'Pending', '#f59e0b',
            'Rejected', '#ef4444',
            '#94a3b8'
          ],
          'circle-stroke-width': 2,
          'circle-stroke-color': '#ffffff'
        }
      });

      // Add click handler
      map.current?.on('click', 'fra-claims-layer', (e) => {
        if (e.features?.[0] && onFeatureClick) {
          onFeatureClick(e.features[0]);
        }
      });

      map.current?.on('mouseenter', 'fra-claims-layer', () => {
        if (map.current) {
          map.current.getCanvas().style.cursor = 'pointer';
        }
      });

      map.current?.on('mouseleave', 'fra-claims-layer', () => {
        if (map.current) {
          map.current.getCanvas().style.cursor = '';
        }
      });
    });

    map.current.on('zoom', () => {
      setCurrentZoom(map.current?.getZoom() || zoom);
    });

    return () => map.current?.remove();
  }, [basemap]);

  const zoomIn = () => {
    map.current?.zoomIn();
  };

  const zoomOut = () => {
    map.current?.zoomOut();
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      mapContainer.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  };

  const switchBasemap = (newBasemap: 'streets' | 'satellite') => {
    setBasemap(newBasemap);
  };

  const exportMap = () => {
    if (map.current) {
      const canvas = map.current.getCanvas();
      const link = document.createElement('a');
      link.download = 'fra-atlas-map.png';
      link.href = canvas.toDataURL();
      link.click();
      showToast.success('Map exported successfully');
    }
  };

  return (
    <div className={cn("relative w-full h-full", className)}>
      <div ref={mapContainer} className="w-full h-full rounded-lg" />
      
      {/* Map Controls */}
      <div className="absolute top-4 left-4 space-y-2">
        <Card className="shadow-lg">
          <CardContent className="p-2">
            <div className="flex flex-col gap-1">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={zoomIn}
                className="p-2"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={zoomOut}
                className="p-2"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={toggleFullscreen}
                className="p-2"
              >
                <Maximize className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Basemap Switcher */}
        <Card className="shadow-lg">
          <CardContent className="p-2">
            <div className="flex flex-col gap-1">
              <Button 
                variant={basemap === 'streets' ? 'default' : 'ghost'}
                size="sm" 
                onClick={() => switchBasemap('streets')}
                className="p-2"
              >
                <MapIcon className="w-4 h-4" />
              </Button>
              <Button 
                variant={basemap === 'satellite' ? 'default' : 'ghost'}
                size="sm" 
                onClick={() => switchBasemap('satellite')}
                className="p-2"
              >
                <Satellite className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map Tools */}
      <div className="absolute top-4 right-4">
        <Card className="shadow-lg">
          <CardContent className="p-2">
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" className="p-2">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Ruler className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={exportMap}
                className="p-2"
              >
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Bar */}
      <div className="absolute bottom-4 left-4">
        <Card className="shadow-lg">
          <CardContent className="p-2">
            <div className="text-xs text-muted-foreground">
              Zoom: {currentZoom.toFixed(1)} | {isLoaded ? 'Loaded' : 'Loading...'}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}