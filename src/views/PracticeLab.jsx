import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CreditCard, ShieldAlert, Monitor, CheckCircle, Smartphone, Play, CircleUser } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PracticeLab({ selectedSimSlug, setSelectedSimSlug }) {
  const { language, t } = useLanguage();
  const [activeSim, setActiveSim] = useState(null);
  const [simState, setSimState] = useState(0); // 0 = Intro, 1..N = Steps, 99 = Success
  const [pinValue, setPinValue] = useState('');
  const [upiIdInput, setUpiIdInput] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [scamOptionSelected, setScamOptionSelected] = useState(null);
  const [scamFeedback, setScamFeedback] = useState('');

  const simulations = [
    {
      id: "upi-basics",
      name: { en: "UPI Payment Kiosk", hi: "UPI भुगतान कियोस्क" },
      desc: { en: "Practice scanning and sending ₹150 using a mock payment app.", hi: "एक मॉक भुगतान ऐप का उपयोग करके ₹150 भेजने का अभ्यास करें।" },
      icon: CreditCard,
      type: "upi",
      color: "var(--secondary)"
    },
    {
      id: "atm-basics",
      name: { en: "ATM Cash Kiosk", hi: "ATM नकद कियोस्क" },
      desc: { en: "Learn to withdraw ₹2000 safely step-by-step from ATM screens.", hi: "एटीएम स्क्रीन से चरण-दर-चरण सुरक्षित रूप से ₹2000 निकालना सीखें।" },
      icon: Monitor,
      type: "atm",
      color: "var(--primary)"
    },
    {
      id: "scam-call",
      name: { en: "Scam Call Safeguard", hi: "स्कैम कॉल सुरक्षा" },
      desc: { en: "Practice rejecting phone fraudsters claiming to be bank officials.", hi: "बैंक अधिकारियों के रूप में दावा करने वाले फोन धोखेबाजों को अस्वीकार करने का अभ्यास करें।" },
      icon: ShieldAlert,
      type: "scam",
      color: "var(--danger)"
    },
    {
      id: "fake-app",
      name: { en: "Fake App Detector", hi: "फर्जी ऐप डिटेक्टर" },
      desc: { en: "Inspect app reviews, developers, and download size to spot clones.", hi: "क्लोन ऐप्स को खोजने के लिए ऐप समीक्षा, डेवलपर और डाउनलोड आकार का निरीक्षण करें।" },
      icon: Smartphone,
      type: "app",
      color: "var(--warning)"
    }
  ];

  useEffect(() => {
    if (selectedSimSlug) {
      const found = simulations.find(s => s.id === selectedSimSlug);
      if (found) {
        setActiveSim(found);
        setSimState(0);
        resetFields();
      }
    }
  }, [selectedSimSlug]);

  const resetFields = () => {
    setPinValue('');
    setUpiIdInput('');
    setAmountInput('');
    setErrorMessage('');
    setScamOptionSelected(null);
    setScamFeedback('');
  };

  const handleSimSelect = (sim) => {
    setActiveSim(sim);
    setSimState(0);
    resetFields();
  };

  const handleSimComplete = () => {
    setSimState(99);
    confetti({ particleCount: 100, spread: 60 });
    
    // Track in completed steps
    const completedSteps = JSON.parse(localStorage.getItem('jansetu_completed_steps')) || [];
    let stepId = "";
    if (activeSim.id === "upi-basics") stepId = "s1_2";
    if (activeSim.id === "atm-basics") stepId = "s1_4";
    if (activeSim.id === "scam-call") stepId = "s3_2";
    if (activeSim.id === "fake-app") stepId = "s3_4";

    if (stepId && !completedSteps.includes(stepId)) {
      localStorage.setItem('jansetu_completed_steps', JSON.stringify([...completedSteps, stepId]));
    }
  };

  return (
    <div className="content-wrapper animate-fade-in">
      
      {!activeSim ? (
        /* Grid list of simulators */
        <div>
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
              {t('sim.title')}
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
              Select a safe visual simulation kiosk to practice everyday digital tasks without real-world risks.
            </p>
          </div>

          <div className="grid-cols-2">
            {simulations.map(sim => {
              const Icon = sim.icon;
              return (
                <div 
                  key={sim.id}
                  onClick={() => handleSimSelect(sim)}
                  className="premium-card"
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderLeft: `6px solid ${sim.color}`,
                    minHeight: '180px'
                  }}
                >
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--neutral-50)',
                      color: sim.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>
                        {sim.name[language]}
                      </h3>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                        {sim.desc[language]}
                      </p>
                    </div>
                  </div>
                  
                  <button 
                    className="btn-outline" 
                    style={{ 
                      width: 'fit-content', 
                      padding: '6px 16px', 
                      fontSize: '13px',
                      color: sim.color,
                      borderColor: sim.color,
                      alignSelf: 'flex-end',
                      marginTop: '16px'
                    }}
                  >
                    Start Simulation
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Expanded Simulator View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Simulator Header Card */}
          <div className="premium-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <button 
                onClick={() => { setActiveSim(null); setSelectedSimSlug(null); }}
                className="btn-outline" 
                style={{ padding: '6px 12px', fontSize: '12px', marginBottom: '8px' }}
              >
                ← Exit Simulator
              </button>
              <h2 style={{ fontSize: '20px', fontWeight: 700 }}>
                {activeSim.name[language]}
              </h2>
            </div>
            <span className="badge badge-primary">Practice Mode</span>
          </div>

          {/* Simulator Container */}
          <div style={{
            backgroundColor: '#0f172a',
            borderRadius: '24px',
            padding: '30px 20px',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '450px',
            boxShadow: 'var(--shadow-xl)',
            border: '2px solid var(--neutral-800)',
            position: 'relative'
          }}>
            
            {/* 1. INTRO SCREEN */}
            {simState === 0 && (
              <div style={{ textAlign: 'center', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: activeSim.color
                }}>
                  {React.createElement(activeSim.icon, { size: 32 })}
                </div>
                <div>
                  <h3 style={{ color: 'white', fontSize: '20px', fontWeight: 700 }}>
                    {language === 'hi' ? 'चुनौती शुरू करें' : 'Begin Simulation Challenge'}
                  </h3>
                  <p style={{ color: 'var(--neutral-400)', fontSize: '14px', marginTop: '6px', lineHeight: 1.5 }}>
                    {language === 'hi' 
                      ? 'यह एक पूर्ण विज़ुअल सिमुलेशन है। वास्तविक धन या विवरण की कोई आवश्यकता नहीं है।'
                      : 'This is a simulated training box. No real money or personal details will be processed.'}
                  </p>
                </div>
                <button 
                  onClick={() => setSimState(1)}
                  className="btn-primary" 
                  style={{ backgroundColor: activeSim.color, padding: '10px 32px' }}
                >
                  Start Practice
                </button>
              </div>
            )}

            {/* 2. SUCCESS SCREEN */}
            {simState === 99 && (
              <div style={{ textAlign: 'center', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(34, 197, 94, 0.15)',
                  color: 'var(--success)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <CheckCircle size={36} />
                </div>
                <div>
                  <h3 style={{ color: 'white', fontSize: '22px', fontWeight: 700 }}>
                    {language === 'hi' ? 'सफलतापूर्वक पूरा किया!' : 'Simulation Completed!'}
                  </h3>
                  <p style={{ color: 'var(--neutral-400)', fontSize: '14px', marginTop: '6px', lineHeight: 1.5 }}>
                    {language === 'hi'
                      ? 'बधाई हो! आपने इस अभ्यास को सफलतापूर्वक पूरा कर लिया है और अपनी डिजिटल सुरक्षा सीख ली है।'
                      : 'Well done! You completed the simulator steps correctly. Your profile achievements have been updated.'}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => { setSimState(0); resetFields(); }}
                    className="btn-outline" 
                    style={{ color: 'white', borderColor: 'var(--neutral-600)' }}
                  >
                    Practice Again
                  </button>
                  <button 
                    onClick={() => { setActiveSim(null); setSelectedSimSlug(null); }}
                    className="btn-primary" 
                    style={{ backgroundColor: 'var(--primary)' }}
                  >
                    Finish
                  </button>
                </div>
              </div>
            )}

            {/* UPI SIMULATOR */}
            {activeSim.id === 'upi-basics' && simState > 0 && simState < 99 && (
              <div style={{ width: '100%', maxWidth: '320px' }}>
                
                {/* Mock Smartphone screen container */}
                <div style={{
                  backgroundColor: '#1e293b',
                  borderRadius: '24px',
                  border: '8px solid #334155',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  minHeight: '380px'
                }}>
                  {/* Status header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--neutral-400)' }}>
                    <span>BharatPay Mock App</span>
                    <span>📶 10:20 AM</span>
                  </div>

                  {/* Step 1: BharatPay Home */}
                  {simState === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, justifyContent: 'center' }}>
                      <div style={{ textAlign: 'center' }}>
                        <span style={{ fontSize: '12px', color: 'var(--neutral-400)' }}>Transfer Money</span>
                        <h4 style={{ fontSize: '18px', fontWeight: 700, marginTop: '4px' }}>Select Payment Type</h4>
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <button 
                          onClick={() => setSimState(2)}
                          style={{
                            padding: '16px',
                            backgroundColor: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            color: 'white',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontWeight: 600
                          }}
                        >
                          💸 Send to UPI ID / Number
                        </button>
                        <button 
                          onClick={() => setErrorMessage('For this simulation, select "Send to UPI ID".')}
                          style={{
                            padding: '16px',
                            backgroundColor: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '12px',
                            color: 'var(--neutral-400)',
                            cursor: 'pointer',
                            textAlign: 'left'
                          }}
                        >
                          📷 Scan Shop QR Code
                        </button>
                      </div>
                      {errorMessage && <span style={{ color: 'var(--danger)', fontSize: '11px', textAlign: 'center' }}>{errorMessage}</span>}
                    </div>
                  )}

                  {/* Step 2: Enter UPI ID */}
                  {simState === 2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                      <div>
                        <h4 style={{ fontSize: '15px', fontWeight: 600 }}>Enter Recipient UPI ID</h4>
                        <span style={{ fontSize: '11px', color: 'var(--neutral-400)' }}>Hint: Type <strong>shopkeeper@paytm</strong></span>
                      </div>
                      <input 
                        type="text" 
                        value={upiIdInput}
                        onChange={(e) => { setUpiIdInput(e.target.value); setErrorMessage(''); }}
                        placeholder="e.g. shopkeeper@paytm"
                        style={{
                          width: '100%',
                          padding: '12px',
                          borderRadius: '8px',
                          border: '1px solid #475569',
                          backgroundColor: '#0f172a',
                          color: 'white',
                          outline: 'none'
                        }}
                      />
                      {errorMessage && <span style={{ color: 'var(--danger)', fontSize: '11px' }}>{errorMessage}</span>}
                      <button 
                        onClick={() => {
                          if (upiIdInput.trim() === 'shopkeeper@paytm') {
                            setSimState(3);
                            setErrorMessage('');
                          } else {
                            setErrorMessage('Incorrect UPI ID. Please check the spelling (shopkeeper@paytm).');
                          }
                        }}
                        className="btn-primary" 
                        style={{ marginTop: 'auto', justifyContent: 'center' }}
                      >
                        Verify & Continue
                      </button>
                    </div>
                  )}

                  {/* Step 3: Enter Amount */}
                  {simState === 3 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                      <div>
                        <h4 style={{ fontSize: '15px', fontWeight: 600 }}>Paying: Shopkeeper</h4>
                        <span style={{ fontSize: '11px', color: 'var(--neutral-400)' }}>UPI ID: shopkeeper@paytm</span>
                        <p style={{ fontSize: '12px', color: 'var(--neutral-300)', marginTop: '8px' }}>Hint: Enter <strong>150</strong></p>
                      </div>
                      
                      <div style={{ position: 'relative' }}>
                        <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', fontWeight: 700 }}>₹</span>
                        <input 
                          type="number" 
                          value={amountInput}
                          onChange={(e) => { setAmountInput(e.target.value); setErrorMessage(''); }}
                          placeholder="0"
                          style={{
                            width: '100%',
                            padding: '12px 12px 12px 30px',
                            borderRadius: '8px',
                            border: '1px solid #475569',
                            backgroundColor: '#0f172a',
                            color: 'white',
                            fontSize: '18px',
                            fontWeight: 700,
                            outline: 'none'
                          }}
                        />
                      </div>
                      {errorMessage && <span style={{ color: 'var(--danger)', fontSize: '11px' }}>{errorMessage}</span>}
                      
                      <button 
                        onClick={() => {
                          if (amountInput === '150') {
                            setSimState(4);
                            setErrorMessage('');
                          } else {
                            setErrorMessage('Incorrect amount. Please type exactly 150.');
                          }
                        }}
                        className="btn-primary" 
                        style={{ marginTop: 'auto', justifyContent: 'center' }}
                      >
                        Pay ₹150 Securely
                      </button>
                    </div>
                  )}

                  {/* Step 4: Enter PIN */}
                  {simState === 4 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, justifyContent: 'center' }}>
                      <div style={{ textAlign: 'center' }}>
                        <span style={{ fontSize: '12px', color: 'var(--neutral-400)' }}>Secured by NPCI</span>
                        <h4 style={{ fontSize: '16px', fontWeight: 700 }}>Enter 4-Digit UPI PIN</h4>
                        <p style={{ fontSize: '11px', color: 'var(--neutral-400)', marginTop: '4px' }}>Hint: Your PIN is <strong>4821</strong>. Never share this PIN!</p>
                      </div>

                      {/* Display bullet dots */}
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', margin: '16px 0' }}>
                        {[...Array(4)].map((_, i) => (
                          <div 
                            key={i} 
                            style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              backgroundColor: pinValue.length > i ? 'white' : 'rgba(255,255,255,0.15)',
                              border: '1px solid rgba(255,255,255,0.3)'
                            }}
                          />
                        ))}
                      </div>

                      {/* Custom numerical keyboard */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '8px',
                        maxWidth: '240px',
                        margin: '0 auto'
                      }}>
                        {[1,2,3,4,5,6,7,8,9].map(num => (
                          <button
                            key={num}
                            onClick={() => {
                              if (pinValue.length < 4) setPinValue(pinValue + num);
                            }}
                            style={{
                              padding: '10px',
                              fontSize: '16px',
                              fontWeight: 600,
                              borderRadius: '8px',
                              backgroundColor: 'rgba(255,255,255,0.05)',
                              border: 'none',
                              color: 'white',
                              cursor: 'pointer'
                            }}
                          >
                            {num}
                          </button>
                        ))}
                        <button 
                          onClick={() => setPinValue('')}
                          style={{ padding: '10px', fontSize: '12px', color: 'var(--danger)', border: 'none', background: 'none', cursor: 'pointer' }}
                        >
                          Clear
                        </button>
                        <button
                          onClick={() => {
                            if (pinValue.length < 4) setPinValue(pinValue + '0');
                          }}
                          style={{
                            padding: '10px',
                            fontSize: '16px',
                            fontWeight: 600,
                            borderRadius: '8px',
                            backgroundColor: 'rgba(255,255,255,0.05)',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer'
                          }}
                        >
                          0
                        </button>
                        <button
                          onClick={() => {
                            if (pinValue === '4821') {
                              handleSimComplete();
                            } else {
                              setErrorMessage('Incorrect PIN. Please enter 4821.');
                              setPinValue('');
                            }
                          }}
                          style={{
                            padding: '10px',
                            fontSize: '12px',
                            color: 'var(--success)',
                            fontWeight: 600,
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: 'rgba(34, 197, 94, 0.15)',
                            cursor: 'pointer'
                          }}
                        >
                          OK
                        </button>
                      </div>
                      {errorMessage && <span style={{ color: 'var(--danger)', fontSize: '11px', textAlign: 'center', marginTop: '6px' }}>{errorMessage}</span>}
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* ATM SIMULATOR */}
            {activeSim.id === 'atm-basics' && simState > 0 && simState < 99 && (
              <div style={{ width: '100%', maxWidth: '380px' }}>
                <div style={{
                  backgroundColor: '#334155',
                  borderRadius: '24px',
                  border: '10px solid #475569',
                  padding: '24px',
                  minHeight: '380px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                }}>
                  {/* Status header */}
                  <div style={{
                    backgroundColor: '#1e293b',
                    padding: '8px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    fontSize: '11px',
                    color: 'var(--success)',
                    border: '1px solid var(--neutral-700)',
                    fontFamily: 'monospace'
                  }}>
                    🏧 STATE BANK MOCK ATM KIOSK
                  </div>

                  {/* ATM SCREEN */}
                  <div style={{
                    backgroundColor: '#0f172a',
                    border: '4px solid #1e293b',
                    borderRadius: '12px',
                    padding: '20px',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minHeight: '220px'
                  }}>
                    {/* Screen 1: Insert Card */}
                    {simState === 1 && (
                      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                        <span style={{ fontSize: '14px', color: 'var(--neutral-300)' }}>Please insert your debit card</span>
                        <div style={{
                          width: '80px',
                          height: '50px',
                          borderRadius: '6px',
                          backgroundColor: 'var(--secondary)',
                          border: '2px solid rgba(255,255,255,0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                          paddingRight: '10px',
                          fontWeight: 700,
                          fontSize: '10px',
                          animation: 'pulse 1.5s infinite'
                        }}>
                          💳 CARD
                        </div>
                        <button 
                          onClick={() => setSimState(2)}
                          className="btn-primary" 
                          style={{ padding: '8px 20px', fontSize: '13px' }}
                        >
                          Insert Card
                        </button>
                      </div>
                    )}

                    {/* Screen 2: Choose Language */}
                    {simState === 2 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                        <span style={{ fontSize: '14px', color: 'var(--neutral-300)', textAlign: 'center' }}>Select Language / भाषा चुनें</span>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', width: '100%' }}>
                          <button 
                            onClick={() => setSimState(3)}
                            style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontWeight: 600 }}
                          >
                            ENGLISH
                          </button>
                          <button 
                            onClick={() => setSimState(3)}
                            style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontWeight: 600 }}
                          >
                            हिंदी
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Screen 3: Enter PIN */}
                    {simState === 3 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                        <span style={{ fontSize: '13px', color: 'var(--neutral-300)', textAlign: 'center' }}>Please Enter Your secret 4-Digit ATM PIN</span>
                        <p style={{ fontSize: '10px', color: 'var(--neutral-500)' }}>Hint: Type <strong>1234</strong> on keypad</p>
                        
                        <div style={{ display: 'flex', gap: '10px', margin: '8px 0' }}>
                          {[...Array(4)].map((_, i) => (
                            <div 
                              key={i} 
                              style={{
                                width: '14px',
                                height: '14px',
                                borderRadius: '50%',
                                backgroundColor: pinValue.length > i ? 'white' : 'transparent',
                                border: '2px solid white'
                              }}
                            />
                          ))}
                        </div>

                        {/* PIN entry keyboard simulator */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', maxWidth: '180px' }}>
                          {[1,2,3,4,5,6,7,8,9, 0].map(n => (
                            <button
                              key={n}
                              onClick={() => {
                                if (pinValue.length < 4) {
                                  const newVal = pinValue + n;
                                  setPinValue(newVal);
                                  if (newVal === '1234') {
                                    setTimeout(() => {
                                      setSimState(4);
                                      setPinValue('');
                                      setErrorMessage('');
                                    }, 400);
                                  } else if (newVal.length === 4) {
                                    setErrorMessage('Invalid PIN. Clear and try 1234.');
                                  }
                                }
                              }}
                              style={{ padding: '6px', borderRadius: '4px', border: 'none', backgroundColor: '#334155', color: 'white', cursor: 'pointer' }}
                            >
                              {n}
                            </button>
                          ))}
                          <button 
                            onClick={() => { setPinValue(''); setErrorMessage(''); }}
                            style={{ gridColumn: 'span 2', padding: '6px', borderRadius: '4px', border: 'none', backgroundColor: 'var(--danger)', color: 'white', cursor: 'pointer', fontSize: '11px', fontWeight: 600 }}
                          >
                            Clear
                          </button>
                        </div>
                        {errorMessage && <span style={{ color: 'var(--danger)', fontSize: '11px' }}>{errorMessage}</span>}
                      </div>
                    )}

                    {/* Screen 4: Transaction Options */}
                    {simState === 4 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <span style={{ fontSize: '13px', color: 'var(--neutral-300)', textAlign: 'center', marginBottom: '8px' }}>Select Transaction Option</span>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          <button 
                            onClick={() => setSimState(5)}
                            style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '12px' }}
                          >
                            💸 Cash Withdrawal
                          </button>
                          <button 
                            onClick={() => setErrorMessage('Select "Cash Withdrawal"')}
                            style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--neutral-400)', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                          >
                            📄 Balance Enquiry
                          </button>
                        </div>
                        {errorMessage && <span style={{ color: 'var(--danger)', fontSize: '11px', textAlign: 'center' }}>{errorMessage}</span>}
                      </div>
                    )}

                    {/* Screen 5: Enter Amount */}
                    {simState === 5 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                        <span style={{ fontSize: '13px', color: 'var(--neutral-300)' }}>Enter amount in multiples of ₹100 / ₹500</span>
                        <p style={{ fontSize: '11px', color: 'var(--neutral-400)' }}>Hint: Type <strong>2000</strong></p>
                        
                        <input 
                          type="number" 
                          value={amountInput}
                          onChange={(e) => { setAmountInput(e.target.value); setErrorMessage(''); }}
                          placeholder="₹ Enter Amount"
                          style={{
                            width: '80%',
                            padding: '10px',
                            borderRadius: '8px',
                            border: '1px solid #475569',
                            backgroundColor: '#0f172a',
                            color: 'white',
                            textAlign: 'center',
                            fontSize: '18px',
                            fontWeight: 700,
                            outline: 'none'
                          }}
                        />
                        {errorMessage && <span style={{ color: 'var(--danger)', fontSize: '11px' }}>{errorMessage}</span>}

                        <button 
                          onClick={() => {
                            if (amountInput === '2000') {
                              handleSimComplete();
                            } else {
                              setErrorMessage('Please type exactly 2000.');
                            }
                          }}
                          className="btn-primary" 
                          style={{ padding: '8px 24px', fontSize: '13px' }}
                        >
                          Confirm Cash
                        </button>
                      </div>
                    )}

                  </div>

                  {/* ATM Slot visual indicator */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderTop: '2px solid #334155' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
                      <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--neutral-800)', borderRadius: '2px' }} />
                      <span style={{ fontSize: '8px', color: 'var(--neutral-300)' }}>Card Slot</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
                      <div style={{ width: '80px', height: '8px', backgroundColor: 'var(--neutral-800)', borderRadius: '2px' }} />
                      <span style={{ fontSize: '8px', color: 'var(--neutral-300)' }}>Cash Dispenser</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCAM CALL SIMULATOR */}
            {activeSim.id === 'scam-call' && simState > 0 && simState < 99 && (
              <div style={{ width: '100%', maxWidth: '320px' }}>
                <div style={{
                  backgroundColor: '#1e293b',
                  borderRadius: '24px',
                  border: '8px solid #334155',
                  padding: '24px',
                  minHeight: '380px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  boxShadow: 'var(--shadow-xl)'
                }}>
                  {/* Phone Incoming Header */}
                  <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '10px', color: 'var(--neutral-400)', textTransform: 'uppercase', letterSpacing: '1px' }}>Incoming Call</span>
                    <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'white' }}>+91 98472-88192</h3>
                    <span style={{ fontSize: '11px', color: 'var(--danger)', fontWeight: 600 }}>🚫 Suspected Spam / Bank Manager</span>
                  </div>

                  {/* Phone Screen body */}
                  <div style={{
                    flex: 1,
                    backgroundColor: '#0f172a',
                    borderRadius: '16px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: '12px',
                    border: '1.5px solid var(--neutral-800)'
                  }}>
                    {/* Ringing / Answer Call */}
                    {simState === 1 && (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                        <div style={{
                          width: '60px',
                          height: '60px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255,255,255,0.02)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          animation: 'pulse 1.2s infinite'
                        }}>
                          📞
                        </div>
                        <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
                          <button 
                            onClick={() => {
                              handleSimComplete();
                            }}
                            style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: 'var(--danger)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
                          >
                            🔴 Decline Call
                          </button>
                          <button 
                            onClick={() => setSimState(2)}
                            style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: 'var(--success)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
                          >
                            🟢 Answer Call
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Conversation dialogue */}
                    {simState === 2 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          padding: '12px',
                          borderRadius: '10px',
                          fontSize: '13px',
                          lineHeight: '1.4',
                          borderLeft: '4px solid var(--danger)'
                        }}>
                          <strong>Caller:</strong> "Hello! This is SBI bank manager. Your account has a security hold. I sent an OTP to your phone. Tell me the OTP immediately to verify your identity or I will freeze your account now!"
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <button
                            onClick={() => {
                              setScamOptionSelected(1);
                              setScamFeedback("INCORRECT: Never share OTPs over phone call. Legitimate banks will never ask you for an OTP or passwords to keep accounts open.");
                            }}
                            style={{
                              padding: '10px',
                              borderRadius: '8px',
                              backgroundColor: scamOptionSelected === 1 ? 'var(--danger-light)' : 'rgba(255,255,255,0.03)',
                              color: scamOptionSelected === 1 ? 'var(--danger)' : 'white',
                              border: '1px solid rgba(255,255,255,0.1)',
                              fontSize: '12px',
                              textAlign: 'left',
                              cursor: 'pointer'
                            }}
                          >
                            Option 1: Tell the caller the OTP so your account stays safe.
                          </button>
                          <button
                            onClick={() => {
                              setScamOptionSelected(2);
                              setScamFeedback("CORRECT! You should refuse to share the OTP immediately. Hang up the call.");
                            }}
                            style={{
                              padding: '10px',
                              borderRadius: '8px',
                              backgroundColor: scamOptionSelected === 2 ? 'var(--success-light)' : 'rgba(255,255,255,0.03)',
                              color: scamOptionSelected === 2 ? 'var(--success)' : 'white',
                              border: '1px solid rgba(255,255,255,0.1)',
                              fontSize: '12px',
                              textAlign: 'left',
                              cursor: 'pointer'
                            }}
                          >
                            Option 2: Say 'I will not share any OTP' and hang up.
                          </button>
                        </div>

                        {scamFeedback && (
                          <div style={{
                            fontSize: '12px',
                            color: scamOptionSelected === 2 ? 'var(--success)' : 'var(--danger)',
                            fontWeight: 600,
                            lineHeight: 1.4,
                            marginTop: '4px'
                          }}>
                            {scamFeedback}
                          </div>
                        )}

                        {scamOptionSelected === 2 && (
                          <button 
                            onClick={handleSimComplete}
                            className="btn-primary" 
                            style={{ alignSelf: 'center', marginTop: '10px' }}
                          >
                            Complete Challenge
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* FAKE APP DETECTOR */}
            {activeSim.id === 'fake-app' && simState > 0 && simState < 99 && (
              <div style={{ width: '100%', maxWidth: '480px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '16px', color: 'white' }}>Identify the REAL App Store application</h3>
                    <p style={{ fontSize: '12px', color: 'var(--neutral-400)', marginTop: '2px' }}>
                      Inspect the developer name, ratings, and download counts below.
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', flexDirection: 'column' }}>
                    
                    {/* APP 1 (FAKE) */}
                    <div style={{
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#e2e8f0', color: '#1e293b', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontWeight: 800 }}>B</div>
                        <div>
                          <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Bharat Bank Quick Login</h4>
                          <span style={{ fontSize: '11px', color: 'var(--neutral-400)', display: 'block' }}>Dev: <strong>FastApps Solutions</strong></span>
                          <span style={{ fontSize: '11px', color: 'var(--neutral-400)' }}>Downloads: <strong>5,000+</strong> | Rating: <strong>2.8⭐</strong></span>
                        </div>
                      </div>
                      <button 
                        onClick={() => alert("Incorrect! Look at developer: 'FastApps Solutions' and low downloads (5,000+). Real banking apps are published by the official bank and have millions of downloads.")}
                        style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--neutral-800)', color: 'white', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Install
                      </button>
                    </div>

                    {/* APP 2 (REAL) */}
                    <div style={{
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontWeight: 800 }}>B</div>
                        <div>
                          <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Bharat Bank Official App</h4>
                          <span style={{ fontSize: '11px', color: 'var(--neutral-400)', display: 'block' }}>Dev: <strong>Bharat Bank Limited </strong> ✅</span>
                          <span style={{ fontSize: '11px', color: 'var(--neutral-400)' }}>Downloads: <strong>10 Million+</strong> | Rating: <strong>4.6⭐</strong></span>
                        </div>
                      </div>
                      <button 
                        onClick={handleSimComplete}
                        style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--primary)', color: 'white', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }}
                      >
                        Install
                      </button>
                    </div>

                    {/* APP 3 (FAKE) */}
                    <div style={{
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#ffd700', color: '#1e293b', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontWeight: 800 }}>B</div>
                        <div>
                          <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Bharat Bank Helper & Rewards</h4>
                          <span style={{ fontSize: '11px', color: 'var(--neutral-400)', display: 'block' }}>Dev: <strong>DevGamer99</strong></span>
                          <span style={{ fontSize: '11px', color: 'var(--neutral-400)' }}>Downloads: <strong>50,000+</strong> | Rating: <strong>3.1⭐</strong></span>
                        </div>
                      </div>
                      <button 
                        onClick={() => alert("Incorrect! Look at developer: 'DevGamer99'. This is an independent game/rewards developer, not the bank. Installing this could steal your passwords.")}
                        style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--neutral-800)', color: 'white', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Install
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
