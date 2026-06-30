import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Award, ArrowRight, ArrowLeft, RefreshCw, BarChart2, ShieldAlert } from 'lucide-react';

const questions = [
  {
    id: "dc1",
    category: "device_confidence",
    categoryLabel: { en: "Device Confidence", hi: "डिवाइस आत्मविश्वास" },
    question: {
      en: "How confident do you feel using a smartphone for daily tasks?",
      hi: "दैनिक कार्यों के लिए स्मार्टफोन का उपयोग करने में आप कितने आत्मविश्वासी महसूस करते हैं?"
    },
    options: [
      { value: 0, label: { en: "Not confident at all - I need help with everything", hi: "बिल्कुल आत्मविश्वास नहीं - मुझे हर चीज में मदद चाहिए" } },
      { value: 25, label: { en: "Somewhat confident - I can do basics with guidance", hi: "कुछ हद तक आत्मविश्वास - मैं मार्गदर्शन से बुनियादी काम कर सकता हूं" } },
      { value: 50, label: { en: "Confident - I can do most things on my own", hi: "आत्मविश्वासी - मैं अपने आप ज्यादातर काम कर सकता हूं" } },
      { value: 75, label: { en: "Very confident - I help others sometimes", hi: "बहुत आत्मविश्वासी - मैं कभी-कभी दूसरों की मदद करता हूं" } },
      { value: 100, label: { en: "Expert - I often teach others", hi: "विशेषज्ञ - मैं अक्सर दूसरों को सिखाता हूं" } }
    ]
  },
  {
    id: "dc2",
    category: "device_confidence",
    categoryLabel: { en: "Device Confidence", hi: "डिवाइस आत्मविश्वास" },
    question: {
      en: "Can you install and uninstall apps on your phone?",
      hi: "क्या आप अपने फोन पर ऐप्स इंस्टॉल और अनइंस्टॉल कर सकते हैं?"
    },
    options: [
      { value: 0, label: { en: "No, I don't know how", hi: "नहीं, मुझे नहीं पता कैसे करना है" } },
      { value: 25, label: { en: "I can install but can't uninstall", hi: "मैं इंस्टॉल कर सकता हूं लेकिन अनइंस्टॉल नहीं" } },
      { value: 50, label: { en: "Yes, I can do both with some effort", hi: "हां, मैं कुछ प्रयास से दोनों कर सकता हूं" } },
      { value: 75, label: { en: "Yes, I do this easily", hi: "हां, मैं यह आसानी से करता हूं" } },
      { value: 100, label: { en: "Yes, and I help others with this", hi: "हां, और मैं दूसरों की इसमें मदद करता हूं" } }
    ]
  },
  {
    id: "ic1",
    category: "internet_confidence",
    categoryLabel: { en: "Internet Confidence", hi: "इंटरनेट आत्मविश्वास" },
    question: {
      en: "How comfortable are you using mobile data or WiFi to access the internet?",
      hi: "इंटरनेट एक्सेस करने के लिए मोबाइल डेटा या WiFi का उपयोग करने में आप कितने सहज हैं?"
    },
    options: [
      { value: 0, label: { en: "I don't use internet on my phone", hi: "मैं अपने फोन पर इंटरनेट नहीं इस्तेमाल करता" } },
      { value: 25, label: { en: "I use it but only for specific apps", hi: "मैं इसे इस्तेमाल करता हूं लेकिन सिर्फ विशेष ऐप्स के लिए" } },
      { value: 50, label: { en: "I can browse and search for information", hi: "मैं ब्राउज़ और जानकारी खोज सकता हूं" } },
      { value: 75, label: { en: "I use it extensively for many purposes", hi: "मैं इसे कई उद्देश्यों के लिए व्यापक रूप से उपयोग करता हूं" } },
      { value: 100, label: { en: "I help others troubleshoot connection issues", hi: "मैं दूसरों को कनेक्शन समस्याएं हल करने में मदद करता हूं" } }
    ]
  },
  {
    id: "tc1",
    category: "transaction_confidence",
    categoryLabel: { en: "Transaction Confidence", hi: "लेनदेन आत्मविश्वास" },
    question: {
      en: "Have you ever made a digital payment using UPI (like Google Pay, PhonePe, Paytm)?",
      hi: "क्या आपने कभी UPI (Google Pay, PhonePe, Paytm जैसे) का उपयोग करके डिजिटल भुगतान किया है?"
    },
    options: [
      { value: 0, label: { en: "No, never", hi: "नहीं, कभी नहीं" } },
      { value: 25, label: { en: "I've seen others do it", hi: "मैंने दूसरों को करते देखा है" } },
      { value: 50, label: { en: "Yes, I can do basic payments", hi: "हां, मैं बुनियादी भुगतान कर सकता हूं" } },
      { value: 75, label: { en: "Yes, I use it regularly", hi: "हां, मैं इसे नियमित रूप से उपयोग करता हूं" } },
      { value: 100, label: { en: "Yes, and I help others make payments", hi: "हां, और मैं दूसरों को भुगतान करने में मदद करता हूं" } }
    ]
  },
  {
    id: "sn1",
    category: "service_navigation",
    categoryLabel: { en: "Service Navigation", hi: "सेवा नेविगेशन" },
    question: {
      en: "Can you find and use government services online (like Aadhaar, PAN, ration card)?",
      hi: "क्या आप सरकारी सेवाओं को ऑनलाइन खोज और उपयोग कर सकते हैं (जैसे आधार, पैन, राशन कार्ड)?"
    },
    options: [
      { value: 0, label: { en: "No, I don't know where to start", hi: "नहीं, मुझे नहीं पता कहां से शुरू करें" } },
      { value: 25, label: { en: "I know they exist but need help", hi: "मैं जानता हूं कि वे मौजूद हैं लेकिन मदद चाहिए" } },
      { value: 50, label: { en: "I can use some services with guidance", hi: "मैं मार्गदर्शन से कुछ सेवाओं का उपयोग कर सकता हूं" } },
      { value: 75, label: { en: "I can use most services independently", hi: "मैं स्वतंत्र रूप से अधिकांश सेवाओं का उपयोग कर सकता हूं" } },
      { value: 100, label: { en: "I help others access government services", hi: "मैं दूसरों को सरकारी सेवाओं तक पहुंचने में मदद करता हूं" } }
    ]
  },
  {
    id: "il1",
    category: "information_literacy",
    categoryLabel: { en: "Information Literacy", hi: "सूचना साक्षरता" },
    question: {
      en: "Can you tell the difference between real news and fake news or scams online?",
      hi: "क्या आप असली खबर और फर्जी खबर या ऑनलाइन घोटालों में अंतर बता सकते हैं?"
    },
    options: [
      { value: 0, label: { en: "No, I often get confused", hi: "नहीं, मैं अक्सर परेशान हो जाता हूं" } },
      { value: 25, label: { en: "Sometimes, but I'm not sure", hi: "कभी-कभी, लेकिन मुझे पक्का नहीं है" } },
      { value: 50, label: { en: "I can identify obvious fake news", hi: "मैं स्पष्ट फर्जी खबरों की पहचान कर सकता हूं" } },
      { value: 75, label: { en: "I check before sharing or believing", hi: "मैं शेयर करने या मानने से पहले जांच करता हूं" } },
      { value: 100, label: { en: "I actively help others identify fake news", hi: "मैं सक्रिय रूप से दूसरों को फर्जी खबरों की पहचान में मदद करता हूं" } }
    ]
  },
  {
    id: "ca1",
    category: "cyber_awareness",
    categoryLabel: { en: "Cyber Awareness", hi: "साइबर जागरूकता" },
    question: {
      en: "What would you do if you received a call asking for your OTP or bank details?",
      hi: "अगर आपको आपका OTP या बैंक विवरण मांगने वाला कॉल आए तो आप क्या करेंगे?"
    },
    options: [
      { value: 0, label: { en: "Share if the caller sounds official", hi: "अगर कॉलर आधिकारिक लगे तो साझा करें" } },
      { value: 25, label: { en: "Be hesitant but might share", hi: "हिचकिचाएं लेकिन शायद साझा करें" } },
      { value: 50, label: { en: "Ask for verification", hi: "सत्यापन मांगें" } },
      { value: 75, label: { en: "Never share such information", hi: "ऐसी जानकारी कभी साझा न करें" } },
      { value: 100, label: { en: "Report the call and warn others", hi: "कॉल की रिपोर्ट करें और दूसरों को चेतावनी दें" } }
    ]
  },
  {
    id: "comm1",
    category: "communication_ability",
    categoryLabel: { en: "Communication Ability", hi: "संचार क्षमता" },
    question: {
      en: "How well can you use WhatsApp or other messaging apps?",
      hi: "आप WhatsApp या अन्य मैसेजिंग ऐप्स का उपयोग कितनी अच्छी तरह कर सकते हैं?"
    },
    options: [
      { value: 0, label: { en: "I don't use messaging apps", hi: "मैं मैसेजिंग ऐप्स का उपयोग नहीं करता" } },
      { value: 25, label: { en: "I can only reply to messages", hi: "मैं केवल संदेशों का जवाब दे सकता हूं" } },
      { value: 50, label: { en: "I can send messages, photos and videos", hi: "मैं संदेश, फोटो और वीडियो भेज सकता हूं" } },
      { value: 75, label: { en: "I can use groups, calls and video calls", hi: "मैं समूहों, कॉल और वीडियो कॉल का उपयोग कर सकता हूं" } },
      { value: 100, label: { en: "I help others use these features", hi: "मैं दूसरों को इन सुविधाओं का उपयोग करने में करना सिखाता हूँ" } }
    ]
  },
  {
    id: "di1",
    category: "digital_independence",
    categoryLabel: { en: "Digital Independence", hi: "डिजिटल स्वतंत्रता" },
    question: {
      en: "How often do you need help from others to do digital tasks?",
      hi: "डिजिटल कार्य करने के लिए आप कितनी बार दूसरों की मदद लेते हैं?"
    },
    options: [
      { value: 0, label: { en: "Almost always - I rely on others", hi: "लगभग हमेशा - मैं दूसरों पर निर्भर करता हूं" } },
      { value: 25, label: { en: "Often - for many tasks", hi: "अक्सर - कई कार्यों के लिए" } },
      { value: 50, label: { en: "Sometimes - for complex tasks", hi: "कभी-कभी - जटिल कार्यों के लिए" } },
      { value: 75, label: { en: "Rarely - only occasionally", hi: "शायद ही - कभी-कभार" } },
      { value: 100, label: { en: "Never - I can do everything myself", hi: "कभी नहीं - मैं सब कुछ खुद कर सकता हूं" } }
    ]
  }
];

export default function Assessments({ setCurrentTab, setDriScore }) {
  const { language, t, getLocalizedText } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelectOption = (val) => {
    const activeQ = questions[currentIdx];
    const newAnswers = { ...answers, [activeQ.id]: { val, category: activeQ.category, categoryLabel: activeQ.categoryLabel } };
    setAnswers(newAnswers);

    if (currentIdx < questions.length - 1) {
      setTimeout(() => {
        setCurrentIdx(currentIdx + 1);
      }, 200);
    } else {
      setIsFinished(true);
      // Calculate final score
      const total = Object.values(newAnswers).reduce((sum, item) => sum + item.val, 0);
      const average = Math.round(total / questions.length);
      setDriScore(average);
      localStorage.setItem('jansetu_dri_score', average);
      localStorage.setItem('jansetu_dri_details', JSON.stringify(newAnswers));
    }
  };

  const handleBack = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
    setIsFinished(false);
  };

  // Score analysis
  const score = isFinished 
    ? Math.round(Object.values(answers).reduce((sum, item) => sum + item.val, 0) / questions.length) 
    : 0;

  const getReadinessLevel = (scoreVal) => {
    if (scoreVal < 20) return { key: 'level.explorer', text: { en: "Explorer", hi: "एक्सप्लोरर" }, desc: { en: "You are just starting your digital journey. Focus on building confidence with basic smartphone operations.", hi: "आप अभी अपनी डिजिटल यात्रा शुरू कर रहे हैं। बुनियादी स्मार्टफोन संचालन के साथ विश्वास बनाने पर ध्यान केंद्रित करें।" } };
    if (scoreVal < 40) return { key: 'level.emerging', text: { en: "Emerging", hi: "उभरता" }, desc: { en: "You are developing your digital skills. With some guidance, you can accomplish most digital tasks.", hi: "आप अपने डिजिटल कौशल का विकास कर रहे हैं। कुछ मार्गदर्शन के साथ, आप अधिकांश डिजिटल कार्यों को पूरा कर सकते हैं।" } };
    if (scoreVal < 60) return { key: 'level.independent', text: { en: "Independent", hi: "स्वतंत्र" }, desc: { en: "You can handle most digital tasks on your own. Continue building expertise in specific areas.", hi: "आप अपने दम पर अधिकांश डिजिटल कार्यों को संभाल सकते हैं। विशिष्ट क्षेत्रों में विशेषज्ञता का निर्माण जारी रखें।" } };
    if (scoreVal < 80) return { key: 'level.empowered', text: { en: "Empowered", hi: "सशक्त" }, desc: { en: "You are digitally confident and capable of helping others. Consider mentoring family members.", hi: "आप डिजिटल रूप से आश्वस्त हैं और दूसरों की मदद करने में सक्षम हैं। परिवार के सदस्यों को सलाह देने पर विचार करें।" } };
    return { key: 'level.leader', text: { en: "Digital Leader", hi: "डिजिटल लीडर" }, desc: { en: "You are an expert! Share your knowledge with your community and help bridge the digital divide.", hi: "आप एक विशेषज्ञ हैं! अपने समुदाय के साथ अपना ज्ञान साझा करें और डिजिटल विभाजन को पाटने में मदद करें।" } };
  };

  // Group scores by category
  const getCategoryScores = () => {
    const categories = {};
    Object.values(answers).forEach(item => {
      if (!categories[item.category]) {
        categories[item.category] = { label: item.categoryLabel, sum: 0, count: 0 };
      }
      categories[item.category].sum += item.val;
      categories[item.category].count += 1;
    });

    return Object.entries(categories).map(([key, data]) => ({
      key,
      label: data.label,
      score: Math.round(data.sum / data.count)
    }));
  };

  // Action plan logic
  const getActionPlan = (catScores) => {
    const plan = [];
    const sorted = [...catScores].sort((a, b) => a.score - b.score);
    
    // Pick the two lowest categories
    sorted.slice(0, 2).forEach((cat, idx) => {
      if (cat.key === 'transaction_confidence') {
        plan.push({
          title: { en: "Master UPI & Payments", hi: "UPI और भुगतान मास्टर करें" },
          description: { en: "Take the 'Digital Banking Basics' pathway to learn how to scan and pay securely.", hi: "सुरक्षित रूप से स्कैन और भुगतान करने का तरीका सीखने के लिए 'डिजिटल बैंकिंग की बुनियादी बातें' मार्ग लें।" },
          time: 15
        });
      } else if (cat.key === 'cyber_awareness' || cat.key === 'information_literacy') {
        plan.push({
          title: { en: "Identify Cyber Scams", hi: "साइबर घोटालों की पहचान करें" },
          description: { en: "Take the 'Fraud Protection Master' course to recognize spam calls and link safety checks.", hi: "स्पैम कॉल और लिंक सुरक्षा जांच को पहचानने के लिए 'धोखाधड़ी संरक्षण मास्टर' कोर्स लें।" },
          time: 10
        });
      } else if (cat.key === 'service_navigation') {
        plan.push({
          title: { en: "Navigate Online Portals", hi: "ऑनलाइन पोर्टल्स नेविगेट करें" },
          description: { en: "Follow the 'Government Scheme Access' module to practice document locker uploads.", hi: "दस्तावेज़ लॉकर अपलोड का अभ्यास करने के लिए 'सरकारी योजना पहुंच' मॉड्यूल का पालन करें।" },
          time: 20
        });
      } else {
        plan.push({
          title: { en: "Learn Smartphone Basics", hi: "स्मार्टफोन की बुनियादी बातें सीखें" },
          description: { en: "Go through 'Smartphone Basics' to master browser settings and WhatsApp functions.", hi: "ब्राउज़र सेटिंग्स और व्हाट्सएप कार्यों में महारत हासिल करने के लिए 'स्मार्टफोन की बुनियादी बातें' पर जाएं।" },
          time: 25
        });
      }
    });

    return plan;
  };

  const activeQuestion = questions[currentIdx];
  const readiness = isFinished ? getReadinessLevel(score) : null;
  const categoryScores = isFinished ? getCategoryScores() : [];
  const actionPlan = isFinished ? getActionPlan(categoryScores) : [];

  return (
    <div className="content-wrapper animate-fade-in" style={{ maxWidth: '720px' }}>
      
      {!isFinished ? (
        /* Quiz Active */
        <div className="premium-card" style={{ padding: '36px 24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Progress bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <span>{Math.round(((currentIdx) / questions.length) * 100)}% Complete</span>
            </div>
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill" 
                style={{ 
                  width: `${((currentIdx + 1) / questions.length) * 100}%`,
                  backgroundColor: 'var(--primary)' 
                }} 
              />
            </div>
          </div>

          {/* Question Text */}
          <div style={{ minHeight: '80px' }}>
            <span className="badge badge-secondary" style={{ marginBottom: '10px' }}>
              {getLocalizedText(activeQuestion.categoryLabel)}
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: 700, lineHeight: '1.4' }}>
              {getLocalizedText(activeQuestion.question)}
            </h2>
          </div>

          {/* Options Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeQuestion.options.map((opt, idx) => {
              const isSelected = answers[activeQuestion.id]?.val === opt.value;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.value)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--neutral-200)',
                    backgroundColor: isSelected ? 'var(--primary-light)' : 'white',
                    color: isSelected ? 'var(--primary-hover)' : 'var(--text-primary)',
                    textAlign: 'left',
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontSize: '15px',
                    transition: 'var(--transition)'
                  }}
                  onMouseOver={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = 'var(--neutral-300)';
                  }}
                  onMouseOut={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = 'var(--neutral-200)';
                  }}
                >
                  {getLocalizedText(opt.label)}
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
            <button
              onClick={handleBack}
              disabled={currentIdx === 0}
              className="btn-outline"
              style={{
                opacity: currentIdx === 0 ? 0.4 : 1,
                cursor: currentIdx === 0 ? 'not-allowed' : 'pointer',
                padding: '8px 16px'
              }}
            >
              <ArrowLeft size={16} />
              <span>{t('common.back')}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Results View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '40px 24px', gap: '20px' }}>
            <Award size={64} style={{ color: 'var(--primary)' }} />
            <div>
              <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
                Assessment Completed!
              </h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
                Here is your Digital Readiness profile and customized learning pathway.
              </p>
            </div>

            {/* Score circle */}
            <div style={{
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-light)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 0 10px rgba(0, 167, 111, 0.1)',
              border: '4px solid white'
            }}>
              <span style={{ fontSize: '48px', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>{score}</span>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase', marginTop: '4px' }}>DRI Score</span>
            </div>

            {/* Level badge */}
            <div style={{
              backgroundColor: 'var(--neutral-100)',
              padding: '8px 24px',
              borderRadius: '24px',
              fontWeight: 700,
              fontSize: '18px',
              color: 'var(--neutral-800)',
              fontFamily: 'var(--font-heading)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              {getLocalizedText(readiness.text)}
            </div>

            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '500px', lineHeight: 1.5 }}>
              {getLocalizedText(readiness.desc)}
            </p>
          </div>

          {/* Skill Breakdown */}
          <div className="premium-card">
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart2 size={20} style={{ color: 'var(--secondary)' }} />
              <span>Skill Breakdown</span>
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {categoryScores.map(cat => (
                <div key={cat.key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 600 }}>{getLocalizedText(cat.label)}</span>
                    <span style={{ fontWeight: 700, color: 'var(--neutral-800)' }}>{cat.score}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar-fill" 
                      style={{ 
                        width: `${cat.score}%`,
                        backgroundColor: cat.score >= 70 ? 'var(--success)' : cat.score >= 40 ? 'var(--warning)' : 'var(--danger)'
                      }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Plan */}
          <div className="premium-card" style={{ borderLeft: '6px solid var(--primary)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={20} style={{ color: 'var(--primary)' }} />
              <span>Your Action Plan</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {actionPlan.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '14px',
                    flexShrink: 0
                  }}>
                    {idx + 1}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--neutral-900)' }}>
                      {getLocalizedText(step.title)}
                    </h4>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {getLocalizedText(step.description)}
                    </p>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                      Estimated: {step.time} mins
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button 
                onClick={() => { setCurrentTab('pathways'); window.scrollTo(0,0); }}
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                <span>Start Learning Path</span>
                <ArrowRight size={16} />
              </button>
              <button 
                onClick={handleReset}
                className="btn-outline"
              >
                <RefreshCw size={16} />
                <span>{t('dri.takeReassessment')}</span>
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
