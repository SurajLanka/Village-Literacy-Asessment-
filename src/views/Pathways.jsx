import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CreditCard, Landmark, Shield, BookOpen, Clock, Layers, CheckCircle2, ChevronRight, Volume2, Award, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import CertificateModal from '../components/CertificateModal';

const pathwaysData = [
  {
    id: "1",
    slug: "digital-banking-basics",
    name: { en: "Digital Banking Basics", hi: "डिजिटल बैंकिंग की बुनियादी बातें" },
    description: { en: "Learn to use UPI, mobile banking, and ATM cash withdrawals safely.", hi: "UPI, मोबाइल बैंकिंग और ATM नकद निकासी का सुरक्षित उपयोग सीखें।" },
    category: "banking",
    icon: CreditCard,
    color: "var(--secondary)",
    estimatedDays: 7,
    steps: [
      {
        id: "s1_1",
        stepOrder: 1,
        title: { en: "Understanding UPI", hi: "UPI को समझना" },
        description: { en: "What is UPI and how does it work?", hi: "UPI क्या है और यह कैसे काम करता है?" },
        contentType: "lesson",
        estimatedMinutes: 10,
        content: {
          en: "Unified Payments Interface (UPI) is a real-time instant payment system developed by NPCI. It allows you to transfer money instantly between bank accounts using a mobile app. Key Points:\n1. UPI ID is like an email address for your bank account (e.g., name@okaxis).\n2. UPI PIN is a secret 4-digit or 6-digit number that you enter to authorise payments. NEVER share it.\n3. Receiving money does NOT require entering your PIN. If someone asks you to enter your PIN to receive funds, it is a scam!",
          hi: "यूनिफाइड पेमेंट्स इंटरफेस (UPI) एनपीसीआई द्वारा विकसित एक रियल-टाइम त्वरित भुगतान प्रणाली है। यह आपको मोबाइल ऐप का उपयोग करके बैंक खातों के बीच तुरंत पैसे ट्रांसफर करने की अनुमति देता है। मुख्य बिंदु:\n1. UPI आईडी आपके बैंक खाते के लिए ईमेल पते की तरह है (जैसे, name@okaxis)।\n2. UPI पिन एक गुप्त 4-अंकीय या 6-अंकीय संख्या है जिसे आप भुगतान अधिकृत करने के लिए दर्ज करते हैं। इसे कभी किसी से साझा न करें।\n3. पैसे प्राप्त करने के लिए आपका पिन दर्ज करने की आवश्यकता नहीं होती है। यदि कोई आपसे पैसे प्राप्त करने के लिए अपना पिन दर्ज करने के लिए कहता है, तो यह एक घोटाला है!"
        }
      },
      {
        id: "s1_2",
        stepOrder: 2,
        title: { en: "Practice UPI Payment", hi: "UPI भुगतान का अभ्यास करें" },
        description: { en: "Complete a mock UPI payment simulation to transfer ₹150.", hi: "₹150 ट्रांसफर करने के लिए एक मॉक UPI भुगतान सिमुलेशन पूरा करें।" },
        contentType: "simulation",
        simulationSlug: "upi-basics",
        estimatedMinutes: 10
      },
      {
        id: "s1_3",
        stepOrder: 3,
        title: { en: "ATM Safety Measures", hi: "ATM सुरक्षा उपाय" },
        description: { en: "How to withdraw cash safely from ATM machines.", hi: "एटीएम मशीनों से सुरक्षित रूप से नकदी निकालने का तरीका।" },
        contentType: "lesson",
        estimatedMinutes: 10,
        content: {
          en: "When withdrawing cash from an ATM:\n1. Ensure no one is looking over your shoulder when you enter your ATM PIN. Cover the keypad with your hand.\n2. Do not accept help from strangers at the ATM. If you need help, consult bank security guards.\n3. Make sure to collect your cash, card, and transaction slip before leaving the kiosk.\n4. Check if the card slot has any external attachments before inserting your card.",
          hi: "एटीएम से नकदी निकालते समय:\n1. सुनिश्चित करें कि एटीएम पिन दर्ज करते समय कोई आपके कंधे के ऊपर से नहीं देख रहा है। कीपैड को अपने हाथ से ढकें।\n2. एटीएम पर अजनबियों से मदद स्वीकार न करें। यदि आपको सहायता की आवश्यकता है, तो बैंक सुरक्षा गार्ड से परामर्श लें।\n3. कियोस्क छोड़ने से पहले अपनी नकदी, कार्ड और लेनदेन पर्ची एकत्र करना सुनिश्चित करें।\n4. अपना कार्ड डालने से पहले जांचें कि कार्ड स्लॉट में कोई बाहरी उपकरण तो नहीं लगा है।"
        }
      },
      {
        id: "s1_4",
        stepOrder: 4,
        title: { en: "Practice ATM Withdrawal", hi: "एटीएम निकासी का अभ्यास करें" },
        description: { en: "Withdraw cash in our visual ATM simulation kiosk.", hi: "हमारे विज़ुअल एटीएम सिमुलेशन कियोस्क में नकद निकासी का अभ्यास करें।" },
        contentType: "simulation",
        simulationSlug: "atm-basics",
        estimatedMinutes: 10
      }
    ]
  },
  {
    id: "2",
    slug: "government-scheme-access",
    name: { en: "Government Scheme Access", hi: "सरकारी योजना पहुंच" },
    description: { en: "Learn to discover and apply for schemes using DigiLocker.", hi: "डिजिलॉकर का उपयोग करके योजनाओं को खोजने और आवेदन करने का तरीका सीखें।" },
    category: "government",
    icon: Landmark,
    color: "var(--primary)",
    estimatedDays: 10,
    steps: [
      {
        id: "s2_1",
        stepOrder: 1,
        title: { en: "What is DigiLocker?", hi: "डिजिलॉकर क्या है?" },
        description: { en: "Learn about India's secure digital document locker.", hi: "भारत के सुरक्षित डिजिटल दस्तावेज़ लॉकर के बारे में जानें।" },
        contentType: "lesson",
        estimatedMinutes: 15,
        content: {
          en: "DigiLocker is a secure cloud-based platform provided by the Government of India for the issuance and verification of documents. Key Benefits:\n1. Paperless: You can access your Aadhaar, driving license, and marksheet on your phone anytime.\n2. Legally Valid: Issued documents are identical to original physical documents under the IT Act.\n3. Safe: It links directly with your Aadhaar number and OTP to ensure only you can access it.",
          hi: "डिजिलॉकर दस्तावेजों को जारी करने और सत्यापन के लिए भारत सरकार द्वारा प्रदान किया गया एक सुरक्षित क्लाउड-आधारित मंच है। मुख्य लाभ:\n1. पेपरलेस: आप किसी भी समय अपने फोन पर अपने आधार, ड्राइविंग लाइसेंस और मार्कशीट का उपयोग कर सकते हैं।\n2. कानूनी रूप से मान्य: आईटी अधिनियम के तहत जारी किए गए दस्तावेज मूल भौतिक दस्तावेजों के समान ही कानूनी रूप से मान्य हैं।\n3. सुरक्षित: यह सुनिश्चित करने के लिए कि केवल आप ही इस तक पहुंच सकें, यह सीधे आपके आधार नंबर और ओटीपी से लिंक होता है।"
        }
      },
      {
        id: "s2_2",
        stepOrder: 2,
        title: { en: "Practice DigiLocker upload", hi: "डिजिलॉकर अपलोड का अभ्यास करें" },
        description: { en: "Securely upload and share your mock Aadhaar in DigiLocker.", hi: "डिजिलॉकर में अपने मॉक आधार को सुरक्षित रूप से अपलोड और साझा करें।" },
        contentType: "simulation",
        simulationSlug: "document-digiLocker",
        estimatedMinutes: 15
      },
      {
        id: "s2_3",
        stepOrder: 3,
        title: { en: "Applying for PM Kisan", hi: "पीएम किसान के लिए आवेदन" },
        description: { en: "How to register and apply for PM Kisan scheme online.", hi: "पीएम किसान योजना के लिए ऑनलाइन पंजीकरण और आवेदन करने का तरीका।" },
        contentType: "lesson",
        estimatedMinutes: 15,
        content: {
          en: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a central government scheme providing income support of ₹6000 per year in three installments to small and marginal farmers. Applying checklist:\n1. Land holding records must be in the farmer's name.\n2. Keep your Aadhaar card linked with active mobile number.\n3. Have active bank details to set up Direct Benefit Transfer (DBT).\n4. Go to pmkisan.gov.in and select 'New Farmer Registration'.",
          hi: "प्रधानमंत्री किसान सम्मान निधि (PM-KISAN) एक केंद्र सरकार की योजना है जो छोटे और सीमांत किसानों को तीन किस्तों में प्रति वर्ष ₹6000 की आय सहायता प्रदान करती है। आवेदन चेकलिस्ट:\n1. भूमि धारण का रिकॉर्ड किसान के नाम पर होना चाहिए।\n2. सक्रिय मोबाइल नंबर के साथ अपना आधार कार्ड लिंक रखें।\n3. डायरेक्ट बेनिफिट ट्रांसफर (DBT) स्थापित करने के लिए सक्रिय बैंक विवरण रखें।\n4. pmkisan.gov.in पर जाएं और 'न्यू फार्मर रजिस्ट्रेशन' चुनें।"
        }
      },
      {
        id: "s2_4",
        stepOrder: 4,
        title: { en: "Practice PM Kisan Application", hi: "पीएम किसान आवेदन का अभ्यास करें" },
        description: { en: "Complete a simulated application for PM Kisan online.", hi: "पीएम किसान के लिए ऑनलाइन सिमुलेटेड आवेदन पूरा करें।" },
        contentType: "simulation",
        simulationSlug: "govt-scheme-apply",
        estimatedMinutes: 15
      }
    ]
  },
  {
    id: "3",
    slug: "fraud-protection",
    name: { en: "Fraud Protection Master", hi: "धोखाधड़ी से सुरक्षा" },
    description: { en: "Identify phishing links, fake customer calls, and scam apps.", hi: "फ़िशिंग लिंक, नकली ग्राहक कॉल और स्कैम ऐप्स की पहचान करना सीखें।" },
    category: "safety",
    icon: Shield,
    color: "var(--danger)",
    estimatedDays: 5,
    steps: [
      {
        id: "s3_1",
        stepOrder: 1,
        title: { en: "How to Identify Scam Calls", hi: "स्कैम कॉल की पहचान कैसे करें" },
        description: { en: "Recognize fake bank executives asking for OTPs.", hi: "ओटीपी मांगने वाले नकली बैंक अधिकारियों को पहचानें।" },
        contentType: "lesson",
        estimatedMinutes: 10,
        content: {
          en: "Cyber criminals frequently pose as bank managers, customer service agents, or telecom operators. They will pressure you: \n1. Bank accounts being blocked immediately unless you verify details.\n2. Threatening SIM card deactivation.\n3. Asking for Aadhaar or PAN number to 'complete KYC'.\nRemember: Banks or official agents NEVER ask for your OTP or bank password over a phone call.",
          hi: "साइबर अपराधी अक्सर बैंक प्रबंधकों, ग्राहक सेवा एजेंटों या दूरसंचार ऑपरेटरों के रूप में कॉल करते हैं। वे आप पर दबाव डालेंगे:\n1. जब तक आप विवरण सत्यापित नहीं करते, बैंक खातों को तुरंत ब्लॉक कर दिया जाएगा।\n2. सिम कार्ड निष्क्रिय करने की धमकी देना।\n3. 'केवाईसी पूरा करने' के लिए आधार या पैन नंबर मांगना।\nयाद रखें: बैंक या आधिकारिक अधिकारी फोन कॉल पर कभी भी आपसे आपका ओटीपी या बैंक पासवर्ड नहीं मांगते हैं।"
        }
      },
      {
        id: "s3_2",
        stepOrder: 2,
        title: { en: "Practice Blocking Scam Call", hi: "स्कैम कॉल को ब्लॉक करने का अभ्यास" },
        description: { en: "Handle a mock fraudulent phone call asking for your OTP.", hi: "अपने ओटीपी की मांग करने वाले एक मॉक धोखाधड़ी वाले फोन कॉल को संभालें।" },
        contentType: "simulation",
        simulationSlug: "scam-call",
        estimatedMinutes: 10
      },
      {
        id: "s3_3",
        stepOrder: 3,
        title: { en: "Spotting Fake Apps", hi: "नकली ऐप्स की पहचान करना" },
        description: { en: "Distinguish lookalike fake banking apps in Play Store.", hi: "प्ले स्टोर में दिखने वाले नकली बैंकिंग ऐप्स की पहचान करें।" },
        contentType: "lesson",
        estimatedMinutes: 10,
        content: {
          en: "Fake apps mimic popular bank or utility applications to steal your details. Check before downloading:\n1. Look at the developer's name. It must match the official bank name exactly.\n2. Check download numbers. Legitimate banking apps have millions of downloads, not just thousands.\n3. Verify reviews and ratings. Fake apps often have many negative reviews warning about spam.\n4. Avoid downloading files directly from websites (APKs). Only use Google Play Store.",
          hi: "नकदी और व्यक्तिगत डेटा चोरी करने के लिए नकली ऐप्स लोकप्रिय बैंक या उपयोगिता अनुप्रयोगों की नकल करते हैं। डाउनलोड करने से पहले जांचें:\n1. डेवलपर का नाम देखें। यह आधिकारिक बैंक नाम से बिल्कुल मेल खाना चाहिए।\n2. डाउनलोड संख्या की जांच करें। वैध बैंकिंग ऐप्स के लाखों डाउनलोड होते हैं, केवल हजारों नहीं।\n3. समीक्षाएं और रेटिंग सत्यापित करें। नकली ऐप्स में अक्सर स्पैम की चेतावनी देने वाली कई नकारात्मक समीक्षाएं होती हैं।\n4. सीधे वेबसाइटों (APK) से फ़ाइलें डाउनलोड करने से बचें। केवल Google Play Store का उपयोग करें।"
        }
      },
      {
        id: "s3_4",
        stepOrder: 4,
        title: { en: "Practice Fake App Check", hi: "नकली ऐप चेक का अभ्यास करें" },
        description: { en: "Inspect details on a mock app store screen to identify the real application.", hi: "असली एप्लिकेशन की पहचान करने के लिए मॉक ऐप स्टोर स्क्रीन पर विवरणों का निरीक्षण करें।" },
        contentType: "simulation",
        simulationSlug: "fake-app",
        estimatedMinutes: 10
      }
    ]
  }
];

export default function Pathways({ setCurrentTab, setSelectedSimSlug }) {
  const { language, t, getLocalizedText } = useLanguage();
  const [activePathway, setActivePathway] = useState(null);
  const [activeStep, setActiveStep] = useState(null);
  const [completedSteps, setCompletedSteps] = useState(() => {
    return JSON.parse(localStorage.getItem('jansetu_completed_steps')) || [];
  });
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [isReadingAloud, setIsReadingAloud] = useState(false);

  useEffect(() => {
    localStorage.setItem('jansetu_completed_steps', JSON.stringify(completedSteps));
  }, [completedSteps]);

  // Handle lesson voice guidance
  const handleReadAloud = (textObj) => {
    if (!('speechSynthesis' in window)) return;
    
    if (isReadingAloud) {
      window.speechSynthesis.cancel();
      setIsReadingAloud(false);
      return;
    }

    const text = textObj[language] || textObj.en || textObj;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.onend = () => setIsReadingAloud(false);
    utterance.onerror = () => setIsReadingAloud(false);

    setIsReadingAloud(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleStepComplete = (stepId, pathway) => {
    if (!completedSteps.includes(stepId)) {
      const updated = [...completedSteps, stepId];
      setCompletedSteps(updated);

      // Check if pathway is fully completed
      const allSteps = pathway.steps.map(s => s.id);
      const isPathComplete = allSteps.every(id => updated.includes(id));
      if (isPathComplete) {
        // Trigger confetti
        confetti({ particleCount: 200, spread: 90 });
        setCertModalOpen(true);
        // Add to completed pathways
        const completedPaths = JSON.parse(localStorage.getItem('jansetu_completed_pathways')) || [];
        if (!completedPaths.includes(pathway.id)) {
          localStorage.setItem('jansetu_completed_pathways', JSON.stringify([...completedPaths, pathway.id]));
        }
      }
    }

    // Go to next step if any
    const curIdx = pathway.steps.findIndex(s => s.id === stepId);
    if (curIdx < pathway.steps.length - 1) {
      setActiveStep(pathway.steps[curIdx + 1]);
    } else {
      setActiveStep(null);
    }
    // Stop reading voice
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsReadingAloud(false);
    }
  };

  const getPathwayProgress = (pathway) => {
    const stepsIds = pathway.steps.map(s => s.id);
    const completedCount = stepsIds.filter(id => completedSteps.includes(id)).length;
    return Math.round((completedCount / pathway.steps.length) * 100);
  };

  const handleStartSimulation = (step) => {
    setSelectedSimSlug(step.simulationSlug);
    setCurrentTab('simulations');
    window.scrollTo(0, 0);
  };

  return (
    <div className="content-wrapper animate-fade-in">
      
      {!activePathway ? (
        /* List of Pathways */
        <div>
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
              {t('nav.pathways')}
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
              Select a learning pathway designed to build your digital independence step-by-step.
            </p>
          </div>

          <div className="grid-cols-2">
            {pathwaysData.map(path => {
              const Icon = path.icon;
              const progress = getPathwayProgress(path);
              const isFinished = progress === 100;
              return (
                <div 
                  key={path.id}
                  onClick={() => { setActivePathway(path); setActiveStep(path.steps[0]); }}
                  className="premium-card"
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderTop: `6px solid ${path.color}`,
                    minHeight: '220px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        backgroundColor: 'var(--neutral-50)',
                        color: path.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Icon size={22} />
                      </div>
                      {isFinished && (
                        <span className="badge badge-success">
                          🏆 Completed
                        </span>
                      )}
                    </div>

                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>
                      {getLocalizedText(path.name)}
                    </h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {getLocalizedText(path.description)}
                    </p>
                  </div>

                  <div style={{ marginTop: '20px' }}>
                    {progress > 0 && (
                      <div style={{ marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
                          <span>Progress</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="progress-bar-container" style={{ height: '6px' }}>
                          <div className="progress-bar-fill" style={{ width: `${progress}%`, backgroundColor: path.color }} />
                        </div>
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={14} />
                        {path.steps.length * 10} mins
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: path.color }}>
                        Start Course
                        <ChevronRight size={16} />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Detailed Pathway View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Header Card */}
          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button 
              onClick={() => { setActivePathway(null); setActiveStep(null); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); setIsReadingAloud(false); }}
              className="btn-outline" 
              style={{ width: 'fit-content', padding: '6px 12px', fontSize: '12px' }}
            >
              ← Back to Pathways
            </button>
            <div>
              <h1 style={{ fontSize: '26px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
                {getLocalizedText(activePathway.name)}
              </h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
                {getLocalizedText(activePathway.description)}
              </p>
            </div>
            
            {/* Progress bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                <span>Pathway Progress</span>
                <span>{getPathwayProgress(activePathway)}% Complete</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{ width: `${getPathwayProgress(activePathway)}%`, backgroundColor: activePathway.color }} />
              </div>
            </div>
          </div>

          {/* Core Layout: Left Side Steps Timeline, Right Side Active Content */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }} className="pathway-split">
            
            {/* Left Column: Steps Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activePathway.steps.map(step => {
                const isCompleted = completedSteps.includes(step.id);
                const isCurrent = activeStep?.id === step.id;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStep(step)}
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      backgroundColor: isCurrent ? 'white' : 'transparent',
                      border: isCurrent ? `2px solid ${activePathway.color}` : '1.5px dashed var(--neutral-200)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'var(--transition)'
                    }}
                  >
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: isCompleted ? 'var(--success-light)' : 'var(--neutral-100)',
                      color: isCompleted ? 'var(--success)' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '12px'
                    }}>
                      {isCompleted ? <CheckCircle2 size={16} /> : step.stepOrder}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: isCurrent ? 'var(--neutral-900)' : 'var(--neutral-700)' }}>
                        {getLocalizedText(step.title)}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {step.contentType === 'simulation' ? '💻 Simulation' : '📖 Lesson'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Active Step Details */}
            <div>
              {activeStep ? (
                <div className="premium-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '350px' }}>
                  <div>
                    <span className="badge badge-primary" style={{ marginBottom: '8px', textTransform: 'uppercase' }}>
                      {activeStep.contentType}
                    </span>
                    <h2 style={{ fontSize: '20px', fontWeight: 700 }}>
                      {getLocalizedText(activeStep.title)}
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                      {getLocalizedText(activeStep.description)}
                    </p>
                  </div>

                  <hr style={{ border: 0, borderTop: '1px solid var(--neutral-100)' }} />

                  {/* Content renderer */}
                  {activeStep.contentType === 'lesson' ? (
                    /* Lesson Body */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <p style={{
                        fontSize: '15px',
                        color: 'var(--text-primary)',
                        lineHeight: '1.6',
                        whiteSpace: 'pre-line',
                        backgroundColor: 'var(--neutral-50)',
                        padding: '20px',
                        borderRadius: '12px',
                        border: '1.5px solid var(--neutral-100)'
                      }}>
                        {getLocalizedText(activeStep.content)}
                      </p>

                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                        <button
                          onClick={() => handleReadAloud(activeStep.content)}
                          className="btn-outline"
                          style={{ borderColor: 'var(--primary)', color: 'var(--primary)', padding: '8px 16px', fontSize: '13px' }}
                        >
                          <Volume2 size={16} />
                          <span>{isReadingAloud ? 'Stop Voice Guidance' : '🔊 Listen (सुनें)'}</span>
                        </button>
                        
                        <button
                          onClick={() => handleStepComplete(activeStep.id, activePathway)}
                          className="btn-primary"
                          style={{ backgroundColor: activePathway.color, padding: '8px 20px', fontSize: '13px' }}
                        >
                          <span>Complete Step</span>
                          <CheckCircle2 size={16} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Simulation Trigger Card */
                    <div style={{
                      textAlign: 'center',
                      padding: '40px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '16px',
                      backgroundColor: 'var(--primary-light)',
                      borderRadius: '12px',
                      border: '1.5px dashed var(--primary)'
                    }}>
                      <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        backgroundColor: 'white',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Play size={26} style={{ marginLeft: '4px' }} />
                      </div>
                      <div>
                        <h4 style={{ fontWeight: 700, fontSize: '16px' }}>Interactive Practice Required</h4>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                          You need to complete this hands-on simulation to verify your skills.
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => handleStartSimulation(activeStep)}
                          className="btn-primary"
                          style={{ padding: '8px 24px', fontSize: '13px' }}
                        >
                          Launch Simulator
                        </button>
                        <button 
                          onClick={() => handleStepComplete(activeStep.id, activePathway)}
                          className="btn-outline"
                          style={{ backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.1)', padding: '8px 16px', fontSize: '13px' }}
                        >
                          Skip
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                /* Finished Pathway Card */
                <div className="premium-card" style={{ textAlign: 'center', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <Award size={48} style={{ color: 'var(--warning)' }} />
                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: 700 }}>Pathway Fully Completed!</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Congratulations! You have completed all learning steps and simulations in this pathway.
                    </p>
                  </div>
                  <button 
                    onClick={() => setCertModalOpen(true)}
                    className="btn-primary"
                    style={{ backgroundColor: 'var(--warning)', color: 'white', boxShadow: '0 4px 12px rgba(255, 171, 0, 0.2)' }}
                  >
                    View Verified Certificate
                  </button>
                </div>
              )}
            </div>

          </div>

          <style>{`
            @media (max-width: 768px) {
              .pathway-split {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>

          {/* Certificate Modal */}
          <CertificateModal
            isOpen={certModalOpen}
            onClose={() => setCertModalOpen(false)}
            userName={localStorage.getItem('jansetu_username') || "Digital Citizen"}
            courseName={getLocalizedText(activePathway.name)}
            certificateId={`JS-${activePathway.id}${Math.floor(1000 + Math.random() * 9000)}`}
          />

        </div>
      )}

    </div>
  );
}
