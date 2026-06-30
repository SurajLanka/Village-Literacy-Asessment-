import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Award, BookOpen, Shield, HelpCircle, ArrowRight, CheckCircle2, BadgeCheck } from 'lucide-react';

export default function Home({ setCurrentTab }) {
  const { t } = useLanguage();

  const journeySteps = [
    { step: 1, title: { en: "Assess", hi: "मूल्यांकन" }, desc: { en: "Take a 2-minute assessment to find your digital skill strengths and gaps.", hi: "अपनी डिजिटल कौशल ताकत और अंतराल को खोजने के लिए एक त्वरित मूल्यांकन लें।" }, icon: HelpCircle, tab: 'assessments' },
    { step: 2, title: { en: "Learn", hi: "सीखें" }, desc: { en: "Follow step-by-step pathways on banking, safety, and smartphone operations.", hi: "बैंकिंग, सुरक्षा और स्मार्टफोन संचालन पर चरण-दर-चरण पाठ्यक्रमों का पालन करें।" }, icon: BookOpen, tab: 'pathways' },
    { step: 3, title: { en: "Practice", hi: "अभ्यास करें" }, desc: { en: "Complete real-world interactive simulations (UPI payments, ATM cash withdrawal, fake calls).", hi: "वास्तविक दुनिया के इंटरैक्टिव सिमुलेशन (UPI भुगतान, ATM नकद निकासी, फर्जी कॉल) का अभ्यास करें।" }, icon: BadgeCheck, tab: 'simulations' },
    { step: 4, title: { en: "Achieve", hi: "प्रमाणपत्र पाएं" }, desc: { en: "Earn verified digital certificates and unlock job/scholarship opportunities.", hi: "सत्यापित डिजिटल प्रमाणपत्र अर्जित करें और रोजगार/छात्रवृत्ति के अवसरों को अनलॉक करें।" }, icon: Award, tab: 'profile' }
  ];

  const features = [
    {
      id: 'pathways',
      title: { en: "Learning Paths", hi: "सीखने का मार्ग" },
      desc: { en: "Structured modules designed for first-time internet users, seniors, and students.", hi: "इंटरनेट के नए उपयोगकर्ताओं, वरिष्ठ नागरिकों और छात्रों के लिए डिज़ाइन किए गए संरचित पाठ्यक्रम।" },
      color: 'var(--secondary)',
      lightColor: 'var(--secondary-light)',
      icon: BookOpen
    },
    {
      id: 'simulations',
      title: { en: "Practice Lab", hi: "अभ्यास लैब" },
      desc: { en: "Safe simulators for digital payments, DigiLocker docs, and ATM withdrawals without risk.", hi: "बिना किसी जोखिम के डिजिटल भुगतान, डिजिलॉकर दस्तावेजों और एटीएम निकासी के लिए सुरक्षित सिम्युलेटर।" },
      color: 'var(--primary)',
      lightColor: 'var(--primary-light)',
      icon: BadgeCheck
    },
    {
      id: 'trustShield',
      title: { en: "Trust Shield", hi: "ट्रस्ट शील्ड" },
      desc: { en: "AI checker to scan suspicious screenshots, QR codes, and SMS messages for fraud.", hi: "धोखाधड़ी के लिए संदिग्ध स्क्रीनशॉट, क्यूआर कोड और एसएमएस संदेशों को स्कैन करने के लिए एआई चेकर।" },
      color: 'var(--danger)',
      lightColor: 'var(--danger-light)',
      icon: Shield
    },
    {
      id: 'schemes',
      title: { en: "Government Schemes", hi: "सरकारी योजनाएं" },
      desc: { en: "Eligibility calculator matching you to schemes like PM Kisan, PMAY, and SSY.", hi: "पीएम किसान, पीएमएवाई और एसएसवाई जैसी सरकारी योजनाओं से आपका मिलान करने वाला पात्रता कैलकुलेटर।" },
      color: 'var(--warning)',
      lightColor: 'var(--warning-light)',
      icon: Award
    }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
      
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--secondary-light) 100%)',
        borderRadius: '24px',
        padding: '60px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(0, 167, 111, 0.1)'
      }}>
        {/* Decorative backdrop shapes */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(0, 167, 111, 0.05)',
          filter: 'blur(40px)',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(26, 111, 239, 0.05)',
          filter: 'blur(40px)',
          zIndex: 0
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            color: 'var(--primary)',
            backgroundColor: 'white',
            padding: '6px 16px',
            borderRadius: '9999px',
            boxShadow: 'var(--shadow-sm)',
            display: 'inline-block',
            marginBottom: '20px'
          }}>
            🇮🇳 Digital India (डिजिटल भारत)
          </span>
          <h1 style={{
            fontSize: '44px',
            fontWeight: 800,
            lineHeight: 1.15,
            color: 'var(--neutral-900)',
            marginBottom: '16px',
            fontFamily: 'var(--font-heading)'
          }}>
            {t('home.welcome')}
          </h1>
          <p style={{
            fontSize: '20px',
            fontWeight: 600,
            color: 'var(--primary)',
            marginBottom: '24px',
            fontFamily: 'var(--font-heading)'
          }}>
            {t('home.tagline')}
          </p>
          <p style={{
            fontSize: '16px',
            color: 'var(--neutral-600)',
            marginBottom: '36px',
            maxWidth: '650px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.6
          }}>
            {t('home.subtitle')}
          </p>
          
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => { setCurrentTab('assessments'); window.scrollTo(0, 0); }}
              className="btn-primary"
              style={{ padding: '14px 32px', borderRadius: '12px' }}
            >
              <span>{t('dri.startAssessment')}</span>
              <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => { setCurrentTab('pathways'); window.scrollTo(0, 0); }}
              className="btn-outline"
              style={{ 
                padding: '14px 32px', 
                borderRadius: '12px',
                backgroundColor: 'white',
                border: '1px solid rgba(0, 0, 0, 0.1)'
              }}
            >
              <span>{t('common.learnMore')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '28px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
            {t('dri.subtitle')}
          </h2>
          <p style={{ color: 'var(--neutral-500)', fontSize: '15px', marginTop: '6px' }}>
            Select a module below to start practicing digital skills.
          </p>
        </div>

        <div className="grid-cols-2">
          {features.map(f => {
            const Icon = f.icon;
            return (
              <div 
                key={f.id} 
                onClick={() => { setCurrentTab(f.id); window.scrollTo(0, 0); }}
                className="premium-card" 
                style={{ 
                  cursor: 'pointer',
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'flex-start'
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  backgroundColor: f.lightColor,
                  color: f.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={28} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 700 }}>
                    {f.title[t('language') === 'hi' ? 'hi' : 'en']}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {f.desc[t('language') === 'hi' ? 'hi' : 'en']}
                  </p>
                  <span style={{ 
                    fontSize: '13px', 
                    fontWeight: 600, 
                    color: f.color, 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px',
                    marginTop: '4px' 
                  }}>
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Journey Timeline */}
      <section style={{
        backgroundColor: 'var(--neutral-900)',
        color: 'white',
        borderRadius: '24px',
        padding: '50px 30px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '28px', color: 'white', fontFamily: 'var(--font-heading)' }}>
            Your Journey in 4 Simple Steps
          </h2>
          <p style={{ color: 'var(--neutral-300)', fontSize: '14px', marginTop: '6px' }}>
            We guide you from a digital beginner to a certified independent user.
          </p>
        </div>

        <div className="grid-cols-4">
          {journeySteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.step}
                onClick={() => { setCurrentTab(item.tab); window.scrollTo(0, 0); }}
                style={{
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '20px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  marginBottom: '6px'
                }}>
                  <Icon size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Step {item.step}
                  </span>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'white', marginTop: '4px' }}>
                    {item.title[t('language') === 'hi' ? 'hi' : 'en']}
                  </h3>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--neutral-300)', lineHeight: '1.4' }}>
                  {item.desc[t('language') === 'hi' ? 'hi' : 'en']}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Safety & Trust Badges Footer */}
      <section style={{
        borderTop: '1px solid var(--neutral-200)',
        paddingTop: '30px',
        display: 'flex',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        gap: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--neutral-500)' }}>
          <CheckCircle2 size={20} style={{ color: 'var(--primary)' }} />
          <span style={{ fontSize: '14px', fontWeight: 600 }}>Bank-grade Security</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--neutral-500)' }}>
          <CheckCircle2 size={20} style={{ color: 'var(--primary)' }} />
          <span style={{ fontSize: '14px', fontWeight: 600 }}>10+ Local Languages</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--neutral-500)' }}>
          <CheckCircle2 size={20} style={{ color: 'var(--primary)' }} />
          <span style={{ fontSize: '14px', fontWeight: 600 }}>Works Offline/PWA</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--neutral-500)' }}>
          <CheckCircle2 size={20} style={{ color: 'var(--primary)' }} />
          <span style={{ fontSize: '14px', fontWeight: 600 }}>Free Forever</span>
        </div>
      </section>

    </div>
  );
}
