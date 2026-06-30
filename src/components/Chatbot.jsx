import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MessageCircle, X, Send, Volume2, VolumeX, HelpCircle } from 'lucide-react';

export default function Chatbot() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: {
        en: "Namaste! I am JanSetu Mitra. I can answer your questions about government schemes, digital banking, and online safety. What would you like to know?",
        hi: "नमस्ते! मैं जनसेतु मित्र हूँ। मैं सरकारी योजनाओं, डिजिटल बैंकिंग और ऑनलाइन सुरक्षा के बारे में आपके सवालों के जवाब दे सकता हूँ। आप क्या जानना चाहते हैं?"
      },
      timestamp: new Date()
    }
  ]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Pre-filled questions
  const quickQuestions = [
    {
      en: "How to use UPI safely?",
      hi: "UPI का सुरक्षित उपयोग कैसे करें?",
      tags: ["upi", "safe", "secure"]
    },
    {
      en: "What documents are needed for PM Kisan?",
      hi: "पीएम किसान के लिए क्या दस्तावेज चाहिए?",
      tags: ["pm", "kisan", "documents"]
    },
    {
      en: "How to identify a fake lottery scam?",
      hi: "फर्जी लॉटरी घोटाले की पहचान कैसे करें?",
      tags: ["fake", "scam", "lottery"]
    },
    {
      en: "How to check my digital score?",
      hi: "अपना डिजिटल स्कोर कैसे जांचें?",
      tags: ["score", "digital", "assessment"]
    }
  ];

  // Stop TTS speaking
  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Speaks the text
  const speakText = (textObj) => {
    if (!('speechSynthesis' in window)) return;
    
    stopSpeaking();
    
    const text = textObj[language] || textObj.en || textObj;
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose appropriate voice/lang
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    
    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Mock response builder
  const getBotResponse = (query) => {
    const q = query.toLowerCase();
    
    if (q.includes('upi') || q.includes('payment') || q.includes('भुगतान') || q.includes('पिन')) {
      return {
        en: "To use UPI safely: 1. Never share your 4-digit or 6-digit UPI PIN with anyone. 2. You only need to enter your PIN to send money, NEVER to receive money. 3. Always check the receiver's name on screen before completing transaction.",
        hi: "UPI सुरक्षित रूप से उपयोग करने के लिए: 1. कभी भी अपना 4 या 6 अंकों का UPI पिन किसी से साझा न करें। 2. आपको पैसे भेजने के लिए पिन डालने की आवश्यकता होती है, पैसे प्राप्त करने के लिए कभी नहीं। 3. भुगतान पूरा करने से पहले स्क्रीन पर प्राप्तकर्ता का नाम हमेशा जांचें।"
      };
    }
    
    if (q.includes('kisan') || q.includes('किसान') || q.includes('खेती')) {
      return {
        en: "For PM Kisan Samman Nidhi: You need (1) Aadhaar Card, (2) Land Records Documents, (3) Bank Passbook, and (4) Passport size photo. You can apply on the official pmkisan.gov.in portal or via your local Gram Panchayat office.",
        hi: "पीएम किसान सम्मान निधि के लिए: आपको (1) आधार कार्ड, (2) भूमि रिकॉर्ड दस्तावेज, (3) बैंक पासबुक, और (4) पासपोर्ट आकार के फोटो की आवश्यकता होगी। आप आधिकारिक pmkisan.gov.in पोर्टल पर या अपने स्थानीय ग्राम पंचायत कार्यालय के माध्यम से आवेदन कर सकते हैं।"
      };
    }

    if (q.includes('fake') || q.includes('scam') || q.includes('fraud') || q.includes('फर्जी') || q.includes('धोखा') || q.includes('घोटाला')) {
      return {
        en: "To protect yourself from scams: 1. Never click links in SMS claiming you won a lottery or your bank account is locked. 2. Avoid downloading apps from unknown links (always use Google Play Store). 3. Hang up on callers asking for OTP or ATM PIN.",
        hi: "घोटालों से बचने के लिए: 1. एसएमएस में आए लिंक पर कभी क्लिक न करें जो दावा करते हैं कि आपने लॉटरी जीती है या बैंक खाता लॉक हो गया है। 2. अज्ञात लिंक से ऐप डाउनलोड करने से बचें (हमेशा Google Play Store का उपयोग करें)। 3. ओटीपी या एटीएम पिन मांगने वाले कॉल तुरंत काट दें।"
      };
    }

    if (q.includes('score') || q.includes('readiness') || q.includes('मूल्यांकन') || q.includes('स्कोर')) {
      return {
        en: "Go to the 'Assessments' tab in the navbar and complete the 9 questions. It will calculate your Digital Readiness Index (DRI) score and give you a personal learning path!",
        hi: "नेविगेशन बार में 'मूल्यांकन' टैब पर जाएं और 9 प्रश्नों को पूरा करें। यह आपका डिजिटल रेडीनेस इंडेक्स (DRI) स्कोर निकालेगा और आपको सीखने का एक व्यक्तिगत मार्ग देगा!"
      };
    }

    if (q.includes('sukanya') || q.includes('yojana') || q.includes('कन्या') || q.includes('योजना')) {
      return {
        en: "Sukanya Samriddhi Yojana (SSY) is a savings scheme for girls under 10 years old. It offers a high interest rate (currently 8.2%) and tax savings. You can open it at any Post Office or bank with a minimum deposit of ₹250.",
        hi: "सुकन्या समृद्धि योजना (SSY) 10 वर्ष से कम उम्र की लड़कियों के लिए एक बचत योजना है। यह एक उच्च ब्याज दर (वर्तमान में 8.2%) और कर बचत प्रदान करती है। आप इसे किसी भी डाकघर या बैंक में न्यूनतम ₹250 जमा करके खोल सकते हैं।"
      };
    }

    // Default response
    return {
      en: "I'm still learning! You can ask me about 'UPI safety', 'PM Kisan documents', 'how to avoid scams', or 'how to take the digital assessment'.",
      hi: "मैं अभी सीख रहा हूँ! आप मुझसे 'UPI सुरक्षा', 'पीएम किसान दस्तावेज', 'धोखाधड़ी से कैसे बचें', या 'डिजिटल मूल्यांकन कैसे लें' के बारे में पूछ सकते हैं।"
    };
  };

  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const newMessages = [
      ...messages,
      {
        id: messages.length + 1,
        sender: 'user',
        text: text,
        timestamp: new Date()
      }
    ];

    setMessages(newMessages);
    setInput('');
    stopSpeaking();

    // Generate response
    setTimeout(() => {
      const response = getBotResponse(text);
      const botMsg = {
        id: newMessages.length + 1,
        sender: 'bot',
        text: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      // Speak bot response automatically if voice synthesis available
      speakText(response);
    }, 600);
  };

  return (
    <>
      {/* Bubble button */}
      <div 
        onClick={() => {
          setIsOpen(!isOpen);
          stopSpeaking();
        }}
        className="chatbot-bubble"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
      </div>

      {/* Chat window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div style={{
            backgroundColor: 'var(--primary)',
            color: 'white',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                boxShadow: '0 0 8px #22c55e'
              }} />
              <span style={{ fontWeight: 600, fontSize: '15px' }}>JanSetu Mitra (मित्र)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                onClick={stopSpeaking}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  opacity: isSpeaking ? 1 : 0.5
                }}
              >
                {isSpeaking ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  stopSpeaking();
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  opacity: 0.8
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages area */}
          <div style={{
            flex: 1,
            padding: '16px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            backgroundColor: 'var(--neutral-50)'
          }}>
            {messages.map(msg => {
              const isBot = msg.sender === 'bot';
              const text = isBot ? (msg.text[language] || msg.text.en) : msg.text;
              return (
                <div 
                  key={msg.id}
                  style={{
                    alignSelf: isBot ? 'flex-start' : 'flex-end',
                    maxWidth: '80%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isBot ? 'flex-start' : 'flex-end'
                  }}
                >
                  <div style={{
                    backgroundColor: isBot ? 'white' : 'var(--primary)',
                    color: isBot ? 'var(--text-primary)' : 'white',
                    padding: '12px 16px',
                    borderRadius: isBot ? '12px 12px 12px 0' : '12px 12px 0 12px',
                    fontSize: '14px',
                    boxShadow: 'var(--shadow-sm)',
                    border: isBot ? '1px solid var(--neutral-200)' : 'none',
                    lineHeight: '1.4'
                  }}>
                    {text}
                    {isBot && (
                      <button
                        onClick={() => speakText(msg.text)}
                        style={{
                          display: 'block',
                          marginTop: '8px',
                          background: 'none',
                          border: 'none',
                          color: 'var(--primary)',
                          cursor: 'pointer',
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: 0,
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        🔊 Listen (सुनें)
                      </button>
                    )}
                  </div>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick choices list */}
          <div style={{
            padding: '8px 16px',
            borderTop: '1px solid var(--neutral-100)',
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            backgroundColor: 'white'
          }}>
            {quickQuestions.map((qq, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qq[language])}
                style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--neutral-100)',
                  color: 'var(--neutral-700)',
                  border: '1px solid var(--neutral-200)',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  transition: 'var(--transition)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--primary-light)';
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.color = 'var(--primary)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--neutral-100)';
                  e.currentTarget.style.borderColor = 'var(--neutral-200)';
                  e.currentTarget.style.color = 'var(--neutral-700)';
                }}
              >
                {qq[language]}
              </button>
            ))}
          </div>

          {/* Input field */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              padding: '12px 16px',
              borderTop: '1px solid var(--neutral-100)',
              display: 'flex',
              gap: '8px',
              backgroundColor: 'white'
            }}
          >
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={language === 'hi' ? 'सवाल पूछें...' : 'Type a question...'}
              className="form-input"
              style={{
                borderRadius: '24px',
                padding: '8px 16px',
                fontSize: '14px'
              }}
            />
            <button 
              type="submit"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
