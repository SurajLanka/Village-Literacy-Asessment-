import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Briefcase, GraduationCap, Users, Search, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const opportunitiesData = [
  {
    id: "o1",
    type: "jobs",
    title: { en: "CSC Data Entry Assistant", hi: "CSC डेटा एंट्री सहायक" },
    provider: "Common Service Center (CSC) India",
    salary: "₹12,000 - ₹15,000 / month",
    location: { en: "Local Panchayat Office (On-site)", hi: "स्थानीय पंचायत कार्यालय (ऑन-साइट)" },
    duration: { en: "Full-Time", hi: "पूर्णकालिक" },
    desc: { en: "Help rural citizens fill out online government forms, access digital services, and digitize documents.", hi: "ग्रामीण नागरिकों को ऑनलाइन सरकारी फॉर्म भरने, डिजिटल सेवाओं का उपयोग करने और दस्तावेजों को डिजिटल बनाने में मदद करें।" },
    skills: ["Basic Computer Skills", "Aadhaar System Know-how", "Local Language Proficiency"]
  },
  {
    id: "o2",
    type: "jobs",
    title: { en: "Remote Customer Support Exec", hi: "रिमोट ग्राहक सहायता कार्यकारी" },
    provider: "RuralTech BPO Solutions",
    salary: "₹15,000 - ₹18,000 / month",
    location: { en: "Work From Home (Remote)", hi: "घर से काम (रिमोट)" },
    duration: { en: "Part-Time / Full-Time", hi: "अंशकालिक / पूर्णकालिक" },
    desc: { en: "Respond to customer queries in local languages via telephone calls or chat logs.", hi: "टेलीफोन कॉल या चैट लॉग के माध्यम से स्थानीय भाषाओं में ग्राहकों के प्रश्नों का उत्तर दें।" },
    skills: ["Good Communication Skills", "Smartphone Handling", "Typing basics"]
  },
  {
    id: "o3",
    type: "scholarships",
    title: { en: "National Post-Matric Scholarship", hi: "राष्ट्रीय पोस्ट-मैट्रिक छात्रवृत्ति" },
    provider: "Ministry of Minority Affairs",
    salary: "₹12,000 / year",
    location: { en: "Recognized Schools/Colleges", hi: "मान्यता प्राप्त स्कूल/कॉलेज" },
    duration: { en: "Academic Year 2026", hi: "शैक्षणिक वर्ष 2026" },
    desc: { en: "Financial assistance for meritorious students from low-income groups studying in class 11, 12, or undergraduate.", hi: "कक्षा 11, 12 या स्नातक स्तर पर पढ़ने वाले कम आय वाले समूहों के मेधावी छात्रों के लिए वित्तीय सहायता।" },
    skills: ["Previous Marksheet (50%+)", "Family Income < 2L/year"]
  },
  {
    id: "o4",
    type: "scholarships",
    title: { en: "Girls IT Education Grant", hi: "बालिका आईटी शिक्षा अनुदान" },
    provider: "Digital India Foundation",
    salary: "Full Tuition Fee Waiver",
    location: { en: "Empaneled IT Institutes", hi: "पैनलबद्ध आईटी संस्थान" },
    duration: { en: "6-Month Course", hi: "6-महीने का कोर्स" },
    desc: { en: "Full scholarship program sponsoring computer science and programming certifications for girl students.", hi: "छात्राओं के लिए कंप्यूटर विज्ञान और प्रोग्रामिंग प्रमाणपत्रों को प्रायोजित करने वाला पूर्ण छात्रवृत्ति कार्यक्रम।" },
    skills: ["Female Candidates", "Age 15 - 22", "Basic reading capability"]
  },
  {
    id: "o5",
    type: "training",
    title: { en: "PMKVY IT Support Course", hi: "पीएमकेवीवाई आईटी सपोर्ट कोर्स" },
    provider: "National Skill Development (NSDC)",
    salary: "Free Training + Certification",
    location: { en: "District NSDC Training Center", hi: "जिला एनएसडीसी प्रशिक्षण केंद्र" },
    duration: { en: "3 Months (Free)", hi: "3 महीने (मुफ्त)" },
    desc: { en: "Government sponsored training teaching software installations, hardware troubleshooting, and internet setup.", hi: "सॉफ्टवेयर इंस्टॉलेशन, हार्डवेयर समस्या निवारण और इंटरनेट सेटअप सिखाने वाला सरकारी प्रायोजित प्रशिक्षण।" },
    skills: ["Passed Class 10", "Aadhaar Card holder"]
  },
  {
    id: "o6",
    type: "training",
    title: { en: "Farming Digital Tools Workshop", hi: "कृषि डिजिटल उपकरण कार्यशाला" },
    provider: "Krishi Vigyan Kendra",
    salary: "Free Training + Tool Kit",
    location: { en: "Local Panchayat Hall", hi: "स्थानीय पंचायत भवन" },
    duration: { en: "3 Days (Short-term)", hi: "3 दिन (अल्पकालिक)" },
    desc: { en: "Learn to use farming apps, weather forecasting sites, and online crop marketplaces to boost yields.", hi: "पैदावार बढ़ाने के लिए कृषि ऐप, मौसम पूर्वानुमान साइटों और ऑनलाइन फसल बाजारों का उपयोग करना सीखें।" },
    skills: ["Active Farmers", "Owns Smartphone"]
  }
];

export default function Opportunities() {
  const { language, t, getLocalizedText } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedList, setAppliedList] = useState([]);

  const handleApply = (oppId) => {
    if (!appliedList.includes(oppId)) {
      setAppliedList([...appliedList, oppId]);
      confetti({ particleCount: 60, spread: 45 });
    }
  };

  const filteredOpp = opportunitiesData.filter(opp => {
    const matchesSearch = opp.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          opp.title.hi.includes(searchQuery) ||
                          opp.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || opp.type === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="content-wrapper animate-fade-in">
      
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
          {t('nav.opportunities')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
          Discover local jobs, scholarships, and free skill training programs matching your digital capability.
        </p>
      </div>

      {/* Search Input */}
      <div style={{ position: 'relative', marginBottom: '20px' }}>
        <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
          <Search size={20} />
        </span>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={language === 'hi' ? 'अवसर या प्रदाता खोजें...' : 'Search jobs, scholarships, or training...'}
          className="form-input"
          style={{ paddingLeft: '48px', height: '48px', borderRadius: '12px' }}
        />
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '24px' }}>
        {[
          { id: 'all', label: { en: 'All Offers', hi: 'सभी अवसर' }, icon: Users },
          { id: 'jobs', label: { en: 'Local Jobs', hi: 'स्थानीय नौकरियां' }, icon: Briefcase },
          { id: 'scholarships', label: { en: 'Scholarships', hi: 'छात्रवृत्ति' }, icon: GraduationCap },
          { id: 'training', label: { en: 'Free Training', hi: 'निःशुल्क प्रशिक्षण' }, icon: GraduationCap }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 18px',
                borderRadius: '20px',
                border: '1.5px solid var(--neutral-200)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: isActive ? 'var(--neutral-900)' : 'white',
                color: isActive ? 'white' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                whiteSpace: 'nowrap'
              }}
            >
              <Icon size={16} />
              <span>{getLocalizedText(tab.label)}</span>
            </button>
          );
        })}
      </div>

      {/* Opportunity Grid */}
      <div className="grid-cols-2">
        {filteredOpp.map(opp => {
          const hasApplied = appliedList.includes(opp.id);
          return (
            <div 
              key={opp.id}
              className="premium-card animate-fade-in"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderTop: opp.type === 'jobs' 
                  ? '6px solid var(--secondary)' 
                  : opp.type === 'scholarships' 
                    ? '6px solid var(--accent)' 
                    : '6px solid var(--primary)'
              }}
            >
              <div>
                <span className="badge badge-primary" style={{
                  textTransform: 'uppercase', 
                  fontSize: '9px',
                  marginBottom: '10px',
                  backgroundColor: opp.type === 'jobs' ? 'var(--secondary-light)' : opp.type === 'scholarships' ? 'var(--accent-light)' : 'var(--primary-light)',
                  color: opp.type === 'jobs' ? 'var(--secondary)' : opp.type === 'scholarships' ? 'var(--accent)' : 'var(--primary)'
                }}>
                  {opp.type}
                </span>

                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--neutral-900)' }}>
                  {getLocalizedText(opp.title)}
                </h3>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>
                  {opp.provider}
                </span>

                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.4 }}>
                  {getLocalizedText(opp.desc)}
                </p>

                {/* Details list */}
                <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                    <MapPin size={14} style={{ color: 'var(--primary)' }} />
                    <span>{getLocalizedText(opp.location)}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                    <Calendar size={14} style={{ color: 'var(--primary)' }} />
                    <span style={{ fontWeight: 600, color: 'var(--neutral-800)' }}>{opp.salary}</span>
                  </div>
                </div>

                {/* Criteria */}
                <div style={{ marginTop: '14px', borderTop: '1px solid var(--neutral-100)', paddingTop: '10px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', fontWeight: 600, textTransform: 'uppercase' }}>
                    Criteria:
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                    {opp.skills.map((skill, idx) => (
                      <span 
                        key={idx} 
                        style={{
                          fontSize: '11px',
                          padding: '3px 8px',
                          backgroundColor: 'var(--neutral-100)',
                          borderRadius: '6px',
                          color: 'var(--neutral-700)',
                          fontWeight: 500
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ marginTop: '20px' }}>
                <button
                  onClick={() => handleApply(opp.id)}
                  disabled={hasApplied}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    backgroundColor: hasApplied ? 'var(--success)' : 'var(--primary)',
                    boxShadow: hasApplied ? 'none' : '0 4px 10px rgba(0, 167, 111, 0.2)',
                    cursor: hasApplied ? 'default' : 'pointer'
                  }}
                >
                  {hasApplied ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Applied (आवेदन किया)</span>
                    </>
                  ) : (
                    <span>Apply Now (आवेदन करें)</span>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
