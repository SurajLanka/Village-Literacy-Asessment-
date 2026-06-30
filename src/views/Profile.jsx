import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Award, User, Settings, CheckCircle2, ChevronRight, Bookmark, CircleUser } from 'lucide-react';
import CertificateModal from '../components/CertificateModal';

export default function Profile({ driScore }) {
  const { language, t } = useLanguage();
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('jansetu_username') || '';
  });
  const [isEditing, setIsEditing] = useState(false);
  const [completedPaths, setCompletedPaths] = useState([]);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    // Check completed pathways
    const paths = JSON.parse(localStorage.getItem('jansetu_completed_pathways')) || [];
    setCompletedPaths(paths);
  }, []);

  const handleSaveName = (e) => {
    e.preventDefault();
    localStorage.setItem('jansetu_username', userName);
    setIsEditing(false);
  };

  const getDriLevel = (scoreVal) => {
    if (!scoreVal) return { en: 'Not Assessed', hi: 'मूल्यांकन नहीं हुआ' };
    if (scoreVal < 20) return { en: "Explorer", hi: "एक्सप्लोरर" };
    if (scoreVal < 40) return { en: "Emerging", hi: "उभरता" };
    if (scoreVal < 60) return { en: "Independent", hi: "स्वतंत्र" };
    if (scoreVal < 80) return { en: "Empowered", hi: "सशक्त" };
    return { en: "Digital Leader", hi: "डिजिटल लीडर" };
  };

  // Pathways mapping for certificate titles
  const pathTitles = {
    "1": { en: "Digital Banking Basics", hi: "डिजिटल बैंकिंग की बुनियादी बातें" },
    "2": { en: "Government Scheme Access", hi: "सरकारी योजना पहुंच" },
    "3": { en: "Fraud Protection Master", hi: "धोखाधड़ी से सुरक्षा" }
  };

  return (
    <div className="content-wrapper animate-fade-in" style={{ maxWidth: '750px' }}>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }} className="profile-layout">
        
        {/* Left Column: User details card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <CircleUser size={48} />
            </div>

            <div>
              {isEditing ? (
                <form onSubmit={handleSaveName} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Enter Your Name"
                    className="form-input"
                    style={{ padding: '6px 12px', fontSize: '13px', textAlign: 'center' }}
                  />
                  <button type="submit" className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px', justifyContent: 'center' }}>
                    Save Name
                  </button>
                </form>
              ) : (
                <>
                  <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{userName || "Digital Citizen"}</h3>
                  <button 
                    onClick={() => setIsEditing(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--primary)',
                      fontSize: '11px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      marginTop: '4px'
                    }}
                  >
                    ✏️ Edit Profile Name
                  </button>
                </>
              )}
            </div>

            <hr style={{ width: '100%', border: 0, borderTop: '1px solid var(--neutral-100)' }} />

            {/* Score box */}
            <div style={{ width: '100%' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                Digital Readiness Index
              </span>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: '4px', marginTop: '6px' }}>
                <span style={{ fontSize: '32px', fontWeight: 800, color: 'var(--primary)' }}>
                  {driScore || '—'}
                </span>
                {driScore && <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>/100</span>}
              </div>
              <span className="badge badge-secondary" style={{ marginTop: '6px' }}>
                Level: {driScore ? getDriLevel(driScore)[language] : 'Explorer'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Achievements & Certificates */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Certificates Card */}
          <div className="premium-card">
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={20} style={{ color: 'var(--warning)' }} />
              <span>{t('profile.certificates')}</span>
            </h3>

            {completedPaths.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {completedPaths.map(pathId => {
                  const title = pathTitles[pathId] || { en: "Digital Literacy Course", hi: "डिजिटल साक्षरता कोर्स" };
                  return (
                    <div 
                      key={pathId}
                      style={{
                        padding: '16px',
                        border: '1.5px solid var(--neutral-100)',
                        borderRadius: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: 'var(--neutral-50)'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ fontSize: '24px' }}>🏆</div>
                        <div>
                          <h4 style={{ fontSize: '14px', fontWeight: 700 }}>{title[language]}</h4>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Verified Certificate Unlocked</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => setSelectedCert(title[language])}
                        className="btn-primary"
                        style={{ padding: '6px 14px', fontSize: '12px' }}
                      >
                        View
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '30px 16px',
                border: '1.5px dashed var(--neutral-200)',
                borderRadius: '12px',
                color: 'var(--text-secondary)'
              }}>
                <Award size={36} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
                <h4 style={{ fontSize: '14px', fontWeight: 600 }}>No Certificates Yet</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px', maxWidth: '300px', marginLeft: 'auto', marginRight: 'auto' }}>
                  Complete all lessons and simulators in any Learning Pathway to unlock your print-ready certificate.
                </p>
              </div>
            )}
          </div>

          {/* Activity Timeline / Achievements */}
          <div className="premium-card">
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>Your Activity History</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>Profile Created Successfully</span>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>Active Account Setup</span>
                </div>
              </div>
              {driScore && (
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>Completed Digital Readiness Assessment</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>Score registered: {driScore}/100</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .profile-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Certificate Modal Trigger */}
      {selectedCert && (
        <CertificateModal
          isOpen={true}
          onClose={() => setSelectedCert(null)}
          userName={userName || "Digital Citizen"}
          courseName={selectedCert}
          certificateId={`JS-${Math.floor(100000 + Math.random() * 900000)}`}
        />
      )}

    </div>
  );
}
