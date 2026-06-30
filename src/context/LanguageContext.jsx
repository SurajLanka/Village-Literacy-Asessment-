import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LanguageContext = createContext(undefined);

const translations = {
  // Common Buttons & Statuses
  "common.getStarted": { en: "Get Started", hi: "शुरू करें" },
  "common.learnMore": { en: "Learn More", hi: "और जानें" },
  "common.continue": { en: "Continue", hi: "जारी रखें" },
  "common.back": { en: "Back", hi: "वापस" },
  "common.next": { en: "Next", hi: "अगला" },
  "common.finish": { en: "Finish", hi: "समाप्त" },
  "common.save": { en: "Save", hi: "सेव करें" },
  "common.cancel": { en: "Cancel", hi: "रद्द करें" },
  "common.loading": { en: "Loading...", hi: "लोड हो रहा है..." },
  "common.success": { en: "Success", hi: "सफल" },
  "common.error": { en: "Error", hi: "त्रुटि" },
  
  // Navigation Tabs
  "nav.home": { en: "Home", hi: "होम" },
  "nav.assessments": { en: "Assessments", hi: "मूल्यांकन" },
  "nav.pathways": { en: "Learning Paths", hi: "सीखने का मार्ग" },
  "nav.simulations": { en: "Practice Lab", hi: "अभ्यास लैब" },
  "nav.schemes": { en: "Govt Schemes", hi: "सरकारी योजनाएं" },
  "nav.opportunities": { en: "Opportunities", hi: "अवसर" },
  "nav.trustShield": { en: "Trust Shield", hi: "ट्रस्ट शील्ड" },
  "nav.profile": { en: "Profile", hi: "प्रोफाइल" },

  // Home Page
  "home.welcome": { en: "Welcome to JanSetu", hi: "जनसेतु में आपका स्वागत है" },
  "home.tagline": { en: "Connecting Every Citizen to Opportunity", hi: "हर नागरिक को अवसर से जोड़ना" },
  "home.subtitle": { en: "Learn digital skills, access government services, and protect yourself from fraud - all in your language.", hi: "डिजिटल कौशल सीखें, सरकारी सेवाओं का लाभ उठाएं, और धोखाधड़ी से बचें - सब आपकी भाषा में।" },

  // DRI (Digital Readiness Index)
  "dri.title": { en: "Digital Readiness Index", hi: "डिजिटल रेडीनेस इंडेक्स" },
  "dri.subtitle": { en: "Discover your digital strengths and areas for growth", hi: "अपनी डिजिटल ताकत और सुधार के क्षेत्र जानें" },
  "dri.startAssessment": { en: "Start Assessment", hi: "मूल्यांकन शुरू करें" },
  "dri.yourScore": { en: "Your Score", hi: "आपका स्कोर" },
  "dri.takeReassessment": { en: "Take Again", hi: "फिर से लें" },

  // Practice Lab
  "sim.title": { en: "Practice Lab", hi: "अभ्यास लैब" },
  "sim.subtitle": { en: "Learn by doing in a safe environment", hi: "सुरक्षित वातावरण में करके सीखें" },
  "sim.startPractice": { en: "Start Practice", hi: "अभ्यास शुरू करें" },

  // Trust Shield
  "trust.title": { en: "Trust Shield", hi: "ट्रस्ट शील्ड" },
  "trust.subtitle": { en: "Protect yourself from fraud and scams", hi: "धोखाधड़ी और घोटालों से अपनी रक्षा करें" },
  "trust.scanScreenshot": { en: "Scan Screenshot", hi: "स्क्रीनशॉट स्कैन करें" },
  "trust.scanQR": { en: "Scan QR Code", hi: "QR कोड स्कैन करें" },
  "trust.checkSMS": { en: "Check SMS", hi: "SMS जांचें" },

  // Schemes
  "schemes.title": { en: "Government Schemes", hi: "सरकारी योजनाएं" },
  "schemes.findSchemes": { en: "Find Schemes for You", hi: "आपके लिए योजनाएं खोजें" },
  "schemes.checkEligibility": { en: "Check Eligibility", hi: "पात्रता जांचें" },

  // Profile
  "profile.title": { en: "Your Profile", hi: "आपकी प्रोफाइल" },
  "profile.certificates": { en: "Certificates", hi: "प्रमाण पत्र" },
  "profile.progress": { en: "Your Progress", hi: "आपकी प्रगति" },
  
  // Levels
  "level.explorer": { en: "Explorer (शुरुआती)", hi: "एक्सप्लोरर (शुरुआती)" },
  "level.emerging": { en: "Emerging (उभरता)", hi: "इमर्जिंग (उभरता)" },
  "level.independent": { en: "Independent (स्वतंत्र)", hi: "इंडिपेंडेंट (स्वतंत्र)" },
  "level.empowered": { en: "Empowered (सशक्त)", hi: "एम्पावर्ड (सशक्त)" },
  "level.leader": { en: "Digital Leader (डिजिटल लीडर)", hi: "डिजिटल लीडर (मार्गदर्शक)" }
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem("jansetu_language") || "en";
  });

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    localStorage.setItem("jansetu_language", lang);
    document.documentElement.lang = lang;
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback((key) => {
    const translation = translations[key];
    if (translation) {
      return translation[language] || translation.en;
    }
    return key;
  }, [language]);

  const getLocalizedText = useCallback((obj) => {
    if (!obj) return "";
    return obj[language] || obj.en || "";
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getLocalizedText }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
