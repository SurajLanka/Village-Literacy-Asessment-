import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, Award, Printer, Download, AwardIcon } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CertificateModal({ isOpen, onClose, userName, courseName, certificateId }) {
  const { language } = useLanguage();
  const printRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Trigger canvas-confetti explosion
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    const printContent = printRef.current.innerHTML;
    const originalContent = document.body.innerHTML;
    
    // Simple printable window approach
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Certificate of Completion - JanSetu</title>
          <style>
            body {
              font-family: 'Inter', sans-serif;
              margin: 0;
              padding: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              background-color: #fff;
            }
            .cert-print-container {
              width: 800px;
              height: 560px;
              padding: 40px;
              border: 15px double #00a76f;
              background-color: #fafdfb;
              box-sizing: border-box;
              text-align: center;
              position: relative;
            }
            .cert-title {
              font-family: 'Outfit', sans-serif;
              font-size: 36px;
              font-weight: 800;
              color: #00a76f;
              margin-bottom: 5px;
            }
            .cert-subtitle {
              font-size: 16px;
              color: #64748b;
              text-transform: uppercase;
              letter-spacing: 2px;
              margin-bottom: 30px;
            }
            .cert-present {
              font-size: 18px;
              font-style: italic;
              color: #475569;
              margin-bottom: 10px;
            }
            .cert-name {
              font-family: 'Outfit', sans-serif;
              font-size: 32px;
              font-weight: 700;
              color: #0f172a;
              border-bottom: 2px solid #e2e8f0;
              display: inline-block;
              padding-bottom: 5px;
              margin-bottom: 20px;
              min-width: 300px;
            }
            .cert-description {
              font-size: 16px;
              color: #475569;
              line-height: 1.6;
              margin-bottom: 40px;
              max-width: 600px;
              margin-left: auto;
              margin-right: auto;
            }
            .cert-footer {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              margin-top: 40px;
              padding: 0 40px;
            }
            .cert-signature-line {
              border-top: 1px solid #cbd5e1;
              width: 150px;
              text-align: center;
              font-size: 12px;
              color: #64748b;
              padding-top: 5px;
            }
            .cert-seal {
              color: #ffab00;
              font-size: 48px;
            }
            .cert-id {
              font-size: 10px;
              color: #94a3b8;
              position: absolute;
              bottom: 15px;
              left: 0;
              right: 0;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <div class="cert-print-container">
            <div class="cert-title">JANSETU INDIA</div>
            <div class="cert-subtitle">Certificate of Digital Literacy</div>
            <div class="cert-present">This is proudly presented to</div>
            <div class="cert-name">${userName || "Digital Citizen"}</div>
            <div class="cert-description">
              for successfully completing the learning simulation and pathway for 
              <strong>${courseName || "General Digital Literacy"}</strong>, 
              demonstrating essential competencies in digital skills, scheme navigation, and online safety.
            </div>
            <div class="cert-footer">
              <div style="text-align: left;">
                <div style="font-weight: 600; color: #0f172a; font-family: 'Outfit';">JanSetu India</div>
                <div class="cert-signature-line" style="margin-top: 5px; text-align: left; width: auto;">Director, Digital Literacy Mission</div>
              </div>
              <div class="cert-seal">🏆</div>
              <div>
                <div style="font-weight: 600; color: #0f172a; font-style: italic;">Verified App</div>
                <div class="cert-signature-line" style="margin-top: 5px;">Verification Authority</div>
              </div>
            </div>
            <div class="cert-id">Certificate ID: ${certificateId || "JS-98471"}</div>
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '850px',
        boxShadow: 'var(--shadow-xl)',
        border: '1px solid var(--neutral-200)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        animation: 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        {/* Modal Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 24px',
          borderBottom: '1px solid var(--neutral-100)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Award style={{ color: 'var(--primary)' }} size={24} />
            <h2 style={{ fontSize: '18px', fontWeight: 700 }}>
              {language === 'hi' ? 'आपका डिजिटल प्रमाणपत्र' : 'Your Digital Certificate'}
            </h2>
          </div>
          <button 
            onClick={onClose}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: 'var(--neutral-500)',
              padding: '4px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content / Certificate Preview */}
        <div style={{
          padding: '30px',
          backgroundColor: 'var(--neutral-50)',
          display: 'flex',
          justifyContent: 'center'
        }}>
          {/* Printable Container Preview */}
          <div 
            ref={printRef}
            style={{
              width: '100%',
              maxWidth: '750px',
              backgroundColor: '#fafdfb',
              border: '10px double var(--primary)',
              borderRadius: '8px',
              padding: '30px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-md)',
              position: 'relative'
            }}
          >
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '28px',
              fontWeight: 800,
              color: 'var(--primary)',
              marginBottom: '2px',
              letterSpacing: '1px'
            }}>JANSETU INDIA</div>
            
            <div style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--neutral-500)',
              textTransform: 'uppercase',
              letterSpacing: '3px',
              marginBottom: '20px'
            }}>
              {language === 'hi' ? 'डिजिटल साक्षरता प्रमाणपत्र' : 'Certificate of Digital Literacy'}
            </div>

            <div style={{
              fontSize: '14px',
              fontStyle: 'italic',
              color: 'var(--neutral-600)',
              marginBottom: '8px'
            }}>
              {language === 'hi' ? 'यह प्रमाणपत्र गर्व के साथ प्रस्तुत किया जाता है' : 'This is proudly presented to'}
            </div>

            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '26px',
              fontWeight: 700,
              color: 'var(--neutral-900)',
              borderBottom: '2px solid var(--neutral-200)',
              display: 'inline-block',
              paddingBottom: '4px',
              marginBottom: '16px',
              minWidth: '240px'
            }}>
              {userName || (language === 'hi' ? 'डिजिटल नागरिक' : 'Digital Citizen')}
            </div>

            <div style={{
              fontSize: '14px',
              color: 'var(--neutral-600)',
              lineHeight: '1.6',
              maxWidth: '520px',
              marginLeft: 'auto',
              marginRight: 'auto',
              marginBottom: '24px'
            }}>
              {language === 'hi' ? (
                <>सफलतापूर्वक <strong>{courseName || "सामान्य डिजिटल साक्षरता"}</strong> के अभ्यास और लर्निंग पाथ को पूरा करने के लिए, जो आवश्यक डिजिटल कौशल, सरकारी योजना पहुंच और ऑनलाइन सुरक्षा को दर्शाता है।</>
              ) : (
                <>for successfully completing the learning simulation and pathway for <strong>{courseName || "General Digital Literacy"}</strong>, demonstrating essential competencies in digital skills, scheme navigation, and online safety.</>
              )}
            </div>

            {/* Certificate Footer */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginTop: '30px',
              padding: '0 20px'
            }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--neutral-800)', fontFamily: 'var(--font-heading)' }}>JanSetu India</div>
                <div style={{
                  borderTop: '1px solid var(--neutral-300)',
                  width: '140px',
                  fontSize: '11px',
                  color: 'var(--neutral-500)',
                  paddingTop: '4px',
                  marginTop: '4px'
                }}>
                  {language === 'hi' ? 'निदेशक, डिजिटल साक्षरता मिशन' : 'Director, Digital Literacy Mission'}
                </div>
              </div>

              <div style={{ fontSize: '32px', color: 'var(--warning)', transform: 'translateY(-5px)' }}>🏆</div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--neutral-800)', fontStyle: 'italic' }}>
                  {language === 'hi' ? 'सत्यापित डिजिटल' : 'Verified App'}
                </div>
                <div style={{
                  borderTop: '1px solid var(--neutral-300)',
                  width: '140px',
                  fontSize: '11px',
                  color: 'var(--neutral-500)',
                  paddingTop: '4px',
                  marginTop: '4px'
                }}>
                  {language === 'hi' ? 'सत्यापन प्राधिकरण' : 'Verification Authority'}
                </div>
              </div>
            </div>

            <div style={{
              fontSize: '9px',
              color: 'var(--neutral-400)',
              position: 'absolute',
              bottom: '10px',
              left: 0,
              right: 0
            }}>
              Certificate ID: {certificateId || "JS-98471"}
            </div>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          padding: '16px 24px',
          borderTop: '1px solid var(--neutral-100)'
        }}>
          <button 
            onClick={onClose}
            className="btn-outline"
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            {language === 'hi' ? 'बंद करें' : 'Close'}
          </button>
          <button 
            onClick={handlePrint}
            className="btn-primary"
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            <Printer size={16} />
            {language === 'hi' ? 'डाउनलोड / प्रिंट' : 'Download / Print'}
          </button>
        </div>
      </div>
    </div>
  );
}
