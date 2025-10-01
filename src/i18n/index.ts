import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources with comprehensive coverage
const resources = {
  en: {
    translation: {
      nav: {
        atlas: "Atlas",
        features: "Features", 
        impact: "Impact",
        about: "About",
        login: "Login",
        dashboard: "Dashboard",
        home: "Home",
        claims: "Claims",
        assets: "Assets",
        schemes: "Schemes",
        uploads: "Uploads", 
        reports: "Reports",
        settings: "Settings",
        profile: "Profile",
        logout: "Logout"
      },
      hero: {
        title: "AI-Powered FRA Atlas",
        subtitle: "GeoSyncGIS",
        description: "Comprehensive digital platform for monitoring and implementing the Forest Rights Act across Madhya Pradesh, Tripura, Odisha, and Telangana with cutting-edge AI insights and interactive mapping.",
        exploreAtlas: "Explore Atlas",
        learnMore: "Learn More",
        requestDemo: "Request Demo"
      },
      stats: {
        claimsDigitized: "FRA Claims Digitized",
        villagesMapped: "Villages Mapped", 
        cssoCoverage: "CSS Coverage",
        totalClaims: "Total Claims",
        pattalHolders: "Patta Holders",
        titlesGranted: "Titles Granted",
        schemesLayered: "Schemes Layered"
      },
      problem: {
        title: "The Problem",
        description: "Forest Rights implementation is stalled by fragmented, paper-first records and limited visibility.",
        points: [
          "Legacy FRA claims are scattered, handwritten, and non-digitized → time-consuming verification and frequent disputes.",
          "No centralized visual repository to understand overlaps between community rights, forestry zones, and development schemes.",
          "Limited integration with satellite/asset data prevents evidence-based prioritization for schemes (Jal Jeevan, MGNREGA, etc.).",
          "Field officers lack offline tools for data capture in low-connectivity tribal areas, delaying updates and interventions."
        ],
        impact: "Impact: delays in social entitlements, inefficient deployment of funds, recurring land conflicts harming tribal livelihoods."
      },
      solution: {
        title: "Our Solution",
        description: "The GeoSyncGIS delivers a single, living source of truth by combining:",
        points: [
          "Digital archive of IFR, CR, CFR claims (OCR + entity extraction).",
          "AI-powered asset maps (land, water, homesteads) from satellite imagery.",
          "Interactive WebGIS for visualization, verification, and dispute-resolution.",
          "DSS recommendations that layer Central Sector Schemes for targeted investments."
        ],
        outcomes: "Outcomes: faster claim verification, targeted scheme delivery, reduced conflicts, transparent governance."
      },
      howItWorks: {
        title: "How It Works",
        ingest: {
          title: "Ingest",
          description: "Digitize legacy records, ingest shapefiles, stream Sentinel/Planet imagery."
        },
        analyze: {
          title: "Analyze", 
          description: "AI/ML maps assets, classifies land-use, DSS scores priority villages."
        },
        act: {
          title: "Act",
          description: "Officers use Atlas to verify claims, allocate CSS funds, and track outcomes."
        }
      },
      login: {
        title: "Login to GeoSyncGIS",
        subtitle: "Access your role-specific dashboard",
        username: "Username",
        password: "Password",
        role: "Select Role",
        loginButton: "Login",
        forgotPassword: "Forgot Password?",
        demoCredentials: "Demo Credentials Available",
        selectRole: "Select your role to continue",
        credentials: {
          admin: "Admin: admin_demo / admin123",
          state: "State Officer: state_demo / state123",
          district: "District Officer: district_demo / district123",
          ngo: "NGO User: ngo_demo / ngo123",
          public: "Public Viewer: public_demo / public123"
        }
      },
      dashboard: {
        overview: "Overview",
        claimsMonitoring: "Claims Monitoring",
        gisAtlas: "GIS Atlas",
        dssRecommendations: "DSS Recommendations",
        reports: "Reports & Analytics",
        userManagement: "User Management",
        settings: "Settings",
        welcome: "Welcome",
        quickStats: "Quick Statistics",
        recentActivity: "Recent Activity",
        mapView: "Map View",
        layerControls: "Layer Controls",
        search: "Search Claims, Villages, Assets...",
        notifications: "Notifications"
      },
      map: {
        layers: "Map Layers",
        tools: "Map Tools", 
        zoom: "Zoom",
        filter: "Filter",
        export: "Export",
        measure: "Measure",
        fullscreen: "Full Screen",
        satellite: "Satellite View",
        terrain: "Terrain View",
        claims: "FRA Claims",
        villages: "Village Boundaries",
        landuse: "Land Use",
        waterbodies: "Water Bodies",
        homesteads: "Homesteads",
        priority: "Priority Heatmap"
      },
      claims: {
        title: "Claims Management",
        type: "Type",
        status: "Status",
        holder: "Holder Name",
        village: "Village",
        district: "District",
        state: "State",
        area: "Area (Ha)",
        submission: "Submission Date",
        actions: "Actions",
        verify: "Verify",
        approve: "Approve",
        reject: "Reject",
        assign: "Assign Officer",
        details: "View Details",
        bulkActions: "Bulk Actions",
        selectAll: "Select All",
        export: "Export Selected"
      },
      dss: {
        title: "Decision Support System",
        recommendations: "Scheme Recommendations",
        priority: "Priority",
        scheme: "Scheme",
        beneficiaries: "Est. Beneficiaries",
        cost: "Est. Cost",
        rationale: "Rationale",
        action: "Recommended Action",
        jalJeevan: "Jal Jeevan Mission",
        mgnrega: "MGNREGA",
        pmKisan: "PM-KISAN",
        dajgua: "DAJGUA",
        high: "High",
        medium: "Medium",
        low: "Low",
        aiPowered: "AI-Powered Decision Support",
        analytics: "Advanced analytics and scheme recommendations",
        generateRecommendations: "Generate New Recommendations",
        exportReport: "Export Report",
        searchSchemes: "Search schemes by name or sector",
        allSectors: "All Sectors",
        water: "Water & Sanitation",
        housing: "Housing",
        employment: "Employment",
        ruralDev: "Rural Development",
        highPriority: "High Priority",
        mediumPriority: "Medium Priority",
        lowPriority: "Low Priority",
        allPriority: "All Priority",
        activeSchemes: "Active Schemes",
        eligibleVillages: "Eligible Villages",
        allocatedBudget: "Allocated Budget",
        implementationProgress: "Implementation Progress",
        viewDetails: "View Details",
        implementationTimeline: "Implementation Timeline",
        outcomeTracking: "Outcome Tracking",
        overallImplementation: "Overall Implementation",
        budgetUtilization: "Budget Utilization",
        beneficiaryCoverage: "Beneficiary Coverage",
        pdfReport: "PDF Report",
        excel: "Excel"
      },
      upload: {
        title: "Data Upload",
        dragDrop: "Drag and drop files here",
        browse: "Browse Files",
        supportedFormats: "Supported formats: Shapefile (.shp), GeoJSON (.json), KML (.kml), CSV (.csv)",
        preview: "File Preview",
        features: "Features",
        validation: "Validation",
        upload: "Upload",
        cancel: "Cancel",
        progress: "Upload Progress",
        success: "Upload successful",
        error: "Upload failed",
        processing: "Processing file..."
      },
      common: {
        loading: "Loading...",
        error: "Error occurred",
        success: "Success",
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        view: "View",
        download: "Download",
        upload: "Upload",
        search: "Search",
        filter: "Filter",
        reset: "Reset",
        apply: "Apply",
        close: "Close",
        back: "Back",
        next: "Next",
        previous: "Previous",
        retry: "Retry",
        refresh: "Refresh",
        languageLocked: "Language locked to",
        changeLanguage: "To change language, go to Settings",
        confirmLanguageChange: "Are you sure you want to change the language? This will reload the page.",
        yes: "Yes",
        no: "No"
      }
    }
  },
  hi: {
    translation: {
      nav: {
        atlas: "एटलस",
        features: "विशेषताएं",
        impact: "प्रभाव", 
        about: "के बारे में",
        login: "लॉगिन",
        dashboard: "डैशबोर्ड",
        home: "होम",
        claims: "दावे",
        assets: "संपत्ति",
        schemes: "योजनाएं",
        uploads: "अपलोड", 
        reports: "रिपोर्ट",
        settings: "सेटिंग्स",
        profile: "प्रोफ़ाइल",
        logout: "लॉगआउट"
      },
      hero: {
        title: "AI-संचालित FRA एटलस",
        subtitle: "GeoSyncGIS",
        description: "मध्य प्रदेश, त्रिपुरा, ओडिशा और तेलंगाना में वन अधिकार अधिनियम की निगरानी और कार्यान्वयन के लिए अत्याधुनिक AI अंतर्दृष्टि और इंटरैक्टिव मैपिंग के साथ व्यापक डिजिटल प्लेटफॉर्म।",
        exploreAtlas: "एटलस एक्सप्लोर करें",
        learnMore: "और जानें",
        requestDemo: "डेमो का अनुरोध करें"
      },
      stats: {
        claimsDigitized: "FRA दावे डिजिटाइज़ किए गए",
        villagesMapped: "गांव मैप किए गए", 
        cssoCoverage: "CSS कवरेज",
        totalClaims: "कुल दावे",
        pattalHolders: "पट्टा धारक",
        titlesGranted: "शीर्षक प्रदान किए गए",
        schemesLayered: "योजनाओं की परतें"
      },
      dashboard: {
        overview: "अवलोकन",
        welcome: "स्वागत",
        quickStats: "त्वरित आंकड़े",
        search: "दावे, गांव, संपत्ति खोजें..."
      },
      dss: {
        title: "निर्णय सहायता प्रणाली",
        aiPowered: "AI-संचालित निर्णय सहायता",
        analytics: "उन्नत विश्लेषण और योजना सिफारिशें",
        generateRecommendations: "नई सिफारिशें उत्पन्न करें",
        exportReport: "रिपोर्ट निर्यात करें",
        searchSchemes: "नाम या क्षेत्र द्वारा योजनाएं खोजें",
        allSectors: "सभी क्षेत्र",
        water: "जल और स्वच्छता",
        housing: "आवास",
        employment: "रोजगार",
        ruralDev: "ग्रामीण विकास",
        highPriority: "उच्च प्राथमिकता",
        mediumPriority: "मध्यम प्राथमिकता",
        lowPriority: "निम्न प्राथमिकता",
        activeSchemes: "सक्रिय योजनाएं",
        eligibleVillages: "पात्र गांव",
        allocatedBudget: "आवंटित बजट",
        implementationProgress: "कार्यान्वयन प्रगति",
        viewDetails: "विवरण देखें"
      },
      common: {
        loading: "लोड हो रहा है...",
        save: "सेव करें",
        cancel: "रद्द करें",
        search: "खोजें",
        languageLocked: "भाषा लॉक है",
        changeLanguage: "भाषा बदलने के लिए सेटिंग्स में जाएं"
      }
    }
  },
  od: {
    translation: {
      nav: {
        atlas: "ଆଟଲାସ୍",
        features: "ବିଶେଷତା",
        impact: "ପ୍ରଭାବ",
        about: "ବିଷୟରେ",
        login: "ଲଗଇନ୍",
        dashboard: "ଡ୍ୟାସବୋର୍ଡ",
        home: "ଘର",
        claims: "ଦାବି",
        assets: "ସମ୍ପତ୍ତି",
        schemes: "ଯୋଜନା",
        uploads: "ଅପଲୋଡ୍",
        reports: "ରିପୋର୍ଟ",
        settings: "ସେଟିଂସ୍",
        profile: "ପ୍ରୋଫାଇଲ୍",
        logout: "ଲଗଆଉଟ୍"
      },
      hero: {
        title: "AI-ଚାଳିତ FRA ଆଟଲାସ୍",
        subtitle: "GeoSyncGIS",
        description: "ଅତ୍ୟାଧୁନିକ AI ଅନ୍ତର୍ଦୃଷ୍ଟି ଏବଂ ଇଣ୍ଟରାକ୍ଟିଭ୍ ମ୍ୟାପିଂ ସହିତ ଓଡ଼ିଶା, ମଧ୍ୟପ୍ରଦେଶ, ତ୍ରିପୁରା ଏବଂ ତେଲଙ୍ଗାନାରେ ବନ ଅଧିକାର ଆଇନର ନିରୀକ୍ଷଣ ଏବଂ କାର୍ଯ୍ୟାନ୍ବୟନ ପାଇଁ ବ୍ୟାପକ ଡିଜିଟାଲ୍ ପ୍ଲାଟଫର୍ମ।",
        exploreAtlas: "ଆଟଲାସ୍ ଅନୁସନ୍ଧାନ କରନ୍ତୁ",
        learnMore: "ଅଧିକ ଜାଣନ୍ତୁ",
        requestDemo: "ଡେମୋ ଅନୁରୋଧ କରନ୍ତୁ"
      },
      stats: {
        claimsDigitized: "FRA ଦାବି ଡିଜିଟାଇଜ୍ ହୋଇଛି",
        villagesMapped: "ଗାଁ ମ୍ୟାପ୍ ହୋଇଛି",
        cssoCoverage: "CSS କଭରେଜ୍",
        totalClaims: "ମୋଟ ଦାବି",
        pattalHolders: "ପଟ୍ଟା ଧାରକ",
        titlesGranted: "ଟାଇଟଲ୍ ପ୍ରଦାନ କରାଯାଇଛି",
        schemesLayered: "ଯୋଜନା ସ୍ତର"
      },
      dashboard: {
        overview: "ସମୀକ୍ଷା",
        welcome: "ସ୍ୱାଗତ",
        quickStats: "ତ୍ୱରିତ ପରିସଂଖ୍ୟାନ",
        search: "ଦାବି, ଗାଁ, ସମ୍ପତ୍ତି ଖୋଜନ୍ତୁ...",
        mapView: "ମ୍ୟାପ୍ ଦୃଶ୍ୟ"
      },
      dss: {
        title: "ନିର୍ଣ୍ଣୟ ସହାୟତା ପ୍ରଣାଳୀ",
        aiPowered: "AI-ଚାଳିତ ନିର୍ଣ୍ଣୟ ସହାୟତା",
        analytics: "ଉନ୍ନତ ବିଶ୍ଳେଷଣ ଏବଂ ଯୋଜନା ସିଫାରିସ",
        generateRecommendations: "ନୂଆ ସିଫାରିସ ଉତ୍ପନ୍ନ କରନ୍ତୁ",
        exportReport: "ରିପୋର୍ଟ ନିର୍ୟାତ କରନ୍ତୁ",
        searchSchemes: "ନାମ କିମ୍ବା କ୍ଷେତ୍ର ଦ୍ୱାରା ଯୋଜନା ଖୋଜନ୍ତୁ",
        allSectors: "ସମସ୍ତ କ୍ଷେତ୍ର",
        water: "ଜଳ ଏବଂ ସଫାଇ",
        housing: "ଆବାସ",
        employment: "କାର୍ୟ୍ୟ ସଂସ୍ଥାନ",
        ruralDev: "ଗ୍ରାମୀଣ ବିକାଶ",
        activeSchemes: "ସକ୍ରିୟ ଯୋଜନା",
        eligibleVillages: "ଯୋଗ୍ୟ ଗାଁ",
        viewDetails: "ବିବରଣୀ ଦେଖନ୍ତୁ"
      },
      login: {
        title: "FRA ଆଟଲାସ୍‌କୁ ଲଗଇନ୍ କରନ୍ତୁ",
        subtitle: "ଆପଣଙ୍କର ଭୂମିକା-ନିର୍ଦ୍ଦିଷ୍ଟ ଡ୍ୟାସବୋର୍ଡ ପ୍ରବେଶ କରନ୍ତୁ",
        username: "ଉପଭୋଗକାରୀ ନାମ",
        password: "ପାସୱାର୍ଡ",
        role: "ଭୂମିକା ବାଛନ୍ତୁ",
        loginButton: "ଲଗଇନ୍",
        forgotPassword: "ପାସୱାର୍ଡ ଭୁଲିଯାଇଛନ୍ତି?",
        demoCredentials: "ଡେମୋ ପ୍ରମାଣପତ୍ର ଉପଲବ୍ଧ",
        selectRole: "ଜାରି ରଖିବା ପାଇଁ ଆପଣଙ୍କର ଭୂମିକା ବାଛନ୍ତୁ",
        credentials: {
          admin: "ଆଡମିନ୍: admin_demo / admin123",
          state: "ରାଜ୍ୟ ଅଧିକାରୀ: state_demo / state123",
          district: "ଜିଲ୍ଲା ଅଧିକାରୀ: district_demo / district123",
          ngo: "NGO ଉପଭୋଗକାରୀ: ngo_demo / ngo123",
          public: "ସାର୍ବଜନୀନ ଦର୍ଶକ: public_demo / public123"
        }
      },
      common: {
        loading: "ଲୋଡ୍ ହେଉଛି...",
        save: "ସେଭ୍ କରନ୍ତୁ",
        cancel: "ବାତିଲ୍ କରନ୍ତୁ",
        search: "ଖୋଜନ୍ତୁ"
      }
    }
  },
  te: {
    translation: {
      nav: {
        atlas: "అట్లాస్",
        features: "ఫీచర్లు",
        impact: "ప్రభావం",
        about: "గురించి",
        login: "లాగిన్",
        dashboard: "డ్యాష్‌బోర్డ్",
        home: "హోమ్",
        claims: "దావాలు",
        assets: "ఆస్తులు",
        schemes: "పథకాలు",
        uploads: "అప్‌లోడ్‌లు",
        reports: "నివేదికలు",
        settings: "సెట్టింగ్‌లు",
        profile: "ప్రొఫైల్",
        logout: "లాగౌట్"
      },
      hero: {
        title: "AI-శక్తితో FRA అట్లాస్",
        subtitle: "GeoSyncGIS",
        description: "అత్యాధునిక AI అంతర్దృష్టులు మరియు ఇంటరాక్టివ్ మ్యాపింగ్‌తో తెలంగాణ, మధ్యప్రదేశ్, త్రిపుర మరియు ఒడిశాలో అటవీ హక్కుల చట్టాన్ని పర్యవేక్షించడం మరియు అమలు చేయడం కోసం సమగ్ర డిజిటల్ ప్లాట్‌ఫారమ్।",
        exploreAtlas: "అట్లాస్‌ను అన్వేషించండి",
        learnMore: "మరింత తెలుసుకోండి",
        requestDemo: "డెమో అభ్యర్థించండి"
      },
      stats: {
        claimsDigitized: "FRA దావాలు డిజిటైజ్ చేయబడ్డాయి",
        villagesMapped: "గ్రామాలు మ్యాప్ చేయబడ్డాయి",
        cssoCoverage: "CSS కవరేజ్",
        totalClaims: "మొత్తం దావాలు",
        pattalHolders: "పట్టా హోల్డర్లు",
        titlesGranted: "టైటిల్స్ మంజూరు చేయబడ్డాయి",
        schemesLayered: "పథకాల లేయర్లు"
      },
      dashboard: {
        overview: "సమీక్ష",
        welcome: "స్వాగతం",
        quickStats: "శీఘ్ర గణాంకాలు",
        search: "దావాలు, గ్రామాలు, ఆస్తులను వెతకండి...",
        mapView: "మ్యాప్ వ్యూ"
      },
      dss: {
        title: "నిర్ణాయాల సహాయతా వ్యవస్థ",
        aiPowered: "AI-శక్తితో నిర్ణాయాల సహాయతా",
        analytics: "మెరుగైన విశ్లేషణ మరియు పథక సిఫారసులు",
        generateRecommendations: "కొత్త సిఫారసులను ఉత్పత్తి చేయండి",
        exportReport: "రిపోర్ట్ ఎక్స్‌పోర్ట్ చేయండి",
        searchSchemes: "పేరు లేదా సెక్టర్ ద్వారా పథకాలను వెతకండి",
        allSectors: "అన్ని సెక్టర్లు",
        water: "నీరు మరియు స్వచ్ఛత",
        housing: "ఆవాసాలు",
        employment: "వేలావకాశాలు",
        ruralDev: "గ్రామీణ వికాసం",
        activeSchemes: "సక్రియ పథకాలు",
        eligibleVillages: "అర్హత గ్రామాలు",
        viewDetails: "వివరాలను చూడండి"
      },
      login: {
        title: "FRA అట్లాస్‌కు లాగిన్ చేయండి",
        subtitle: "మీ రోల్-స్పెసిఫిక్ డ్యాష్‌బోర్డ్‌ను యాక్సెస్ చేయండి",
        username: "యూజర్‌నేమ్",
        password: "పాస్‌వర్డ్",
        role: "రోల్ ఎంచుకోండి",
        loginButton: "లాగిన్",
        forgotPassword: "పాస్‌వర్డ్ మర్చిపోయారా?",
        demoCredentials: "డెమో క్రెడెన్షియల్స్ అందుబాటులో ఉన్నాయి",
        selectRole: "కొనసాగించడానికి మీ రోల్‌ను ఎంచుకోండి",
        credentials: {
          admin: "అడ్మిన్: admin_demo / admin123",
          state: "రాష్ట్ర అధికారి: state_demo / state123",
          district: "జిల్లా అధికారి: district_demo / district123",
          ngo: "NGO యూజర్: ngo_demo / ngo123",
          public: "పబ్లిక్ వ్యూయర్: public_demo / public123"
        }
      },
      common: {
        loading: "లోడ్ అవుతోంది...",
        save: "సేవ్ చేయండి",
        cancel: "రద్దు చేయండి",
        search: "వెతకండి"
      }
    }
  },
  bn: {
    translation: {
      nav: {
        atlas: "অ্যাটলাস",
        features: "বৈশিষ্ট্য",
        impact: "প্রভাব",
        about: "সম্পর্কে",
        login: "লগইন",
        dashboard: "ড্যাশবোর্ড",
        home: "হোম",
        claims: "দাবি",
        assets: "সম্পদ",
        schemes: "প্রকল্প",
        uploads: "আপলোড",
        reports: "রিপোর্ট",
        settings: "সেটিংস",
        profile: "প্রোফাইল",
        logout: "লগআউট"
      },
      hero: {
        title: "AI-চালিত FRA অ্যাটলাস",
        subtitle: "GeoSyncGIS",
        description: "অত্যাধুনিক AI অন্তর্দৃষ্টি এবং ইন্টারঅ্যাক্টিভ ম্যাপিং সহ পশ্চিমবঙ্গ, মধ্যপ্রদেশ, ত্রিপুরা এবং তেলেঙ্গানায় বন অধিকার আইন পর্যবেক্ষণ এবং বাস্তবায়নের জন্য ব্যাপক ডিজিটাল প্ল্যাটফর্ম।",
        exploreAtlas: "অ্যাটলাস অন্বেষণ করুন",
        learnMore: "আরও জানুন",
        requestDemo: "ডেমো অনুরোধ করুন"
      },
      stats: {
        claimsDigitized: "FRA দাবি ডিজিটাইজড",
        villagesMapped: "গ্রাম ম্যাপ করা হয়েছে",
        cssoCoverage: "CSS কভারেজ",
        totalClaims: "মোট দাবি",
        pattalHolders: "পট্টা ধারক",
        titlesGranted: "শিরোনাম প্রদান করা হয়েছে",
        schemesLayered: "প্রকল্প স্তর"
      },
      dashboard: {
        overview: "সংক্ষিপ্ত বিবরণ",
        welcome: "স্বাগতম",
        quickStats: "দ্রুত পরিসংখ্যান",
        search: "দাবি, গ্রাম, সম্পদ খুঁজুন...",
        mapView: "ম্যাপ ভিউ"
      },
      dss: {
        title: "সিদ্ধান্ত সহায়তা ব্যবস্থা",
        aiPowered: "AI-চালিত সিদ্ধান্ত সহায়তা",
        analytics: "উন্নত বিশ্লেষণ এবং প্রকল্প সুপারিশ",
        generateRecommendations: "নতুন সুপারিশ তৈরি করুন",
        exportReport: "রিপোর্ট রপ্তানি করুন",
        searchSchemes: "নাম বা সেক্টর দিয়ে প্রকল্প খুঁজুন",
        allSectors: "সব সেক্টর",
        water: "পানি এবং স্বাস্থ্যবিধি",
        housing: "আবাসন",
        employment: "চাকরি",
        ruralDev: "গ্রামীণ উন্নয়ন",
        activeSchemes: "সক্রিয় প্রকল্প",
        eligibleVillages: "যোগ্য গ্রাম",
        viewDetails: "বিস্তারিত দেখুন"
      },
      login: {
        title: "FRA অ্যাটলাসে লগইন করুন",
        subtitle: "আপনার ভূমিকা-নির্দিষ্ট ড্যাশবোর্ড অ্যাক্সেস করুন",
        username: "ব্যবহারকারীর নাম",
        password: "পাসওয়ার্ড",
        role: "ভূমিকা নির্বাচন করুন",
        loginButton: "লগইন",
        forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
        demoCredentials: "ডেমো প্রমাণপত্র উপলব্ধ",
        selectRole: "চালিয়ে যেতে আপনার ভূমিকা নির্বাচন করুন",
        credentials: {
          admin: "অ্যাডমিন: admin_demo / admin123",
          state: "রাজ্য কর্মকর্তা: state_demo / state123",
          district: "জেলা কর্মকর্তা: district_demo / district123",
          ngo: "NGO ব্যবহারকারী: ngo_demo / ngo123",
          public: "পাবলিক ভিউয়ার: public_demo / public123"
        }
      },
      common: {
        loading: "লোড হচ্ছে...",
        save: "সংরক্ষণ করুন",
        cancel: "বাতিল করুন",
        search: "খুঁজুন"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;