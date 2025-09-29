import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const languages = {
  en: { name: 'English', code: 'en', font: 'font-sans' },
  hi: { name: 'हिन्दी', code: 'hi', font: 'font-hindi' },
  ta: { name: 'தமிழ்', code: 'ta', font: 'font-tamil' },
  te: { name: 'తెలుగు', code: 'te', font: 'font-telugu' },
  bn: { name: 'বাংলা', code: 'bn', font: 'font-bengali' },
  gu: { name: 'ગુજરાતી', code: 'gu', font: 'font-gujarati' },
  kn: { name: 'ಕನ್ನಡ', code: 'kn', font: 'font-kannada' },
  ml: { name: 'മലയാളം', code: 'ml', font: 'font-malayalam' },
  mr: { name: 'मराठी', code: 'mr', font: 'font-marathi' },
  pa: { name: 'ਪੰਜਾਬੀ', code: 'pa', font: 'font-punjabi' },
  ur: { name: 'اردو', code: 'ur', font: 'font-urdu' }
};

const translations = {
  en: {
    // Common
    welcome: 'Welcome',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    dashboard: 'Dashboard',
    profile: 'Profile',
    settings: 'Settings',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    view: 'View',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Info',
    
    // Navigation
    home: 'Home',
    chatbot: 'AI Chatbot',
    screening: 'Mental Health Screening',
    appointments: 'Appointments',
    resources: 'Resources',
    forum: 'Peer Support Forum',
    admin: 'Admin',
    
    // Mental Health
    mentalHealth: 'Mental Health',
    anxiety: 'Anxiety',
    depression: 'Depression',
    stress: 'Stress',
    mindfulness: 'Mindfulness',
    copingSkills: 'Coping Skills',
    relationships: 'Relationships',
    academic: 'Academic Support',
    
    // Chatbot
    startChat: 'Start Chat',
    sendMessage: 'Send Message',
    typeMessage: 'Type your message...',
    chatHistory: 'Chat History',
    newChat: 'New Chat',
    
    // Screening
    takeScreening: 'Take Screening',
    screeningResults: 'Screening Results',
    severity: 'Severity',
    recommendations: 'Recommendations',
    
    // Appointments
    bookAppointment: 'Book Appointment',
    myAppointments: 'My Appointments',
    upcomingAppointments: 'Upcoming Appointments',
    pastAppointments: 'Past Appointments',
    
    // Resources
    browseResources: 'Browse Resources',
    featuredResources: 'Featured Resources',
    trendingResources: 'Trending Resources',
    categories: 'Categories',
    
    // Forum
    createPost: 'Create Post',
    reply: 'Reply',
    like: 'Like',
    share: 'Share',
    report: 'Report',
    
    // Admin
    analytics: 'Analytics',
    users: 'Users',
    reports: 'Reports',
    systemHealth: 'System Health'
  },
  hi: {
    // Common
    welcome: 'स्वागत है',
    login: 'लॉगिन',
    register: 'रजिस्टर',
    logout: 'लॉगआउट',
    dashboard: 'डैशबोर्ड',
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्स',
    save: 'सेव',
    cancel: 'कैंसिल',
    delete: 'डिलीट',
    edit: 'एडिट',
    view: 'व्यू',
    search: 'खोजें',
    filter: 'फिल्टर',
    sort: 'सॉर्ट',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफलता',
    warning: 'चेतावनी',
    info: 'जानकारी',
    
    // Navigation
    home: 'होम',
    chatbot: 'AI चैटबॉट',
    screening: 'मानसिक स्वास्थ्य जांच',
    appointments: 'अपॉइंटमेंट',
    resources: 'संसाधन',
    forum: 'सहकर्मी सहायता फोरम',
    admin: 'एडमिन',
    
    // Mental Health
    mentalHealth: 'मानसिक स्वास्थ्य',
    anxiety: 'चिंता',
    depression: 'अवसाद',
    stress: 'तनाव',
    mindfulness: 'माइंडफुलनेस',
    copingSkills: 'सामना करने के कौशल',
    relationships: 'रिश्ते',
    academic: 'शैक्षणिक सहायता',
    
    // Chatbot
    startChat: 'चैट शुरू करें',
    sendMessage: 'मैसेज भेजें',
    typeMessage: 'अपना मैसेज टाइप करें...',
    chatHistory: 'चैट इतिहास',
    newChat: 'नई चैट',
    
    // Screening
    takeScreening: 'जांच करें',
    screeningResults: 'जांच परिणाम',
    severity: 'गंभीरता',
    recommendations: 'सिफारिशें',
    
    // Appointments
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    myAppointments: 'मेरे अपॉइंटमेंट',
    upcomingAppointments: 'आगामी अपॉइंटमेंट',
    pastAppointments: 'पिछले अपॉइंटमेंट',
    
    // Resources
    browseResources: 'संसाधन ब्राउज़ करें',
    featuredResources: 'विशेष संसाधन',
    trendingResources: 'ट्रेंडिंग संसाधन',
    categories: 'श्रेणियां',
    
    // Forum
    createPost: 'पोस्ट बनाएं',
    reply: 'जवाब दें',
    like: 'लाइक',
    share: 'शेयर',
    report: 'रिपोर्ट',
    
    // Admin
    analytics: 'विश्लेषण',
    users: 'उपयोगकर्ता',
    reports: 'रिपोर्ट्स',
    systemHealth: 'सिस्टम हेल्थ'
  }
};

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
    setIsRTL(['ar', 'ur'].includes(savedLanguage));
    
    // Apply language-specific font to document
    const languageInfo = languages[savedLanguage] || languages.en;
    document.documentElement.className = languageInfo.font;
  }, []);

  const changeLanguage = (languageCode) => {
    setCurrentLanguage(languageCode);
    setIsRTL(['ar', 'ur'].includes(languageCode));
    localStorage.setItem('language', languageCode);
    
    // Apply language-specific font to document
    const languageInfo = languages[languageCode] || languages.en;
    document.documentElement.className = languageInfo.font;
    
    // Force re-render by updating document direction
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  };

  const t = (key) => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  };

  const getCurrentLanguageInfo = () => {
    return languages[currentLanguage] || languages.en;
  };

  const value = {
    currentLanguage,
    languages,
    isRTL,
    changeLanguage,
    t,
    getCurrentLanguageInfo
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
