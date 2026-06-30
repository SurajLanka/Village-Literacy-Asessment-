import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Landmark, Menu, X, Globe, User, ShieldCheck } from 'lucide-react';

export default function Header({ currentTab, setCurrentTab }) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', labelKey: 'nav.home' },
    { id: 'assessments', labelKey: 'nav.assessments' },
    { id: 'pathways', labelKey: 'nav.pathways' },
    { id: 'simulations', labelKey: 'nav.simulations' },
    { id: 'schemes', labelKey: 'nav.schemes' },
    { id: 'opportunities', labelKey: 'nav.opportunities' },
    { id: 'trustShield', labelKey: 'nav.trustShield' },
    { id: 'profile', labelKey: 'nav.profile' }
  ];

  const handleNavClick = (tabId) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '80px',
      backgroundColor: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--neutral-100)',
      zIndex: 90,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Logo */}
      <div 
        onClick={() => handleNavClick('home')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer'
        }}
      >
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          backgroundColor: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          boxShadow: '0 4px 10px rgba(0, 167, 111, 0.3)'
        }}>
          <Landmark size={22} />
        </div>
        <div>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '20px',
            fontWeight: 800,
            color: 'var(--neutral-900)',
            letterSpacing: '-0.5px',
            display: 'block',
            lineHeight: 1.1
          }}>JanSetu</span>
          <span style={{
            fontSize: '10px',
            fontWeight: 500,
            color: 'var(--primary)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            display: 'block'
          }}>Citizen Bridge</span>
        </div>
      </div>

      {/* Desktop Nav Items */}
      <nav style={{
        display: 'none',
        gap: '8px',
        alignItems: 'center'
      }} className="desktop-nav-only">
        {navItems.map(item => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--primary)' : 'var(--neutral-600)',
                backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                cursor: 'pointer',
                transition: 'var(--transition)'
              }}
            >
              {t(item.labelKey)}
            </button>
          );
        })}
      </nav>

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav-only {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>

      {/* Language Selector + Mobile Toggle */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        {/* Language buttons */}
        <div style={{
          display: 'flex',
          backgroundColor: 'var(--neutral-100)',
          padding: '4px',
          borderRadius: '8px',
          gap: '2px'
        }}>
          <button
            onClick={() => setLanguage('en')}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: 'none',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: language === 'en' ? 'white' : 'transparent',
              color: language === 'en' ? 'var(--primary)' : 'var(--neutral-500)',
              boxShadow: language === 'en' ? 'var(--shadow-sm)' : 'none',
              transition: 'var(--transition)'
            }}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('hi')}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: 'none',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: language === 'hi' ? 'white' : 'transparent',
              color: language === 'hi' ? 'var(--primary)' : 'var(--neutral-500)',
              boxShadow: language === 'hi' ? 'var(--shadow-sm)' : 'none',
              transition: 'var(--transition)'
            }}
          >
            हिन्दी
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-menu-btn"
          style={{
            border: 'none',
            background: 'none',
            color: 'var(--neutral-700)',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '80px',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'white',
          zIndex: 89,
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
          gap: '12px',
          animation: 'fadeIn 0.2s ease'
        }}>
          {navItems.map(item => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '16px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--primary)' : 'var(--neutral-700)',
                  backgroundColor: isActive ? 'var(--primary-light)' : 'var(--neutral-50)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'var(--transition)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>{t(item.labelKey)}</span>
                {isActive && <div style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary)'
                }} />}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
