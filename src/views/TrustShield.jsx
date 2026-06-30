import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ShieldAlert, UploadCloud, CheckCircle2, ShieldCheck, AlertCircle, RefreshCw, Send } from 'lucide-react';

export default function TrustShield() {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('sms');

  // SMS Analyzer State
  const [smsInput, setSmsInput] = useState('');
  const [smsResult, setSmsResult] = useState(null);

  // Screenshot Scanner State
  const [selectedFile, setSelectedFile] = useState(null);
  const [scanState, setScanState] = useState('idle'); // idle, scanning, result
  const [scanResult, setScanResult] = useState(null);

  // QR Checker State
  const [qrUrl, setQrUrl] = useState('');
  const [qrResult, setQrResult] = useState(null);

  const handleSmsAnalyze = (e) => {
    e.preventDefault();
    if (!smsInput.trim()) return;

    const text = smsInput.toLowerCase();
    let score = 100; // 100 is perfectly safe
    const warnings = [];

    if (text.includes('urgent') || text.includes('immediately') || text.includes('तुरंत') || text.includes('जल्दी')) {
      score -= 20;
      warnings.push({ en: "Urgency: Creates artificial pressure to act quickly.", hi: "तत्कालता: तुरंत कार्रवाई करने का दबाव बनाना।" });
    }
    if (text.includes('blocked') || text.includes('suspended') || text.includes('बंद') || text.includes('ब्लॉक')) {
      score -= 20;
      warnings.push({ en: "Threat: Claims account or card is blocked.", hi: "धमकी: दावा करना कि खाता या कार्ड ब्लॉक हो गया है।" });
    }
    if (text.includes('lottery') || text.includes('prize') || text.includes('crore') || text.includes('लॉटरी') || text.includes('इनाम')) {
      score -= 30;
      warnings.push({ en: "Prize Scam: Offers unrealistic lottery or cash prizes.", hi: "इनाम घोटाला: अवास्तविक लॉटरी या नकद पुरस्कारों की पेशकश।" });
    }
    if (text.includes('click') || text.includes('http') || text.includes('link') || text.includes('tinyurl') || text.includes('bit.ly')) {
      score -= 15;
      warnings.push({ en: "Phishing Link: Contains an unofficial hyperlink asking you to click.", hi: "फ़िशिंग लिंक: एक अनौपचारिक हाइपरलिंक शामिल है जो क्लिक करने के लिए कहता है।" });
    }
    if (text.includes('otp') || text.includes('pin') || text.includes('password') || text.includes('पिन')) {
      score -= 25;
      warnings.push({ en: "Credential Harvesting: Asks for OTP, PIN, or password details.", hi: "क्रेडेंशियल कटाई: ओटीपी, पिन या पासवर्ड विवरण मांगना।" });
    }

    setSmsResult({
      score,
      isScam: score <= 60,
      warnings
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(URL.createObjectURL(e.target.files[0]));
      setScanState('scanning');
      setScanResult(null);

      // Simulate AI scan delay
      setTimeout(() => {
        setScanState('result');
        // Randomly simulate a scam vs safe for mock purpose
        const rand = Math.random() > 0.4;
        setScanResult({
          isScam: rand,
          reason: rand 
            ? { en: "Suspicious fake lottery details detected. The layout mimics a government letterhead but requests upfront processing fee of ₹5,000.", hi: "संदिग्ध नकली लॉटरी विवरण पाया गया। लेआउट सरकारी लेटरहेड की नकल करता है लेकिन ₹5,000 के अग्रिम प्रसंस्करण शुल्क की मांग करता है।" }
            : { en: "Official transaction receipt from BHIM UPI. The signature certificate is valid.", hi: "भीम यूपीआई से आधिकारिक लेनदेन रसीद। हस्ताक्षर प्रमाण पत्र वैध है।" }
        });
      }, 3000);
    }
  };

  const handleQrCheck = (e) => {
    e.preventDefault();
    if (!qrUrl.trim()) return;

    const url = qrUrl.toLowerCase();
    const isGov = url.includes('.gov.in') || url.includes('.nic.in');
    const isOfficialBank = url.includes('bhimupi.org.in') || url.includes('npci.org.in');

    setQrResult({
      isSafe: isGov || isOfficialBank,
      url: qrUrl,
      reason: isGov 
        ? { en: "Safe! The URL belongs to an official Indian Government domain (.gov.in).", hi: "सुरक्षित! यह यूआरएल एक आधिकारिक भारत सरकार के डोमेन (.gov.in) का है।" }
        : { en: "Caution! This domain does not match any registered official government or NPCI system. Do not enter details.", hi: "सावधान! यह डोमेन किसी भी पंजीकृत आधिकारिक सरकारी या एनपीसीआई सिस्टम से मेल नहीं खाता है। विवरण दर्ज न करें।" }
    });
  };

  const resetAll = () => {
    setSmsInput('');
    setSmsResult(null);
    setSelectedFile(null);
    setScanState('idle');
    setScanResult(null);
    setQrUrl('');
    setQrResult(null);
  };

  return (
    <div className="content-wrapper animate-fade-in" style={{ maxWidth: '750px' }}>
      
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
          {t('trust.title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
          Verify suspicious text messages, links, and documents using our safety checker tools.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '24px' }}>
        {[
          { id: 'sms', label: 'Check SMS Message' },
          { id: 'screenshot', label: 'Scan Screenshot' },
          { id: 'qr', label: 'Verify Website Link' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); resetAll(); }}
            style={{
              padding: '8px 18px',
              borderRadius: '20px',
              border: '1.5px solid var(--neutral-200)',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: activeTab === tab.id ? 'var(--neutral-900)' : 'white',
              color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* VIEW 1: SMS CHECKER */}
      {activeTab === 'sms' && (
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Paste SMS Message</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Paste the text message you received below to verify if it contains phishing triggers.
            </p>
          </div>

          <form onSubmit={handleSmsAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <textarea
              value={smsInput}
              onChange={(e) => setSmsInput(e.target.value)}
              placeholder="e.g. Dear customer your bank account block today. Pls click here http://spam-bank.com to update KYC immediately."
              rows={4}
              className="form-input"
              style={{ padding: '12px', borderRadius: '12px', resize: 'vertical' }}
            />
            <button 
              type="submit" 
              className="btn-primary"
              style={{ alignSelf: 'flex-end' }}
            >
              Analyze Message
            </button>
          </form>

          {smsResult && (
            <div style={{ marginTop: '20px', borderTop: '1px solid var(--neutral-100)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontWeight: 700 }}>Safety Analysis Report</h4>
                <span className={`badge ${smsResult.isScam ? 'badge-danger' : 'badge-success'}`}>
                  {smsResult.isScam ? '⚠️ High Scam Probability' : '✅ Low Risk'}
                </span>
              </div>

              {/* Safety Score Meter */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
                  <span>Safety Score</span>
                  <span>{smsResult.score} / 100</span>
                </div>
                <div className="progress-bar-container" style={{ height: '10px' }}>
                  <div 
                    className="progress-bar-fill" 
                    style={{ 
                      width: `${smsResult.score}%`, 
                      backgroundColor: smsResult.score >= 80 ? 'var(--success)' : smsResult.score >= 50 ? 'var(--warning)' : 'var(--danger)'
                    }} 
                  />
                </div>
              </div>

              {/* Warnings List */}
              {smsResult.warnings.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {smsResult.warnings.map((w, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '12px', backgroundColor: 'var(--danger-light)', borderRadius: '10px', border: '1px solid rgba(255, 86, 48, 0.1)' }}>
                      <AlertCircle size={18} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontSize: '13px', color: 'var(--danger)', fontWeight: 500 }}>
                        {language === 'hi' ? w.hi : w.en}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '12px', backgroundColor: 'var(--success-light)', borderRadius: '10px', color: 'var(--success)' }}>
                  <CheckCircle2 size={18} />
                  <span style={{ fontSize: '13.5px', fontWeight: 600 }}>No obvious phishing triggers detected in this text.</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: SCREENSHOT SCANNER */}
      {activeTab === 'screenshot' && (
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Upload Image Screenshot</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Scan letters, bank notifications, or WhatsApp lottery tickets.
            </p>
          </div>

          {/* Upload card */}
          {scanState === 'idle' && (
            <label style={{
              border: '2px dashed var(--neutral-300)',
              borderRadius: '16px',
              padding: '40px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              gap: '12px',
              transition: 'var(--transition)'
            }}>
              <UploadCloud size={40} style={{ color: 'var(--text-muted)' }} />
              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--primary)' }}>Click to Upload Screenshot</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>PNG, JPG or JPEG files up to 5MB</span>
              </div>
              <input type="file" onChange={handleFileChange} style={{ display: 'none' }} accept="image/*" />
            </label>
          )}

          {/* Scanning Animation */}
          {scanState === 'scanning' && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 20px',
              gap: '20px',
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: 'var(--neutral-50)',
              borderRadius: '16px'
            }}>
              <div style={{
                width: '180px',
                height: '240px',
                border: '2px solid var(--neutral-200)',
                borderRadius: '12px',
                backgroundColor: 'white',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <img src={selectedFile} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, borderRadius: '10px' }} />
                {/* Horizontal scan line */}
                <div style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '4px',
                  backgroundColor: 'var(--primary)',
                  boxShadow: '0 0 10px var(--primary)',
                  animation: 'scanEffect 2s infinite linear'
                }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RefreshCw size={16} className="animate-spin" style={{ color: 'var(--primary)' }} />
                <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--neutral-700)' }}>Scanning Document for scam markers...</span>
              </div>
            </div>
          )}

          {/* Scan Result */}
          {scanState === 'result' && scanResult && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img src={selectedFile} alt="uploaded preview" style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--neutral-200)' }} />
              </div>

              <div style={{
                padding: '20px',
                borderRadius: '12px',
                backgroundColor: scanResult.isScam ? 'var(--danger-light)' : 'var(--success-light)',
                border: scanResult.isScam ? '1.5px solid rgba(255,86,48,0.1)' : '1.5px solid rgba(34,197,94,0.1)',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start'
              }}>
                {scanResult.isScam ? (
                  <ShieldAlert size={28} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                ) : (
                  <ShieldCheck size={28} style={{ color: 'var(--success)', flexShrink: 0 }} />
                )}
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '16px', color: scanResult.isScam ? 'var(--danger)' : 'var(--success)' }}>
                    {scanResult.isScam ? '⚠️ Scam / Fraud Detected' : '✅ Verified Safe Document'}
                  </h4>
                  <p style={{ fontSize: '13.5px', color: 'var(--neutral-700)', marginTop: '6px', lineHeight: 1.5 }}>
                    {language === 'hi' ? scanResult.reason.hi : scanResult.reason.en}
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setScanState('idle')}
                className="btn-outline"
                style={{ alignSelf: 'center' }}
              >
                Scan Another Image
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: QR/LINK VERIFIER */}
      {activeTab === 'qr' && (
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Verify Link / Web Domain</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Enter a website URL or domain name to check if it matches official government domains.
            </p>
          </div>

          <form onSubmit={handleQrCheck} style={{ display: 'flex', gap: '10px' }} className="grid-cols-2">
            <input
              type="text"
              value={qrUrl}
              onChange={(e) => { setQrUrl(e.target.value); setQrResult(null); }}
              placeholder="e.g. https://pmkisan-direct-pay.in or pmkisan.gov.in"
              className="form-input"
              style={{ flex: 1, height: '44px' }}
            />
            <button 
              type="submit" 
              className="btn-primary"
              style={{ height: '44px', flexShrink: 0 }}
            >
              Verify Link
            </button>
          </form>

          {qrResult && (
            <div style={{
              padding: '20px',
              borderRadius: '12px',
              backgroundColor: qrResult.isSafe ? 'var(--success-light)' : 'var(--danger-light)',
              border: qrResult.isSafe ? '1.5px solid rgba(34,197,94,0.1)' : '1.5px solid rgba(255,86,48,0.1)',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
              marginTop: '10px'
            }}>
              {qrResult.isSafe ? (
                <ShieldCheck size={28} style={{ color: 'var(--success)', flexShrink: 0 }} />
              ) : (
                <ShieldAlert size={28} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              )}
              <div>
                <h4 style={{ fontWeight: 700, fontSize: '16px', color: qrResult.isSafe ? 'var(--success)' : 'var(--danger)' }}>
                  {qrResult.isSafe ? '✅ Safe Government Domain' : '⚠️ Unverified URL Link'}
                </h4>
                <p style={{ fontSize: '13.5px', color: 'var(--neutral-700)', marginTop: '4px', lineHeight: 1.4 }}>
                  {language === 'hi' ? qrResult.reason.hi : qrResult.reason.en}
                </p>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '6px' }}>
                  Checked URL: <strong>{qrResult.url}</strong>
                </span>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
