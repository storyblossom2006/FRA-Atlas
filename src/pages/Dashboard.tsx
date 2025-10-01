import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut,
  BarChart3,
  Map,
  FileText,
  Upload,
  Database,
  Filter,
  Download,
  Users,
  TreePine,
  Droplets,
  Home,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  Menu,
  X
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from 'react-i18next';
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { MapboxMap } from "@/components/map/mapbox-map";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
import { LanguageToggle } from "@/components/ui/language-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip as UITooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--highlight))', 'hsl(var(--muted))'];

const claimTypeData = [
  { name: 'IFR', value: 45, count: 1080 },
  { name: 'CR', value: 35, count: 840 },
  { name: 'CFR', value: 20, count: 480 }
];

const claimStatusData = [
  { name: 'Approved', value: 42, count: 1008 },
  { name: 'Pending', value: 35, count: 840 },
  { name: 'Under Review', value: 18, count: 432 },
  { name: 'Rejected', value: 5, count: 120 }
];

const districtData = [
  { district: 'Bhubaneswar', claims: 320, approved: 280, pending: 40 },
  { district: 'Cuttack', claims: 280, approved: 220, pending: 60 },
  { district: 'Puri', claims: 240, approved: 200, pending: 40 },
  { district: 'Kendrapara', claims: 200, approved: 150, pending: 50 },
  { district: 'Ganjam', claims: 180, approved: 140, pending: 40 }
];

const timelineData = [
  { month: 'Jan', claims: 200, approved: 150 },
  { month: 'Feb', claims: 250, approved: 180 },
  { month: 'Mar', claims: 300, approved: 220 },
  { month: 'Apr', claims: 280, approved: 240 },
  { month: 'May', claims: 320, approved: 280 },
  { month: 'Jun', claims: 400, approved: 320 }
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out."
    });
  };

  const sidebarItems = [
    { id: 'overview', label: t('nav.home'), icon: BarChart3 },
    { id: 'claims', label: t('nav.claims'), icon: FileText },
    { id: 'atlas', label: 'GIS Atlas', icon: Map },
    { id: 'dss', label: 'DSS', icon: TrendingUp },
    { id: 'uploads', label: t('nav.uploads'), icon: Upload },
    { id: 'reports', label: t('nav.reports'), icon: Database },
    { id: 'settings', label: t('nav.settings'), icon: Settings }
  ];

  const kpiCards = [
    { 
      title: t('stats.totalClaims'), 
      value: 2400, 
      suffix: '', 
      icon: FileText, 
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      onClick: () => setActiveTab('claims'),
      tooltip: 'Click to view detailed claims management'
    },
    { 
      title: t('stats.pattalHolders'), 
      value: 1680, 
      suffix: '', 
      icon: Users, 
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      onClick: () => setActiveTab('claims'),
      tooltip: 'Click to view patta holders details'
    },
    { 
      title: t('stats.titlesGranted'), 
      value: 1008, 
      suffix: '', 
      icon: CheckCircle, 
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/20',
      onClick: () => setActiveTab('reports'),
      tooltip: 'Click to view title grant reports'
    },
    { 
      title: t('stats.villagesMapped'), 
      value: 456, 
      suffix: '', 
      icon: MapPin, 
      color: 'text-highlight',
      bgColor: 'bg-highlight/10',
      onClick: () => setActiveTab('atlas'),
      tooltip: 'Click to view village mapping in GIS Atlas'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <motion.div 
        className={`bg-card border-r border-border transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-16'
        }`}
        initial={false}
        animate={{ width: sidebarOpen ? 256 : 64 }}
      >
        <div className="p-4">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-forest rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-primary">{t('nav.atlas')}</h1>
                  <p className="text-xs text-muted-foreground">WebGIS DSS</p>
                </div>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <nav className="px-2 space-y-1">
          {sidebarItems.map((item) => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={`w-full justify-start ${!sidebarOpen && 'px-2'}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon className="w-4 h-4" />
              {sidebarOpen && <span className="ml-2">{item.label}</span>}
            </Button>
          ))}
        </nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Welcome, {user?.displayName}</h1>
              <Badge variant="outline">{user?.role}</Badge>
            </div>

            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search claims, villages, assets..."
                  className="pl-10 w-64"
                />
              </div>

              {/* Language Toggle */}
              <LanguageToggle />
              
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Notifications */}
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>

              {/* Profile Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-background">
                  <DropdownMenuLabel>{t('nav.profile')}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    {t('nav.settings')}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    {t('nav.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsContent value="overview" className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiCards.map((kpi, index) => (
                  <motion.div
                    key={kpi.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <TooltipProvider>
                      <UITooltip>
                        <TooltipTrigger asChild>
                          <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105" onClick={kpi.onClick}>
                            <CardContent className="p-6">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                                  <p className={`text-2xl font-bold ${kpi.color}`}>
                                    <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                                  </p>
                                </div>
                                <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                                  <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{kpi.tooltip}</p>
                        </TooltipContent>
                      </UITooltip>
                    </TooltipProvider>
                  </motion.div>
                ))}
              </div>

              {/* Charts and Map Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Claims Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Claims Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={claimTypeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {claimTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Map Panel */}
                <Card>
                  <CardHeader>
                    <CardTitle>Map Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="h-[300px] rounded-lg overflow-hidden">
                      <MapboxMap />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* District Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>District Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={districtData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="district" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="claims" fill="hsl(var(--primary))" name="Total Claims" />
                      <Bar dataKey="approved" fill="hsl(var(--accent))" name="Approved" />
                      <Bar dataKey="pending" fill="hsl(var(--highlight))" name="Pending" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>Claims Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={timelineData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="claims" stroke="hsl(var(--primary))" name="Claims Filed" />
                      <Line type="monotone" dataKey="approved" stroke="hsl(var(--accent))" name="Claims Approved" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="claims" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t('nav.claims')} Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Claims management interface would be implemented here with table, filters, and bulk actions.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="atlas" className="space-y-6">
              <Card className="h-[600px]">
                <CardHeader>
                  <CardTitle>Interactive GIS Atlas</CardTitle>
                </CardHeader>
                <CardContent className="p-0 h-full">
                  <MapboxMap />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="dss" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Decision Support System</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">DSS recommendations and scheme analysis would be implemented here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="uploads" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Data Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">File upload interface for shapefiles, GeoJSON, KML, and CSV would be implemented here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Reports & Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Detailed reports and analytics dashboard would be implemented here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t('nav.settings')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">User settings, preferences, and system configuration would be implemented here.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}