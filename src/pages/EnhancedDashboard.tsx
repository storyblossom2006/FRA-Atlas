import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, Search, Bell, User, Settings, LogOut, BarChart3, Map,
  FileText, Upload, Database, Filter, Download, Users, TreePine,
  Droplets, Home, TrendingUp, AlertCircle, CheckCircle, Clock,
  XCircle, Menu, X, MapIcon, Eye, Edit, MoreHorizontal, Plus,
  RefreshCw, History, Calendar, ToggleLeft, ToggleRight, Trash2,
  Globe, Languages, ChevronDown, ZoomIn, ZoomOut, RotateCcw,
  Ruler, Paperclip, Target, LayersIcon, Satellite, BookOpen,
  Award, DollarSign, Activity, Phone, Mail, Camera, Lock,
  Volume2, VolumeX, Monitor, Moon, Sun, Info, Share2,
  Layers, Locate, Save, Maximize2, MinusCircle, PlusCircle,
  BarChart2, Percent, Hash, PieChart, AlertTriangle
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from 'react-i18next';
import '../i18n';
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, Legend, LineChart as RechartsLineChart, Line, AreaChart as RechartsAreaChart, Area } from 'recharts';
import { LanguageToggle } from "@/components/ui/language-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tooltip as UITooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--highlight))', 'hsl(var(--muted))', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

// Enhanced chart colors for better visibility
const CHART_COLORS = {
  primary: 'hsl(var(--primary))',
  accent: 'hsl(var(--accent))',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
  purple: '#8B5CF6',
  orange: '#F97316'
};

const claimTypeData = [
  { name: 'IFR', value: 45, count: 1080 },
  { name: 'CR', value: 35, count: 840 },
  { name: 'CFR', value: 20, count: 480 }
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

export default function EnhancedDashboard() {
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [trendsFilter, setTrendsFilter] = useState("1 month");
  const [chartType, setChartType] = useState('pie'); // pie or bar for claims distribution
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New claim submitted by Ramesh Kumar', type: 'info', time: '2 min ago', read: false },
    { id: 2, title: 'File upload completed successfully', type: 'success', time: '5 min ago', read: false },
    { id: 3, title: 'System maintenance scheduled for tonight', type: 'warning', time: '1 hour ago', read: true },
    { id: 4, title: 'Monthly report generated', type: 'success', time: '2 hours ago', read: true },
    { id: 5, title: 'New scheme recommendation available', type: 'info', time: '3 hours ago', read: false }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language || 'en');
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadQueue, setUploadQueue] = useState([
    { 
      id: 1,
      name: 'claims_batch_001.xlsx', 
      size: '2.3 MB', 
      progress: 100, 
      status: 'Complete', 
      type: 'Excel',
      records: 456,
      uploaded: '2 min ago'
    },
    { 
      id: 2,
      name: 'village_boundaries.shp', 
      size: '8.7 MB', 
      progress: 75, 
      status: 'Uploading', 
      type: 'Shapefile',
      records: null,
      uploaded: 'In progress'
    },
    { 
      id: 3,
      name: 'forest_survey_2024.pdf', 
      size: '15.2 MB', 
      progress: 0, 
      status: 'Queued', 
      type: 'PDF',
      records: null,
      uploaded: 'Pending'
    },
    { 
      id: 4,
      name: 'invalid_format.txt', 
      size: '1.1 MB', 
      progress: 0, 
      status: 'Error', 
      type: 'Text',
      records: null,
      uploaded: 'Failed'
    }
  ]);

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out."
    });
  };

  const sidebarItems = [
    { id: 'overview', label: t('nav.home'), icon: Home },
    { id: 'claims', label: t('nav.claims'), icon: FileText },
    { id: 'atlas', label: t('nav.atlas'), icon: Map },
    { id: 'dss', label: t('dss.title'), icon: TrendingUp },
    { id: 'uploads', label: t('nav.uploads'), icon: Upload },
    { id: 'reports', label: t('nav.reports'), icon: Database },
    { id: 'settings', label: t('nav.settings'), icon: Settings }
  ];

  const kpiCards = [
    { 
      title: t('stats.totalClaims'), 
      value: 2400, 
      icon: FileText, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
      onClick: () => setActiveTab('claims'),
      tooltip: 'Total forest rights claims submitted',
      lastUpdated: '2 min ago',
      trend: '+12%',
      trendUp: true
    },
    { 
      title: t('stats.pattalHolders'), 
      value: 1680, 
      icon: Users, 
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
      onClick: () => setActiveTab('claims'),
      tooltip: 'Active patta holders in the system',
      lastUpdated: '5 min ago',
      trend: '+8%',
      trendUp: true
    },
    { 
      title: t('stats.titlesGranted'), 
      value: 1008, 
      icon: Award, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      iconBg: 'bg-purple-100 dark:bg-purple-900/30',
      onClick: () => setActiveTab('reports'),
      tooltip: 'Forest rights titles successfully granted',
      lastUpdated: '10 min ago',
      trend: '+15%',
      trendUp: true
    },
    { 
      title: t('stats.villagesMapped'), 
      value: 456, 
      icon: MapPin, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      iconBg: 'bg-orange-100 dark:bg-orange-900/30',
      onClick: () => setActiveTab('atlas'),
      tooltip: 'Villages mapped in GIS system',
      lastUpdated: '15 min ago',
      trend: '+5%',
      trendUp: true
    }
  ];

  // Enhanced smart search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 2) {
      const mockResults = [
        { type: 'claim', id: 'FRA-2024-001', title: 'Ramesh Kumar - Kandhamal', description: 'IFR claim pending review' },
        { type: 'village', id: 'VIL-001', title: 'Kandhamal Village', description: '23 active claims, 45 households' },
        { type: 'user', id: 'USR-001', title: 'Officer Priya Sharma', description: 'Claims verification officer' },
        { type: 'asset', id: 'AST-001', title: 'Water Body - Lake Chilika', description: 'Community water resource' }
      ].filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(mockResults);
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  };

  // Mark notification as read
  const markAsRead = (notificationId: number) => {
    setNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
    setUnreadNotifications(prev => Math.max(0, prev - 1));
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadNotifications(0);
  };

  // Language change handler
  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
    // Change i18n language
    i18n.changeLanguage(lang);
    
    const languageNames = {
      'en': 'English',
      'hi': 'हिंदी (Hindi)',
      'od': 'ଓଡ଼ିଆ (Odia)',
      'te': 'తెలుగు (Telugu)',
      'bn': 'বাংলা (Bangla)'
    };
    
    toast({
      title: t('common.success') || "Language Changed",
      description: `Interface language changed to ${languageNames[lang] || lang}`
    });
  };

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // File upload handlers
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    processFiles(files);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files);
    processFiles(files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const processFiles = (files) => {
    files.forEach((file) => {
      const fileExtension = file.name.split('.').pop().toLowerCase();
      const allowedTypes = ['xlsx', 'xls', 'csv', 'pdf', 'shp', 'kml', 'jpg', 'jpeg', 'png'];
      
      const fileType = 
        ['xlsx', 'xls'].includes(fileExtension) ? 'Excel' :
        fileExtension === 'csv' ? 'CSV' :
        fileExtension === 'pdf' ? 'PDF' :
        ['shp', 'kml'].includes(fileExtension) ? 'Shapefile' :
        ['jpg', 'jpeg', 'png'].includes(fileExtension) ? 'Image' :
        'Other';

      const fileSize = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      
      const newFile = {
        name: file.name,
        size: fileSize,
        progress: 0,
        status: allowedTypes.includes(fileExtension) ? 'Queued' : 'Error',
        type: fileType,
        records: null,
        uploaded: 'Just now',
        id: Date.now() + Math.random()
      };

      // Add to upload queue
      setUploadQueue(prev => [newFile, ...prev]);
      
      // Simulate upload process if file is valid
      if (allowedTypes.includes(fileExtension)) {
        simulateUpload(newFile.id);
      }
    });
    
    toast({
      title: "Files Added",
      description: `${files.length} file(s) added to upload queue`
    });
  };

  const simulateUpload = (fileId) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Update file status to complete
        setUploadQueue(prev => prev.map(file => 
          file.id === fileId 
            ? { 
                ...file, 
                progress: 100, 
                status: 'Complete', 
                uploaded: 'Just completed',
                records: Math.floor(Math.random() * 500) + 100
              }
            : file
        ));
        
        // Add to uploaded files (recent uploads)
        setUploadQueue(prev => {
          const completedFile = prev.find(f => f.id === fileId);
          if (completedFile) {
            setUploadedFiles(prevUploaded => [{
              name: completedFile.name,
              type: completedFile.type,
              size: completedFile.size,
              records: completedFile.records,
              date: new Date().toISOString().split('T')[0],
              status: 'Processed'
            }, ...prevUploaded]);
          }
          return prev;
        });
        
        toast({
          title: "Upload Complete",
          description: `File uploaded and processed successfully`
        });
      } else {
        // Update progress
        setUploadQueue(prev => prev.map(file => 
          file.id === fileId 
            ? { 
                ...file, 
                progress: Math.floor(progress), 
                status: 'Uploading',
                uploaded: 'In progress'
              }
            : file
        ));
      }
    }, 200);
  };

  const retryUpload = (fileId) => {
    setUploadQueue(prev => prev.map(file => 
      (file.id || file.name) === fileId 
        ? { ...file, progress: 0, status: 'Queued', uploaded: 'Retrying...' }
        : file
    ));
    
    setTimeout(() => simulateUpload(fileId), 500);
  };

  const clearUploadQueue = () => {
    setUploadQueue([]);
    toast({
      title: "Queue Cleared",
      description: "All files removed from upload queue"
    });
  };

  const clearUploadHistory = () => {
    setUploadedFiles([]);
    toast({
      title: "New Uploads Cleared",
      description: "Recently uploaded files have been cleared from history"
    });
  };

  const getTrendsData = (filter: string) => {
    switch (filter) {
      case 'last 7 days':
        return [
          { period: 'Mon', claims: 12, approved: 8, rejected: 2 },
          { period: 'Tue', claims: 18, approved: 14, rejected: 3 },
          { period: 'Wed', claims: 22, approved: 16, rejected: 4 },
          { period: 'Thu', claims: 15, approved: 11, rejected: 2 },
          { period: 'Fri', claims: 28, approved: 20, rejected: 5 },
          { period: 'Sat', claims: 24, approved: 18, rejected: 4 },
          { period: 'Sun', claims: 20, approved: 15, rejected: 3 }
        ];
      case '6 months':
        return [
          { period: 'Jul', claims: 180, approved: 145, rejected: 25 },
          { period: 'Aug', claims: 220, approved: 185, rejected: 28 },
          { period: 'Sep', claims: 195, approved: 165, rejected: 22 },
          { period: 'Oct', claims: 240, approved: 198, rejected: 32 },
          { period: 'Nov', claims: 285, approved: 235, rejected: 38 },
          { period: 'Dec', claims: 320, approved: 275, rejected: 35 }
        ];
      case '1 year':
        return [
          { period: 'Q1 2023', claims: 580, approved: 485, rejected: 75 },
          { period: 'Q2 2023', claims: 640, approved: 545, rejected: 82 },
          { period: 'Q3 2023', claims: 720, approved: 615, rejected: 88 },
          { period: 'Q4 2023', claims: 780, approved: 668, rejected: 95 }
        ];
      default:
        return [
          { period: 'Week 1', claims: 65, approved: 52, rejected: 8 },
          { period: 'Week 2', claims: 78, approved: 64, rejected: 12 },
          { period: 'Week 3', claims: 92, approved: 76, rejected: 14 },
          { period: 'Week 4', claims: 85, approved: 70, rejected: 11 }
        ];
    }
  };

  const trendsData = getTrendsData(trendsFilter);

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
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <TreePine className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-primary">GeoSyncGIS</h1>
                  <p className="text-xs text-muted-foreground">Admin Dashboard</p>
                </div>
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)}>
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
        {/* Enhanced Top Header with Smart Search and Notifications */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">{t('nav.dashboard')}</h1>
              <Badge variant="outline">{user?.role}</Badge>
            </div>

            <div className="flex items-center gap-4">
              {/* Enhanced Smart Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder={t('dashboard.search') || "Search claims, villages, users, assets..."} 
                  className="pl-10 w-80" 
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                />
                
                {/* Search Results Dropdown */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-md shadow-lg z-50 max-h-80 overflow-auto">
                    <div className="p-2 text-xs text-muted-foreground border-b">
                      {searchResults.length} results found
                    </div>
                    {searchResults.map((result) => (
                      <div 
                        key={result.id} 
                        className="p-3 hover:bg-muted cursor-pointer border-b border-border/50 last:border-0"
                        onClick={() => {
                          toast({ title: "Opening", description: `Navigating to ${result.title}` });
                          setShowSearchResults(false);
                          setSearchQuery('');
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {result.type}
                          </Badge>
                          <span className="font-medium">{result.title}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{result.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Language Toggle */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Globe className="w-4 h-4 mr-2" />
                    {currentLanguage === 'en' ? 'EN' : 
                     currentLanguage === 'hi' ? 'हिं' : 
                     currentLanguage === 'od' ? 'ଓଡ଼ି' :
                     currentLanguage === 'te' ? 'తె' :
                     currentLanguage === 'bn' ? 'বাং' : 'EN'}
                    <ChevronDown className="w-3 h-3 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleLanguageChange('en')}>
                    🇺🇸 English
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLanguageChange('hi')}>
                    🇮🇳 हिंदी (Hindi)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLanguageChange('od')}>
                    🏛️ ଓଡ଼ିଆ (Odia)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLanguageChange('te')}>
                    🌾 తెలుగు (Telugu)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLanguageChange('bn')}>
                    🌊 বাংলা (Bangla)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <ThemeToggle />
              
              {/* Enhanced Notifications */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="relative">
                    <Bell className="w-4 h-4" />
                    {unreadNotifications > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {unreadNotifications}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel className="flex items-center justify-between">
                    <span>Notifications</span>
                    <Button variant="ghost" size="sm" onClick={clearAllNotifications}>
                      Clear All
                    </Button>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="max-h-80 overflow-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-muted-foreground">
                        No new notifications
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <div 
                          key={notification.id}
                          className={`p-3 border-b border-border/50 last:border-0 cursor-pointer hover:bg-muted ${
                            !notification.read ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                          }`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="flex items-start gap-2">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notification.type === 'success' ? 'bg-green-500' :
                              notification.type === 'warning' ? 'bg-yellow-500' :
                              notification.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
                            }`} />
                            <div className="flex-1">
                              <p className="text-sm font-medium">{notification.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-background">
                  <DropdownMenuLabel>{t('nav.profile')}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setActiveTab('settings')}>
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
              {/* Enhanced KPI Cards with animations and detailed tooltips */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiCards.map((kpi, index) => (
                  <motion.div
                    key={kpi.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <TooltipProvider>
                      <UITooltip>
                        <TooltipTrigger asChild>
                          <Card className={`cursor-pointer transition-all duration-300 hover:shadow-xl border-0 ${kpi.bgColor}`} onClick={kpi.onClick}>
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <div className={`p-2 rounded-lg ${kpi.iconBg}`}>
                                      <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                      <Clock className="w-3 h-3" />
                                      {kpi.lastUpdated}
                                    </div>
                                  </div>
                                  <h3 className="text-sm font-medium text-muted-foreground mb-1">{kpi.title}</h3>
                                  <div className="flex items-end gap-2">
                                    <p className={`text-3xl font-bold ${kpi.color}`}>
                                      <AnimatedCounter value={kpi.value} />
                                    </p>
                                    <div className={`flex items-center text-xs px-2 py-1 rounded-full ${
                                      kpi.trendUp ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                                    }`}>
                                      <TrendingUp className={`w-3 h-3 mr-1 ${kpi.trendUp ? '' : 'rotate-180'}`} />
                                      {kpi.trend}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="max-w-xs">
                          <div className="text-center">
                            <p className="font-medium">{kpi.tooltip}</p>
                            <p className="text-xs text-muted-foreground mt-1">Last updated: {kpi.lastUpdated}</p>
                            <p className="text-xs text-muted-foreground">Click to drill down into details</p>
                          </div>
                        </TooltipContent>
                      </UITooltip>
                    </TooltipProvider>
                  </motion.div>
                ))}
              </div>

{/* Enhanced Charts and Map Section */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {/* Claims Distribution Chart */}
  <Card className="lg:col-span-1">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-base font-medium">Claims Distribution</CardTitle>
      <div className="flex items-center gap-2">
        <Button 
          variant={chartType === 'pie' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setChartType('pie')}
        >
          <PieChart className="w-3 h-3" />
        </Button>
        <Button 
          variant={chartType === 'bar' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setChartType('bar')}
        >
          <BarChart3 className="w-3 h-3" />
        </Button>
      </div>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={280}>
        {chartType === 'pie' ? (
          <RechartsPieChart>
            <Pie
              data={claimTypeData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {claimTypeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <ChartTooltip 
              formatter={(value, name, props) => [
                `${value}% (${props.payload.count} claims)`, 
                name
              ]}
            />
            <Legend />
          </RechartsPieChart>
        ) : (
          <RechartsBarChart data={claimTypeData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="name" />
            <YAxis />
            <ChartTooltip 
              formatter={(value, name) => [`${value}%`, 'Percentage']}
              labelFormatter={(label) => `Type: ${label}`}
            />
            <Bar dataKey="value" fill={CHART_COLORS.primary} />
          </RechartsBarChart>
        )}
      </ResponsiveContainer>
    </CardContent>
  </Card>

  {/* Trends Chart */}
  <Card className="lg:col-span-1">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-base font-medium">Claims Growth Trends</CardTitle>
      <Select value={trendsFilter} onValueChange={setTrendsFilter}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="last 7 days">7 Days</SelectItem>
          <SelectItem value="1 month">1 Month</SelectItem>
          <SelectItem value="6 months">6 Months</SelectItem>
          <SelectItem value="1 year">1 Year</SelectItem>
        </SelectContent>
      </Select>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={280}>
        <RechartsLineChart data={trendsData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis dataKey="period" />
          <YAxis />
          <ChartTooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="claims" 
            stroke={CHART_COLORS.primary} 
            strokeWidth={3}
            name="Claims Submitted" 
            dot={{ r: 4 }}
          />
          <Line 
            type="monotone" 
            dataKey="approved" 
            stroke={CHART_COLORS.success} 
            strokeWidth={3}
            name="Claims Approved" 
            dot={{ r: 4 }}
          />
          <Line 
            type="monotone" 
            dataKey="rejected" 
            stroke={CHART_COLORS.danger} 
            strokeWidth={2}
            name="Claims Rejected" 
            dot={{ r: 3 }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>

  {/* Mini Map View */}
  <Card className="lg:col-span-1">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-base font-medium">Claims Hotspots</CardTitle>
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => setActiveTab('atlas')}
      >
        <Maximize2 className="w-3 h-3 mr-1" />
        Full Map
      </Button>
    </CardHeader>
    <CardContent>
      <div className="relative h-[280px] bg-muted rounded-lg overflow-hidden cursor-pointer group"
           onClick={() => setActiveTab('atlas')}>
        <iframe
          src={`https://www.openstreetmap.org/export/embed.html?bbox=84.5,20.0,86.0,21.5&layer=mapnik&marker=20.75,85.25`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          title="Claims Hotspots Mini Map"
          className="rounded-lg"
        />
                      
        {/* Hotspot markers */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 flex items-center">
            <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
            <span className="ml-2 text-xs bg-black/70 text-white px-1 py-0.5 rounded">High: 45 claims</span>
          </div>
          <div className="absolute top-2/3 left-1/2 flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded-full border-2 border-white shadow-lg" />
            <span className="ml-2 text-xs bg-black/70 text-white px-1 py-0.5 rounded">Medium: 23 claims</span>
          </div>
          <div className="absolute top-1/2 left-2/3 flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full border-2 border-white shadow-lg" />
            <span className="ml-2 text-xs bg-black/70 text-white px-1 py-0.5 rounded">Low: 12 claims</span>
          </div>
        </div>
                      
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20 backdrop-blur-sm">
          <div className="text-center text-white">
            <MapIcon className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">Click to open full GIS Atlas</p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</div>

{/* Live Stats Summary */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Active Officers</p>
          <p className="text-2xl font-bold text-blue-600">24</p>
        </div>
        <Users className="w-8 h-8 text-blue-600" />
      </div>
      <div className="mt-2 flex items-center text-xs text-green-600">
        <TrendingUp className="w-3 h-3 mr-1" />
        +2 this week
      </div>
    </CardContent>
  </Card>
                
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Pending Reviews</p>
          <p className="text-2xl font-bold text-orange-600">156</p>
        </div>
        <Clock className="w-8 h-8 text-orange-600" />
      </div>
      <div className="mt-2 flex items-center text-xs text-orange-600">
        <AlertCircle className="w-3 h-3 mr-1" />
        Action needed
      </div>
    </CardContent>
  </Card>
                
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Success Rate</p>
          <p className="text-2xl font-bold text-green-600">84%</p>
        </div>
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      <div className="mt-2">
        <Progress value={84} className="h-2" />
      </div>
    </CardContent>
  </Card>
                
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Data Updated</p>
          <p className="text-2xl font-bold text-purple-600">
            {lastUpdated.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
        <RefreshCw className="w-8 h-8 text-purple-600" />
      </div>
      <div className="mt-2 flex items-center text-xs text-muted-foreground">
        <Clock className="w-3 h-3 mr-1" />
        Auto-refresh enabled
      </div>
    </CardContent>
  </Card>
</div>
            </TabsContent>

            <TabsContent value="claims" className="space-y-6">
              {/* Claims Management Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">Claims Management</h2>
                  <p className="text-muted-foreground">Comprehensive forest rights claims processing and monitoring</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    New Claim
                  </Button>
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Bulk Upload
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              {/* Claims Filter Bar */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search by Claim ID, Holder name, or Village" 
                        className="w-80"
                      />
                    </div>
                    <Select defaultValue="all-types">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-types">All Types</SelectItem>
                        <SelectItem value="ifr">IFR</SelectItem>
                        <SelectItem value="cr">CR</SelectItem>
                        <SelectItem value="cfr">CFR</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="all-status">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-status">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      More Filters
                    </Button>
                    <div className="ml-auto flex items-center gap-2">
                      <Badge variant="outline">2,400 Total Claims</Badge>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Claims Table */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle>Claims Overview</CardTitle>
                    <div className="flex items-center gap-2">
                      <Checkbox />
                      <span className="text-sm text-muted-foreground">Select All</span>
                      <Button variant="outline" size="sm" disabled>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Bulk Approve
                      </Button>
                      <Button variant="outline" size="sm" disabled>
                        <XCircle className="w-4 h-4 mr-2" />
                        Bulk Reject
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">
                          <Checkbox />
                        </TableHead>
                        <TableHead>Claim ID</TableHead>
                        <TableHead>Holder Name</TableHead>
                        <TableHead>Village</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date Submitted</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { id: 'FRA-2024-001', holder: 'Ramesh Kumar', village: 'Kandhamal', type: 'IFR', status: 'pending', date: '2024-01-15' },
                        { id: 'FRA-2024-002', holder: 'Priya Sharma', village: 'Mayurbhanj', type: 'CR', status: 'approved', date: '2024-01-14' },
                        { id: 'FRA-2024-003', holder: 'Suresh Patel', village: 'Koraput', type: 'CFR', status: 'rejected', date: '2024-01-13' },
                        { id: 'FRA-2024-004', holder: 'Anita Devi', village: 'Ganjam', type: 'IFR', status: 'pending', date: '2024-01-12' },
                        { id: 'FRA-2024-005', holder: 'Raj Mohan', village: 'Cuttack', type: 'CR', status: 'approved', date: '2024-01-11' }
                      ].map((claim) => (
                        <TableRow key={claim.id} className="hover:bg-muted/50">
                          <TableCell>
                            <Checkbox />
                          </TableCell>
                          <TableCell className="font-medium">
                            <Button variant="link" className="p-0 h-auto font-medium text-blue-600">
                              {claim.id}
                            </Button>
                          </TableCell>
                          <TableCell>{claim.holder}</TableCell>
                          <TableCell>{claim.village}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={claim.type === 'IFR' ? 'default' : claim.type === 'CR' ? 'secondary' : 'outline'}
                            >
                              {claim.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant={
                                claim.status === 'approved' ? 'default' : 
                                claim.status === 'pending' ? 'secondary' : 
                                'destructive'
                              }
                              className={
                                claim.status === 'approved' ? 'bg-green-100 text-green-800 hover:bg-green-100' :
                                claim.status === 'pending' ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100' :
                                'bg-red-100 text-red-800 hover:bg-red-100'
                              }
                            >
                              {claim.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{claim.date}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Approve
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Reject
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {/* Pagination */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-muted-foreground">
                      Showing 1-5 of 2,400 claims
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <div className="flex items-center gap-1">
                        <Button variant="default" size="sm">1</Button>
                        <Button variant="outline" size="sm">2</Button>
                        <Button variant="outline" size="sm">3</Button>
                        <span className="px-2">...</span>
                        <Button variant="outline" size="sm">240</Button>
                      </div>
                      <Button variant="outline" size="sm">
                        Next
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bulk Upload Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Bulk Upload Claims</CardTitle>
                  <p className="text-sm text-muted-foreground">Upload multiple claims using CSV or Excel files</p>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Drop files here or click to browse</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Supports CSV, Excel (.xlsx, .xls) files up to 10MB
                    </p>
                    <Button>
                      <Upload className="w-4 h-4 mr-2" />
                      Select Files
                    </Button>
                  </div>
                  
                  {/* Upload Progress */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>claims_batch_001.xlsx</span>
                      <span className="text-green-600">Complete</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="atlas" className="space-y-6">
              {/* GIS Atlas Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold">Interactive WebGIS Atlas</h2>
                  <p className="text-muted-foreground">Advanced WebGIS mapping for FRA claims and forest management</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export Map
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button>
                    <Locate className="w-4 h-4 mr-2" />
                    My Location
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-[800px]">
                {/* Map Tools Sidebar */}
                <Card className="xl:col-span-1">
                  <CardHeader>
                    <CardTitle className="text-lg">Map Tools</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Layer Controls */}
                    <div>
                      <h4 className="font-medium mb-3">Layers</h4>
                      <div className="space-y-2">
                        {[
                          { name: 'Boundaries', icon: MapIcon, enabled: true },
                          { name: 'Claims', icon: FileText, enabled: true },
                          { name: 'Villages', icon: Home, enabled: true },
                          { name: 'Forest Zones', icon: TreePine, enabled: false },
                          { name: 'Water Assets', icon: Droplets, enabled: false },
                          { name: 'Satellite View', icon: Satellite, enabled: false }
                        ].map((layer) => (
                          <div key={layer.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <layer.icon className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">{layer.name}</span>
                            </div>
                            <Switch checked={layer.enabled} />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Map Tools */}
                    <div>
                      <h4 className="font-medium mb-3">Tools</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm">
                          <ZoomIn className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <ZoomOut className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Target className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Ruler className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Live Stats */}
                    <div>
                      <h4 className="font-medium mb-3">Map Statistics</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Visible Claims</span>
                          <span className="text-sm font-medium">1,245</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Villages Shown</span>
                          <span className="text-sm font-medium">89</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Map Area</span>
                          <span className="text-sm font-medium">2,450 km²</span>
                        </div>
                      </div>
                    </div>

                    {/* Search on Map */}
                    <div>
                      <h4 className="font-medium mb-3">Search Location</h4>
                      <div className="space-y-2">
                        <Input placeholder="Village name" />
                        <Input placeholder="Claim ID" />
                        <Input placeholder="Coordinates" />
                        <Button className="w-full">
                          <Search className="w-4 h-4 mr-2" />
                          Search
                        </Button>
                      </div>
                    </div>

                    {/* Legend */}
                    <div>
                      <h4 className="font-medium mb-3">Legend</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-red-500 rounded" />
                          <span className="text-xs">High Priority Claims</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-yellow-500 rounded" />
                          <span className="text-xs">Medium Priority</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-green-500 rounded" />
                          <span className="text-xs">Low Priority</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-blue-500 rounded-full" />
                          <span className="text-xs">Villages</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-purple-500 border-2 border-white" />
                          <span className="text-xs">Water Bodies</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Main Map */}
                <Card className="xl:col-span-3">
                  <CardContent className="p-0 h-full">
                    <div className="relative h-full rounded-lg overflow-hidden">
                      {/* Enhanced Map with Interactive Features */}
                      <iframe
                        src={`https://www.openstreetmap.org/export/embed.html?bbox=82.0,19.0,88.0,23.0&layer=mapnik&marker=21.0,85.0`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        title="GeoSyncGIS Interactive WebGIS Map"
                        className="rounded-lg"
                      />
                      
                      {/* Interactive Markers and Polygons */}
                      <div className="absolute inset-0 pointer-events-none">
                        {/* High Priority Cluster */}
                        <div className="absolute top-1/3 left-1/3">
                          <TooltipProvider>
                            <UITooltip>
                              <TooltipTrigger className="pointer-events-auto">
                                <div className="w-6 h-6 bg-red-500 rounded border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                              </TooltipTrigger>
                              <TooltipContent side="top">
                                <div className="text-center">
                                  <p className="font-medium">Kandhamal Village</p>
                                  <p className="text-xs">45 active claims</p>
                                  <p className="text-xs">Priority: High</p>
                                </div>
                              </TooltipContent>
                            </UITooltip>
                          </TooltipProvider>
                        </div>
                        
                        {/* Medium Priority */}
                        <div className="absolute top-1/2 left-1/2">
                          <TooltipProvider>
                            <UITooltip>
                              <TooltipTrigger className="pointer-events-auto">
                                <div className="w-5 h-5 bg-yellow-500 rounded border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                              </TooltipTrigger>
                              <TooltipContent side="top">
                                <div className="text-center">
                                  <p className="font-medium">Mayurbhanj Village</p>
                                  <p className="text-xs">23 active claims</p>
                                  <p className="text-xs">Priority: Medium</p>
                                </div>
                              </TooltipContent>
                            </UITooltip>
                          </TooltipProvider>
                        </div>
                        
                        {/* Low Priority */}
                        <div className="absolute top-2/3 left-2/3">
                          <TooltipProvider>
                            <UITooltip>
                              <TooltipTrigger className="pointer-events-auto">
                                <div className="w-4 h-4 bg-green-500 rounded border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                              </TooltipTrigger>
                              <TooltipContent side="top">
                                <div className="text-center">
                                  <p className="font-medium">Koraput Village</p>
                                  <p className="text-xs">12 active claims</p>
                                  <p className="text-xs">Priority: Low</p>
                                </div>
                              </TooltipContent>
                            </UITooltip>
                          </TooltipProvider>
                        </div>
                        
                        {/* Water Bodies */}
                        <div className="absolute top-1/4 left-2/3">
                          <TooltipProvider>
                            <UITooltip>
                              <TooltipTrigger className="pointer-events-auto">
                                <div className="w-8 h-6 bg-blue-400 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform opacity-70" />
                              </TooltipTrigger>
                              <TooltipContent side="top">
                                <div className="text-center">
                                  <p className="font-medium">Chilika Lake</p>
                                  <p className="text-xs">Community Water Resource</p>
                                  <p className="text-xs">Area: 1,165 km²</p>
                                </div>
                              </TooltipContent>
                            </UITooltip>
                          </TooltipProvider>
                        </div>
                      </div>
                      
                      {/* Map Controls Overlay */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <Button size="sm" variant="secondary">
                          <ZoomIn className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="secondary">
                          <ZoomOut className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="secondary">
                          <Locate className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="secondary">
                          <Layers className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      {/* Coordinates Display */}
                      <div className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        Lat: 21.0°N, Lon: 85.0°E
                      </div>
                      
                      {/* Scale */}
                      <div className="absolute bottom-4 right-4 bg-white border border-gray-300 px-2 py-1 rounded text-xs">
                        Scale: 1:50,000
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Map Action Buttons */}
              <div className="flex items-center justify-center gap-4">
                <Button variant="outline">
                  <Save className="w-4 h-4 mr-2" />
                  Save Current View
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export as PNG
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export as PDF
                </Button>
                <Button>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reset View
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="dss" className="space-y-6">
              {/* DSS Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Decision Support System</h2>
                  <p className="text-muted-foreground">AI-powered scheme recommendations and analytics for optimal resource allocation</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Generate New Recommendations
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </div>

              {/* DSS Filter Bar */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search schemes by name or sector" 
                        className="w-80"
                      />
                    </div>
                    <Select defaultValue="all-sectors">
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-sectors">All Sectors</SelectItem>
                        <SelectItem value="water">Water & Sanitation</SelectItem>
                        <SelectItem value="housing">Housing</SelectItem>
                        <SelectItem value="employment">Employment</SelectItem>
                        <SelectItem value="rural-dev">Rural Development</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="high-priority">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high-priority">High Priority</SelectItem>
                        <SelectItem value="medium-priority">Medium Priority</SelectItem>
                        <SelectItem value="low-priority">Low Priority</SelectItem>
                        <SelectItem value="all-priority">All Priority</SelectItem>
                      </SelectContent>
                    </Select>
                    <Badge variant="outline" className="ml-auto">
                      12 Active Schemes
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Schemes Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'MGNREGA',
                    description: 'Mahatma Gandhi National Rural Employment Guarantee Act',
                    sector: 'Employment',
                    priority: 'High',
                    score: 92,
                    villages: 45,
                    claims: 234,
                    budget: '₹12.5 Cr',
                    status: 'Active',
                    icon: Users,
                    color: 'bg-green-500'
                  },
                  {
                    title: 'Jal Jeevan Mission',
                    description: 'Providing safe and adequate drinking water to rural households',
                    sector: 'Water',
                    priority: 'High',
                    score: 88,
                    villages: 32,
                    claims: 189,
                    budget: '₹8.3 Cr',
                    status: 'Active',
                    icon: Droplets,
                    color: 'bg-blue-500'
                  },
                  {
                    title: 'PMAY-G',
                    description: 'Pradhan Mantri Awas Yojana - Gramin (Rural Housing)',
                    sector: 'Housing',
                    priority: 'Medium',
                    score: 75,
                    villages: 28,
                    claims: 156,
                    budget: '₹6.7 Cr',
                    status: 'Active',
                    icon: Home,
                    color: 'bg-purple-500'
                  },
                  {
                    title: 'PM-KISAN',
                    description: 'Direct income support to farmers',
                    sector: 'Agriculture',
                    priority: 'Medium',
                    score: 82,
                    villages: 38,
                    claims: 267,
                    budget: '₹10.2 Cr',
                    status: 'Active',
                    icon: Award,
                    color: 'bg-orange-500'
                  },
                  {
                    title: 'SBM-G',
                    description: 'Swachh Bharat Mission - Gramin (Rural Sanitation)',
                    sector: 'Sanitation',
                    priority: 'High',
                    score: 91,
                    villages: 41,
                    claims: 198,
                    budget: '₹7.8 Cr',
                    status: 'Active',
                    icon: DollarSign,
                    color: 'bg-teal-500'
                  },
                  {
                    title: 'NRLM',
                    description: 'National Rural Livelihood Mission',
                    sector: 'Livelihood',
                    priority: 'Medium',
                    score: 79,
                    villages: 35,
                    claims: 145,
                    budget: '₹5.9 Cr',
                    status: 'Planning',
                    icon: TrendingUp,
                    color: 'bg-indigo-500'
                  }
                ].map((scheme, index) => (
                  <motion.div
                    key={scheme.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/30">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${scheme.color} bg-opacity-10`}>
                              <scheme.icon className={`w-5 h-5 text-${scheme.color.split('-')[1]}-600`} />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg">{scheme.title}</h3>
                              <Badge 
                                variant={scheme.priority === 'High' ? 'destructive' : scheme.priority === 'Medium' ? 'default' : 'secondary'}
                                className="text-xs mt-1"
                              >
                                {scheme.priority} Priority
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{scheme.score}</div>
                            <div className="text-xs text-muted-foreground">AI Score</div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">{scheme.description}</p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">{scheme.villages}</div>
                            <div className="text-xs text-muted-foreground">Eligible Villages</div>
                          </div>
                          <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                            <div className="text-lg font-bold text-green-600">{scheme.claims}</div>
                            <div className="text-xs text-muted-foreground">Beneficiaries</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium">{scheme.budget}</div>
                            <div className="text-xs text-muted-foreground">Allocated Budget</div>
                          </div>
                          <Badge 
                            variant={scheme.status === 'Active' ? 'default' : 'secondary'}
                            className={scheme.status === 'Active' ? 'bg-green-100 text-green-800' : ''}
                          >
                            {scheme.status}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Implementation Progress</span>
                            <span>{scheme.score}%</span>
                          </div>
                          <Progress value={scheme.score} className="h-2" />
                        </div>
                        
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" className="flex-1">
                            <Eye className="w-3 h-3 mr-1" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            <MapIcon className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Recommendation Summary */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Implementation Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { phase: 'Phase 1 (Q1 2024)', schemes: 'MGNREGA, Jal Jeevan', budget: '₹20.8 Cr', status: 'In Progress' },
                        { phase: 'Phase 2 (Q2 2024)', schemes: 'PMAY-G, SBM-G', budget: '₹14.5 Cr', status: 'Planning' },
                        { phase: 'Phase 3 (Q3 2024)', schemes: 'PM-KISAN, NRLM', budget: '₹16.1 Cr', status: 'Pending' }
                      ].map((phase, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                          <div>
                            <div className="font-medium">{phase.phase}</div>
                            <div className="text-sm text-muted-foreground">{phase.schemes}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{phase.budget}</div>
                            <Badge 
                              variant={phase.status === 'In Progress' ? 'default' : phase.status === 'Planning' ? 'secondary' : 'outline'}
                              className="text-xs"
                            >
                              {phase.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Outcome Tracking</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm">Overall Implementation</span>
                          <span className="text-sm font-medium">68%</span>
                        </div>
                        <Progress value={68} className="h-3" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm">Budget Utilization</span>
                          <span className="text-sm font-medium">74%</span>
                        </div>
                        <Progress value={74} className="h-3" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm">Beneficiary Coverage</span>
                          <span className="text-sm font-medium">82%</span>
                        </div>
                        <Progress value={82} className="h-3" />
                      </div>
                      
                      <div className="pt-4 flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Download className="w-3 h-3 mr-1" />
                          PDF Report
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="w-3 h-3 mr-1" />
                          Excel
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="uploads" className="space-y-6">
              {/* Uploads Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">File Upload & Management</h2>
                  <p className="text-muted-foreground">Drag and drop files or browse to upload. Supports multiple formats with validation</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline">
                    <History className="w-4 h-4 mr-2" />
                    Upload History
                  </Button>
                  <Button>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </div>

              {/* File Upload Area */}
              <Card>
                <CardContent className="p-8">
                  <div 
                    className="border-2 border-dashed border-muted-foreground/25 rounded-xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer group"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onClick={() => document.getElementById('file-upload-input').click()}
                  >
                    <input
                      id="file-upload-input"
                      type="file"
                      multiple
                      className="hidden"
                      onChange={handleFileSelect}
                      accept=".csv,.xlsx,.xls,.pdf,.shp,.kml,.jpg,.jpeg,.png"
                    />
                    <div className="space-y-4">
                      <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Upload className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Drop files here or click to browse</h3>
                        <p className="text-muted-foreground">
                          Supports CSV, Excel (.xlsx, .xls), PDF, Shapefiles (.shp, .kml), and Images
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Maximum file size: 50MB per file, up to 10 files at once
                        </p>
                      </div>
                      <div className="flex items-center justify-center gap-4">
                        <Button 
                          size="lg"
                          onClick={(e) => {
                            e.stopPropagation();
                            document.getElementById('file-upload-input').click();
                          }}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Select Files
                        </Button>
                        <Button 
                          variant="outline" 
                          size="lg"
                          onClick={(e) => {
                            e.stopPropagation();
                            document.getElementById('file-upload-input').click();
                          }}
                        >
                          <Paperclip className="w-4 h-4 mr-2" />
                          Browse
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Upload Queue */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle>Upload Queue</CardTitle>
                    <p className="text-sm text-muted-foreground">Monitor upload progress and validation status</p>
                  </div>
                  {uploadQueue.length > 0 && (
                    <Button variant="outline" size="sm" onClick={clearUploadQueue}>
                      <Trash2 className="w-3 h-3 mr-1" />
                      Clear Queue
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {uploadQueue.map((file, index) => (
                      <div key={file.id || index} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded ${
                              file.type === 'Excel' ? 'bg-green-100 text-green-600' :
                              file.type === 'CSV' ? 'bg-blue-100 text-blue-600' :
                              file.type === 'Shapefile' ? 'bg-blue-100 text-blue-600' :
                              file.type === 'PDF' ? 'bg-red-100 text-red-600' :
                              file.type === 'Image' ? 'bg-purple-100 text-purple-600' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              <FileText className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="font-medium">{file.name}</div>
                              <div className="text-sm text-muted-foreground flex items-center gap-2">
                                <span>{file.size}</span>
                                <span>•</span>
                                <span>{file.type}</span>
                                {file.records && (
                                  <>
                                    <span>•</span>
                                    <span>{file.records} records</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge 
                              variant={
                                file.status === 'Complete' ? 'default' :
                                file.status === 'Uploading' ? 'secondary' :
                                file.status === 'Error' ? 'destructive' :
                                'outline'
                              }
                              className={
                                file.status === 'Complete' ? 'bg-green-100 text-green-800' :
                                file.status === 'Uploading' ? 'bg-blue-100 text-blue-800' :
                                file.status === 'Error' ? 'bg-red-100 text-red-800' :
                                ''
                              }
                            >
                              {file.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{file.uploaded}</span>
                            {file.status === 'Error' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => retryUpload(file.id || index)}
                              >
                                <RefreshCw className="w-3 h-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                        
                        {file.progress > 0 && file.status !== 'Complete' && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Progress</span>
                              <span>{file.progress}%</span>
                            </div>
                            <Progress value={file.progress} className="h-2" />
                          </div>
                        )}
                        
                        {file.status === 'Error' && (
                          <div className="bg-red-50 border border-red-200 rounded p-3">
                            <div className="flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                              <div>
                                <p className="text-sm text-red-800 font-medium">Upload Failed</p>
                                <p className="text-xs text-red-600">Unsupported file format. Please upload CSV, Excel, PDF, or Shapefile.</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* File History */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle>Recent Uploads</CardTitle>
                    <p className="text-sm text-muted-foreground">Previously uploaded files and their processing status</p>
                  </div>
                  {uploadedFiles.length > 0 && (
                    <Button variant="outline" size="sm" onClick={clearUploadHistory}>
                      <Trash2 className="w-3 h-3 mr-1" />
                      Clear History
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>File Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Size</TableHead>
                        <TableHead>Records</TableHead>
                        <TableHead>Upload Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {/* First show newly uploaded files */}
                      {uploadedFiles.map((file, index) => (
                        <TableRow key={`uploaded-${index}`}>
                          <TableCell className="font-medium">{file.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{file.type}</Badge>
                          </TableCell>
                          <TableCell>{file.size}</TableCell>
                          <TableCell>{file.records || 'N/A'}</TableCell>
                          <TableCell>{file.date}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={file.status === 'Processed' ? 'default' : 'secondary'}
                              className={file.status === 'Processed' ? 'bg-green-100 text-green-800' : ''}
                            >
                              {file.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="sm">
                                <Download className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Eye className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                      {/* Then show existing sample data */}
                      {[
                        { name: 'claims_dec_2023.xlsx', type: 'Excel', size: '3.2 MB', records: 1205, date: '2024-01-10', status: 'Processed' },
                        { name: 'boundaries_update.shp', type: 'Shapefile', size: '12.5 MB', records: 89, date: '2024-01-08', status: 'Processed' },
                        { name: 'survey_report.pdf', type: 'PDF', size: '8.9 MB', records: null, date: '2024-01-05', status: 'Archived' },
                        { name: 'data_nov_2023.csv', type: 'CSV', size: '1.8 MB', records: 789, date: '2024-01-03', status: 'Processed' }
                      ].map((file, index) => (
                        <TableRow key={`sample-${index}`}>
                          <TableCell className="font-medium">{file.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{file.type}</Badge>
                          </TableCell>
                          <TableCell>{file.size}</TableCell>
                          <TableCell>{file.records || 'N/A'}</TableCell>
                          <TableCell>{file.date}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={file.status === 'Processed' ? 'default' : 'secondary'}
                              className={file.status === 'Processed' ? 'bg-green-100 text-green-800' : ''}
                            >
                              {file.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="sm">
                                <Download className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Eye className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              {/* Reports Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Reports & Analytics</h2>
                  <p className="text-muted-foreground">Comprehensive reporting with custom report builder and automated scheduling</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    New Report
                  </Button>
                  <Button variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Report
                  </Button>
                </div>
              </div>

              {/* Quick Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { title: 'Total Reports', value: 48, change: '+6', icon: Database, color: 'blue' },
                  { title: 'Automated Reports', value: 12, change: '+2', icon: RefreshCw, color: 'green' },
                  { title: 'Scheduled This Month', value: 24, change: '+8', icon: Calendar, color: 'purple' },
                  { title: 'Downloads Today', value: 156, change: '+23', icon: Download, color: 'orange' }
                ].map((stat, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.title}</p>
                          <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                        </div>
                        <stat.icon className={`w-8 h-8 text-${stat.color}-600`} />
                      </div>
                      <div className="mt-2 flex items-center text-xs text-green-600">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {stat.change} this month
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Report Tabs */}
              <Tabs defaultValue="dashboard" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="dashboard">Pre-built Reports</TabsTrigger>
                  <TabsTrigger value="custom">Custom Builder</TabsTrigger>
                  <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
                  <TabsTrigger value="exports">Export History</TabsTrigger>
                </TabsList>

                <TabsContent value="dashboard" className="space-y-6">
                  {/* Pre-built Reports Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Claims by Type Chart */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-base font-medium">Claims by Type</CardTitle>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="w-3 h-3 mr-1" />
                            Export
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <RechartsPieChart>
                            <Pie
                              data={claimTypeData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={120}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {claimTypeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <ChartTooltip 
                              formatter={(value, name, props) => [
                                `${value}% (${props.payload.count} claims)`, 
                                name
                              ]}
                            />
                            <Legend />
                          </RechartsPieChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    {/* District Performance */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-base font-medium">District Performance</CardTitle>
                        <Button variant="outline" size="sm">
                          <Download className="w-3 h-3 mr-1" />
                          Export
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <RechartsBarChart data={districtData}>
                            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                            <XAxis dataKey="district" />
                            <YAxis />
                            <ChartTooltip />
                            <Legend />
                            <Bar dataKey="claims" fill="hsl(var(--primary))" name="Total Claims" />
                            <Bar dataKey="approved" fill="hsl(var(--accent))" name="Approved" />
                          </RechartsBarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    {/* Monthly Trends */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-base font-medium">Monthly Trends</CardTitle>
                        <Button variant="outline" size="sm">
                          <Download className="w-3 h-3 mr-1" />
                          Export
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <RechartsLineChart data={timelineData}>
                            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <ChartTooltip />
                            <Legend />
                            <Line type="monotone" dataKey="claims" stroke="hsl(var(--primary))" name="Claims Submitted" strokeWidth={3} />
                            <Line type="monotone" dataKey="approved" stroke="hsl(var(--accent))" name="Claims Approved" strokeWidth={3} />
                          </RechartsLineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    {/* Scheme Implementation */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base font-medium">Scheme Implementation Status</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {[
                            { name: 'MGNREGA', progress: 92, budget: '₹12.5 Cr', status: 'On Track' },
                            { name: 'Jal Jeevan Mission', progress: 88, budget: '₹8.3 Cr', status: 'On Track' },
                            { name: 'PMAY-G', progress: 75, budget: '₹6.7 Cr', status: 'Behind' },
                            { name: 'SBM-G', progress: 91, budget: '₹7.8 Cr', status: 'On Track' }
                          ].map((scheme, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{scheme.name}</span>
                                <div className="flex items-center gap-2">
                                  <Badge 
                                    variant={scheme.status === 'On Track' ? 'default' : 'destructive'}
                                    className={scheme.status === 'On Track' ? 'bg-green-100 text-green-800' : ''}
                                  >
                                    {scheme.status}
                                  </Badge>
                                  <span className="text-sm text-muted-foreground">{scheme.budget}</span>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>Implementation Progress</span>
                                  <span>{scheme.progress}%</span>
                                </div>
                                <Progress value={scheme.progress} className="h-2" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="custom" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Custom Report Builder</CardTitle>
                      <p className="text-sm text-muted-foreground">Build your own reports with custom filters and visualizations</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Report Configuration */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium">Report Name</label>
                            <Input placeholder="Enter report name" className="mt-1" />
                          </div>
                          <div>
                            <label className="text-sm font-medium">Data Source</label>
                            <Select defaultValue="claims">
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="claims">Claims Database</SelectItem>
                                <SelectItem value="villages">Villages Database</SelectItem>
                                <SelectItem value="schemes">Schemes Database</SelectItem>
                                <SelectItem value="users">Users Database</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Time Range</label>
                            <Select defaultValue="last-month">
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="last-week">Last Week</SelectItem>
                                <SelectItem value="last-month">Last Month</SelectItem>
                                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                                <SelectItem value="last-year">Last Year</SelectItem>
                                <SelectItem value="custom">Custom Range</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium">Geographic Filter</label>
                            <Select defaultValue="all-districts">
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all-districts">All Districts</SelectItem>
                                <SelectItem value="bhubaneswar">Bhubaneswar</SelectItem>
                                <SelectItem value="cuttack">Cuttack</SelectItem>
                                <SelectItem value="puri">Puri</SelectItem>
                                <SelectItem value="ganjam">Ganjam</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Chart Type</label>
                            <Select defaultValue="bar">
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="bar">Bar Chart</SelectItem>
                                <SelectItem value="line">Line Chart</SelectItem>
                                <SelectItem value="pie">Pie Chart</SelectItem>
                                <SelectItem value="table">Data Table</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Output Format</label>
                            <Select defaultValue="pdf">
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pdf">PDF Report</SelectItem>
                                <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                                <SelectItem value="csv">CSV Data</SelectItem>
                                <SelectItem value="png">PNG Image</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-4 pt-4">
                        <Button className="flex-1">
                          <Eye className="w-4 h-4 mr-2" />
                          Preview Report
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Save className="w-4 h-4 mr-2" />
                          Save Template
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Download className="w-4 h-4 mr-2" />
                          Generate Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="scheduled" className="space-y-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0">
                      <div>
                        <CardTitle>Scheduled Reports</CardTitle>
                        <p className="text-sm text-muted-foreground">Automated report generation and email delivery</p>
                      </div>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        New Schedule
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Report Name</TableHead>
                            <TableHead>Frequency</TableHead>
                            <TableHead>Recipients</TableHead>
                            <TableHead>Next Run</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[
                            { name: 'Monthly Claims Summary', frequency: 'Monthly', recipients: 3, nextRun: '2024-02-01', status: 'Active' },
                            { name: 'Weekly District Report', frequency: 'Weekly', recipients: 8, nextRun: '2024-01-22', status: 'Active' },
                            { name: 'Quarterly Analytics', frequency: 'Quarterly', recipients: 2, nextRun: '2024-04-01', status: 'Paused' },
                            { name: 'Daily Operations Brief', frequency: 'Daily', recipients: 12, nextRun: '2024-01-16', status: 'Active' }
                          ].map((schedule, index) => (
                            <TableRow key={index}>
                              <TableCell className="font-medium">{schedule.name}</TableCell>
                              <TableCell>{schedule.frequency}</TableCell>
                              <TableCell>{schedule.recipients} users</TableCell>
                              <TableCell>{schedule.nextRun}</TableCell>
                              <TableCell>
                                <Badge 
                                  variant={schedule.status === 'Active' ? 'default' : 'secondary'}
                                  className={schedule.status === 'Active' ? 'bg-green-100 text-green-800' : ''}
                                >
                                  {schedule.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-1">
                                  <Button variant="ghost" size="sm">
                                    <Edit className="w-3 h-3" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <RefreshCw className="w-3 h-3" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Trash2 className="w-3 h-3" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="exports" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Export History</CardTitle>
                      <p className="text-sm text-muted-foreground">Recent report downloads and exports</p>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Report Name</TableHead>
                            <TableHead>Format</TableHead>
                            <TableHead>Generated</TableHead>
                            <TableHead>File Size</TableHead>
                            <TableHead>Downloaded By</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[
                            { name: 'Claims Analysis Q4 2023', format: 'PDF', generated: '2024-01-15 10:30', size: '2.3 MB', user: 'Admin User' },
                            { name: 'District Performance Dec', format: 'Excel', generated: '2024-01-14 09:15', size: '1.8 MB', user: 'Officer Sharma' },
                            { name: 'Scheme Implementation', format: 'CSV', generated: '2024-01-13 14:22', size: '456 KB', user: 'Manager Patel' },
                            { name: 'Monthly Trends Report', format: 'PNG', generated: '2024-01-12 16:45', size: '234 KB', user: 'Admin User' }
                          ].map((export_, index) => (
                            <TableRow key={index}>
                              <TableCell className="font-medium">{export_.name}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{export_.format}</Badge>
                              </TableCell>
                              <TableCell>{export_.generated}</TableCell>
                              <TableCell>{export_.size}</TableCell>
                              <TableCell>{export_.user}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-1">
                                  <Button variant="ghost" size="sm">
                                    <Download className="w-3 h-3" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Share2 className="w-3 h-3" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              {/* Settings Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Settings & Profile</h2>
                  <p className="text-muted-foreground">Manage your account, preferences, and system configuration</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reset to Default
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Profile Section */}
                <Card className="xl:col-span-2">
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <p className="text-sm text-muted-foreground">Update your personal information and account details</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profile Photo */}
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-2xl font-bold text-white">
                          {user?.displayName?.charAt(0) || 'A'}
                        </div>
                        <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0">
                          <Camera className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold">{user?.displayName || 'Admin User'}</h3>
                        <p className="text-sm text-muted-foreground">admin@fra.gov.in</p>
                        <Badge variant="outline">{user?.role || 'Administrator'}</Badge>
                      </div>
                    </div>
                    
                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Full Name</label>
                        <Input defaultValue={user?.displayName || 'Admin User'} className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Email Address</label>
                        <Input defaultValue="admin@fra.gov.in" className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Phone Number</label>
                        <Input defaultValue="+91 98765 43210" className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Department</label>
                        <Select defaultValue="forest-admin">
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="forest-admin">Forest Administration</SelectItem>
                            <SelectItem value="claims-processing">Claims Processing</SelectItem>
                            <SelectItem value="gis-mapping">GIS & Mapping</SelectItem>
                            <SelectItem value="schemes-monitoring">Schemes Monitoring</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Office Location</label>
                        <Input defaultValue="Bhubaneswar, Odisha" className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Employee ID</label>
                        <Input defaultValue="FRA-ADM-001" className="mt-1" disabled />
                      </div>
                    </div>
                    
                    {/* Security Settings */}
                    <div className="space-y-4">
                      <h4 className="font-semibold">Security Settings</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Two-Factor Authentication</p>
                            <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                          </div>
                          <Switch defaultChecked={false} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Email Notifications</p>
                            <p className="text-sm text-muted-foreground">Receive email alerts for important updates</p>
                          </div>
                          <Switch defaultChecked={true} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">SMS Notifications</p>
                            <p className="text-sm text-muted-foreground">Get SMS alerts for critical notifications</p>
                          </div>
                          <Switch defaultChecked={true} />
                        </div>
                      </div>
                    </div>
                    
                    {/* Change Password */}
                    <div className="space-y-4">
                      <h4 className="font-semibold">Change Password</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium">Current Password</label>
                          <Input type="password" className="mt-1" />
                        </div>
                        <div>
                          <label className="text-sm font-medium">New Password</label>
                          <Input type="password" className="mt-1" />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Confirm New Password</label>
                          <Input type="password" className="mt-1" />
                        </div>
                        <Button variant="outline">
                          <Lock className="w-4 h-4 mr-2" />
                          Update Password
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Summary & Preferences */}
                <div className="space-y-6">
                  {/* Account Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Account Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center space-y-3">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                          <User className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">{user?.displayName || 'Admin User'}</p>
                          <p className="text-sm text-muted-foreground">{user?.role || 'Administrator'}</p>
                        </div>
                        <Badge variant="outline" className="bg-green-100 text-green-800">
                          Active Account
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 border-t pt-4">
                        <div className="flex justify-between text-sm">
                          <span>Member Since</span>
                          <span>Jan 2023</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Last Login</span>
                          <span>Today, 9:30 AM</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Claims Processed</span>
                          <span>2,456</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Reports Generated</span>
                          <span>89</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* System Preferences */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium">Default Language</label>
                          <Select value={currentLanguage} onValueChange={handleLanguageChange}>
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">🇺🇸 English</SelectItem>
                              <SelectItem value="hi">🇮🇳 हिंदी (Hindi)</SelectItem>
                              <SelectItem value="od">🏛️ ଓଡ଼ିଆ (Odia)</SelectItem>
                              <SelectItem value="te">🌾 తెలుగు (Telugu)</SelectItem>
                              <SelectItem value="bn">🌊 বাংলা (Bangla)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium">Theme Preference</label>
                          <Select defaultValue="system">
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="light">☀️ Light Mode</SelectItem>
                              <SelectItem value="dark">🌙 Dark Mode</SelectItem>
                              <SelectItem value="system">💻 System Default</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium">Default Dashboard View</label>
                          <Select defaultValue="overview">
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="overview">📊 Overview</SelectItem>
                              <SelectItem value="claims">📋 Claims</SelectItem>
                              <SelectItem value="atlas">🗺️ GIS Atlas</SelectItem>
                              <SelectItem value="reports">📈 Reports</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium">Date Format</label>
                          <Select defaultValue="dd-mm-yyyy">
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="dd-mm-yyyy">DD/MM/YYYY</SelectItem>
                              <SelectItem value="mm-dd-yyyy">MM/DD/YYYY</SelectItem>
                              <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium">Timezone</label>
                          <Select defaultValue="ist">
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ist">🇮🇳 IST (GMT +5:30)</SelectItem>
                              <SelectItem value="utc">🌍 UTC (GMT +0:00)</SelectItem>
                              <SelectItem value="est">🇺🇸 EST (GMT -5:00)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Role-based Access Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Access Permissions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        {[
                          { feature: 'Claims Management', access: true, description: 'Full CRUD access' },
                          { feature: 'GIS Atlas', access: true, description: 'View and edit maps' },
                          { feature: 'DSS Analytics', access: true, description: 'Generate recommendations' },
                          { feature: 'User Management', access: true, description: 'Admin privileges' },
                          { feature: 'System Settings', access: true, description: 'Configuration access' },
                          { feature: 'Data Export', access: true, description: 'Download reports' }
                        ].map((permission, index) => (
                          <div key={index} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                            <div>
                              <p className="font-medium text-sm">{permission.feature}</p>
                              <p className="text-xs text-muted-foreground">{permission.description}</p>
                            </div>
                            <Badge 
                              variant={permission.access ? 'default' : 'destructive'}
                              className={permission.access ? 'bg-green-100 text-green-800' : ''}
                            >
                              {permission.access ? 'Granted' : 'Denied'}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              {/* System Information */}
              <Card>
                <CardHeader>
                  <CardTitle>System Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Application Details</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Version</span>
                          <span>v2.1.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Build</span>
                          <span>2024.01.15</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Environment</span>
                          <span>Production</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Database Status</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Connection</span>
                          <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Last Backup</span>
                          <span>2 hours ago</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Records</span>
                          <span>45,672</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Server Status</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Uptime</span>
                          <span>99.9%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Response Time</span>
                          <span>142ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Load</span>
                          <span>Low</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}