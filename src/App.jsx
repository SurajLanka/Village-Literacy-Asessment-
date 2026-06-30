import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Chatbot from './components/Chatbot';

// Views
import Home from './views/Home';
import Assessments from './views/Assessments';
import Pathways from './views/Pathways';
import PracticeLab from './views/PracticeLab';
import Schemes from './views/Schemes';
import Opportunities from './views/Opportunities';
import TrustShield from './views/TrustShield';
import Profile from './views/Profile';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [driScore, setDriScore] = useState(0);
  const [selectedSimSlug, setSelectedSimSlug] = useState(null);

  useEffect(() => {
    const savedScore = localStorage.getItem('jansetu_dri_score');
    if (savedScore) {
      setDriScore(parseInt(savedScore));
    }
  }, []);

  const renderView = () => {
    switch (currentTab) {
      case 'home':
        return <Home setCurrentTab={setCurrentTab} />;
      case 'assessments':
        return <Assessments setCurrentTab={setCurrentTab} setDriScore={setDriScore} />;
      case 'pathways':
        return <Pathways setCurrentTab={setCurrentTab} setSelectedSimSlug={setSelectedSimSlug} />;
      case 'simulations':
        return <PracticeLab selectedSimSlug={selectedSimSlug} setSelectedSimSlug={setSelectedSimSlug} />;
      case 'schemes':
        return <Schemes />;
      case 'opportunities':
        return <Opportunities />;
      case 'trustShield':
        return <TrustShield />;
      case 'profile':
        return <Profile driScore={driScore} />;
      default:
        return <Home setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="app-container">
        {/* Navigation Header */}
        <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Dynamic Page Render */}
        <main className="content-wrapper">
          {renderView()}
        </main>

        {/* Floating Chatbot Assistant */}
        <Chatbot />
      </div>
    </LanguageProvider>
  );
}
