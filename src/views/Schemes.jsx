import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Search, Landmark, Calculator, ArrowRight, CheckCircle2, FileText, ChevronRight, Sparkles } from 'lucide-react';

const schemesData = [
  {
    id: "1",
    name: { en: "PM Kisan Samman Nidhi", hi: "पीएम किसान सम्मान निधि" },
    description: { en: "Income support scheme for farmers providing ₹6000 per year in three installments.", hi: "किसानों के लिए आय सहायता योजना जो ₹6000 प्रति वर्ष तीन किस्तों में देती है।" },
    ministry: "Ministry of Agriculture & Farmers Welfare",
    category: "agriculture",
    eligibility: { en: ["Must be a farmer", "Must own cultivable land", "Have valid land records"], hi: ["किसान होना चाहिए", "कृषि योग्य भूमि का मालिक होना चाहिए", "वैध भूमि रिकॉर्ड होना चाहिए"] },
    benefits: { en: ["₹2000 every 4 months", "Direct transfer to bank account", "No middleman interference"], hi: ["₹2000 प्रत्येक 4 महीने में", "सीधे बैंक खाते में ट्रांसफर", "कोई बिचौलिया हस्तक्षेप नहीं"] },
    documentsRequired: { en: ["Aadhaar Card", "Land holding records", "Bank passbook", "Passport Photo"], hi: ["आधार कार्ड", "भूमि रिकॉर्ड", "बैंक पासबुक", "पासपोर्ट फोटो"] },
    applicationProcess: { en: ["Visit PM Kisan portal (pmkisan.gov.in)", "Register with Aadhaar", "Link bank account details", "Submit land records for verification", "Receive local Gram Panchayat approval"], hi: ["पीएम किसान पोर्टल (pmkisan.gov.in) पर जाएं", "आधार के साथ पंजीकरण करें", "बैंक खाता विवरण लिंक करें", "सत्यापन के लिए भूमि रिकॉर्ड जमा करें", "स्थानीय ग्राम पंचायत की मंजूरी प्राप्त करें"] },
    officialUrl: "https://pmkisan.gov.in"
  },
  {
    id: "2",
    name: { en: "Sukanya Samriddhi Yojana", hi: "सुकन्या समृद्धि योजना" },
    description: { en: "Savings scheme for girl child with high interest rate and tax benefits.", hi: "बेटी के लिए बचत योजना जिसमें उच्च ब्याज दर और कर लाभ है।" },
    ministry: "Ministry of Finance",
    category: "women",
    eligibility: { en: ["Girl child must be below 10 years old", "Indian citizen", "One account per girl child (max 2 per family)"], hi: ["लड़की की उम्र 10 वर्ष से कम होनी चाहिए", "भारतीय नागरिक", "प्रति बालिका एक खाता (प्रति परिवार अधिकतम 2)"] },
    benefits: { en: ["High interest rate (8.2%)", "Tax deduction under Section 80C", "Maturity payment after 21 years"], hi: ["उच्च ब्याज दर (8.2%)", "धारा 80C के तहत कर कटौती", "21 वर्ष के बाद परिपक्वता भुगतान"] },
    documentsRequired: { en: ["Girl child's birth certificate", "Parent's ID proof (Aadhaar/PAN)", "Address Proof", "Passport Photos"], hi: ["बालिका का जन्म प्रमाण पत्र", "माता-पिता का पहचान प्रमाण (आधार/पैन)", "पता प्रमाण", "पासपोर्ट फोटो"] },
    applicationProcess: { en: ["Visit nearest Post Office or bank branch", "Ask for SSY application form", "Submit copies of birth certificate and parent details", "Deposit minimum opening balance (₹250)"], hi: ["निकटतम डाकघर या बैंक शाखा पर जाएं", "एसएसवाई आवेदन पत्र मांगें", "जन्म प्रमाण पत्र और माता-पिता के विवरण की प्रतियां जमा करें", "न्यूनतम खाता खोलने की राशि (₹250) जमा करें"] },
    officialUrl: "https://www.india.gov.in/sukanya-samriddhi-yojna"
  },
  {
    id: "3",
    name: { en: "Ayushman Bharat - PMJAY", hi: "आयुष्मान भारत - पीएमजेएवाई" },
    description: { en: "Health insurance scheme providing ₹5 lakh coverage per family per year.", hi: "प्रति परिवार प्रति वर्ष ₹5 लाख कवरेज देने वाली स्वास्थ्य बीमा योजना।" },
    ministry: "Ministry of Health & Family Welfare",
    category: "health",
    eligibility: { en: ["Families with low income", "No family member in government job", "Listed in SECC-2011 social database"], hi: ["कम आय वाले परिवार", "सरकारी नौकरी में कोई परिवार का सदस्य नहीं", "SECC-2011 सामाजिक डेटाबेस में सूचीबद्ध"] },
    benefits: { en: ["₹5 lakh cash-free health cover", "Covers secondary & tertiary hospitalization", "Pre and post hospital expenses included"], hi: ["₹5 लाख का कैश-फ्री हेल्थ कवर", "माध्यमिक और तृतीयक अस्पताल में भर्ती होना शामिल", "अस्पताल में भर्ती होने से पहले और बाद का खर्च शामिल"] },
    documentsRequired: { en: ["Aadhaar Card", "Ration Card (under BPL)", "Income Certificate"], hi: ["आधार कार्ड", "राशन कार्ड (बीपीएल के तहत)", "आय प्रमाण पत्र"] },
    applicationProcess: { en: ["Check eligibility on PMJAY portal (pmjay.gov.in)", "Visit nearest empaneled hospital or Ayushman Center", "Submit Aadhaar & Ration card to get Ayushman Card", "Show Ayushman card at hospital to receive free treatment"], hi: ["पीएमजेएवाई पोर्टल (pmjay.gov.in) पर पात्रता जांचें", "निकटतम पैनलबद्ध अस्पताल या आयुष्मान केंद्र पर जाएं", "आयुष्मान कार्ड प्राप्त करने के लिए आधार और राशन कार्ड जमा करें", "मुफ्त इलाज के लिए अस्पताल में आयुष्मान कार्ड दिखाएं"] },
    officialUrl: "https://pmjay.gov.in"
  },
  {
    id: "4",
    name: { en: "Pradhan Mantri Awas Yojana", hi: "प्रधानमंत्री आवास योजना" },
    description: { en: "Housing subsidy scheme providing subsidized loans for home construction/purchase.", hi: "घर निर्माण/खरीद के लिए सब्सिडी वाले ऋण देने वाली आवास योजना।" },
    ministry: "Ministry of Housing & Urban Affairs",
    category: "housing",
    eligibility: { en: ["Low and middle-income families", "Annual income below ₹18 Lakhs", "No brick (pucca) house in India owned by family"], hi: ["कम और मध्यम आय वाले परिवार", "वार्षिक आय ₹18 लाख से कम", "परिवार के पास भारत में कोई पक्का घर नहीं होना चाहिए"] },
    benefits: { en: ["Interest subsidy up to 6.5% on home loans", "Subsidies up to ₹2.67 Lakhs", "Women ownership encouraged"], hi: ["गृह ऋण पर 6.5% तक ब्याज सब्सिडी", "₹2.67 लाख तक की सब्सिडी", "महिला स्वामित्व को बढ़ावा"] },
    documentsRequired: { en: ["Aadhaar Card", "Income Certificate / Salary Slips", "Property details / Construction plan", "Bank account statements"], hi: ["आधार कार्ड", "आय प्रमाण पत्र / वेतन पर्ची", "संपत्ति विवरण / निर्माण योजना", "बैंक खाता विवरण"] },
    applicationProcess: { en: ["Apply online at PMAY portal or through a commercial bank", "Submit income and property proof documents", "Bank verifies details and sanctions housing loan", "Subsidy is directly credited to your loan account by government"], hi: ["पीएमएवाई पोर्टल पर या किसी वाणिज्यिक बैंक के माध्यम से ऑनलाइन आवेदन करें", "आय और संपत्ति के प्रमाण दस्तावेज जमा करें", "बैंक विवरणों का सत्यापन करता है और आवास ऋण स्वीकृत करता है", "सब्सिडी सरकार द्वारा सीधे आपके ऋण खाते में क्रेडिट की जाती है"] },
    officialUrl: "https://pmaymis.gov.in"
  },
  {
    id: "5",
    name: { en: "MNREGA (Rural Employment)", hi: "मनरेगा (ग्रामीण रोजगार)" },
    description: { en: "Employment guarantee scheme providing 100 days of wage employment to rural adults.", hi: "ग्रामीण वयस्कों को 100 दिनों के मजदूरी रोजगार की गारंटी देने वाली योजना।" },
    ministry: "Ministry of Rural Development",
    category: "employment",
    eligibility: { en: ["Adult member of a rural household", "Willing to perform unskilled manual labour", "Citizen of India"], hi: ["ग्रामीण परिवार का वयस्क सदस्य", "अकुशल शारीरिक श्रम करने का इच्छुक", "भारत का नागरिक"] },
    benefits: { en: ["100 days of guaranteed wage employment", "Minimum daily wage as per state rules", "Work must be provided within 5km of home"], hi: ["100 दिनों का गारंटीकृत मजदूरी रोजगार", "राज्य के नियमों के अनुसार न्यूनतम दैनिक मजदूरी", "घर के 5 किमी के भीतर काम प्रदान किया जाना चाहिए"] },
    documentsRequired: { en: ["Aadhaar Card", "Ration Card", "Bank account details", "Passport size Photos"], hi: ["आधार कार्ड", "राशन कार्ड", "बैंक खाता विवरण", "पासपोर्ट आकार की तस्वीरें"] },
    applicationProcess: { en: ["Submit registration request to local Gram Panchayat", "Gram Panchayat issues a Job Card", "Submit written demand for work", "Get work allotted within 15 days or receive unemployment allowance"], hi: ["स्थानीय ग्राम पंचायत में पंजीकरण अनुरोध जमा करें", "ग्राम पंचायत एक जॉब कार्ड जारी करती है", "काम के लिए लिखित मांग प्रस्तुत करें", "15 दिनों के भीतर काम आवंटित करें या बेरोजगारी भत्ता प्राप्त करें"] },
    officialUrl: "https://nrega.nic.in"
  },
  {
    id: "6",
    name: { en: "National Scholarship Portal", hi: "राष्ट्रीय छात्रवृत्ति पोर्टल" },
    description: { en: "Centralized portal listing government scholarships for minority, SC/ST, and poor students.", hi: "अल्पसंख्यक, एससी/एसटी और गरीब छात्रों के लिए सरकारी छात्रवृत्तियों की सूची वाला पोर्टल।" },
    ministry: "Ministry of Education",
    category: "education",
    eligibility: { en: ["Must be an active student in recognized school/college", "Annual family income under ₹2.5 Lakhs (varies)", "Marksheet of previous final examination matching scholarship rules"], hi: ["मान्यता प्राप्त स्कूल/कॉलेज में सक्रिय छात्र होना चाहिए", "वार्षिक पारिवारिक आय ₹2.5 लाख से कम (परिवर्तनीय)", "पिछली अंतिम परीक्षा की मार्कशीट छात्रवृत्ति नियमों से मेल खाती हो"] },
    benefits: { en: ["Full/partial tuition fee waivers", "Monthly maintenance allowance", "Direct Benefit Transfer (DBT) to student's account"], hi: ["पूर्ण/आंशिक ट्यूशन फीस की माफी", "मासिक रखरखाव भत्ता", "छात्र के खाते में प्रत्यक्ष लाभ हस्तांतरण (DBT)"] },
    documentsRequired: { en: ["Aadhaar Card", "Caste Certificate (if SC/ST/OBC)", "Income Certificate of parents", "Previous year marksheets", "Fee receipts"], hi: ["आधार कार्ड", "जाति प्रमाण पत्र (यदि एससी/एसटी/ओबीसी)", "माता-पिता का आय प्रमाण पत्र", "पिछले वर्ष की मार्कशीट", "फीस रसीद"] },
    applicationProcess: { en: ["Register on NSP portal (scholarships.gov.in)", "Fill student details and select eligible scholarship", "Upload income certificate and marksheets", "School/College verifies application online", "Scholarship disbursed directly to student's bank"], hi: ["एनएसपी पोर्टल (scholarships.gov.in) पर पंजीकरण करें", "छात्र विवरण भरें और पात्र छात्रवृत्ति का चयन करें", "आय प्रमाण पत्र और मार्कशीट अपलोड करें", "स्कूल/कॉलेज ऑनलाइन आवेदन सत्यापित करता है", "छात्रवृत्ति सीधे छात्र के बैंक खाते में वितरित की जाती है"] },
    officialUrl: "https://scholarships.gov.in"
  }
];

export default function Schemes() {
  const { language, t, getLocalizedText } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedScheme, setSelectedScheme] = useState(null);
  
  // Eligibility Calculator State
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [income, setIncome] = useState('');
  const [occupation, setOccupation] = useState('Others');
  const [caste, setCaste] = useState('General');
  const [eligibleSchemes, setEligibleSchemes] = useState(null);

  const categories = [
    { id: 'agriculture', en: 'Agriculture', hi: 'कृषि' },
    { id: 'women', en: 'Women & Girls', hi: 'महिलाएं और लड़कियां' },
    { id: 'health', en: 'Health & Welfare', hi: 'स्वास्थ्य और कल्याण' },
    { id: 'housing', en: 'Housing', hi: 'आवास' },
    { id: 'employment', en: 'Employment', hi: 'रोजगार' },
    { id: 'education', en: 'Education', hi: 'शिक्षा' }
  ];

  const filteredSchemes = schemesData.filter(scheme => {
    const matchesSearch = scheme.name.en.toLowerCase().includes(search.toLowerCase()) || 
                          scheme.name.hi.includes(search) || 
                          scheme.description.en.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !activeCategory || scheme.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const checkEligibility = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age) || 0;
    const incomeNum = parseInt(income) || 0;

    const matches = schemesData.filter(scheme => {
      if (scheme.id === '1') { // PM Kisan
        return occupation === 'Farmer';
      }
      if (scheme.id === '2') { // Sukanya Samriddhi
        return gender === 'Female' && ageNum <= 10;
      }
      if (scheme.id === '3') { // Ayushman Bharat
        return incomeNum <= 150000;
      }
      if (scheme.id === '4') { // PMAY
        return incomeNum <= 600000;
      }
      if (scheme.id === '5') { // MNREGA
        return occupation === 'Rural Laborer';
      }
      if (scheme.id === '6') { // NSP Scholarship
        return occupation === 'Student' && (caste !== 'General' || incomeNum <= 250000);
      }
      return false;
    });

    setEligibleSchemes(matches);
  };

  return (
    <div className="content-wrapper animate-fade-in">
      
      {!selectedScheme ? (
        /* Grid and Calculator layout */
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }} className="schemes-layout">
          
          {/* Left Column: Schemes List */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', color: 'var(--neutral-900)' }}>
                {t('schemes.title')}
              </h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
                Search and explore details of key central government welfare schemes.
              </p>
            </div>

            {/* Search Box */}
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Search size={20} />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={language === 'hi' ? 'योजना खोजें...' : 'Search for government schemes...'}
                className="form-input"
                style={{ paddingLeft: '48px', height: '48px', borderRadius: '12px' }}
              />
            </div>

            {/* Categories filters */}
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '20px' }}>
              <button
                onClick={() => setActiveCategory(null)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: '1px solid var(--neutral-200)',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  backgroundColor: activeCategory === null ? 'var(--neutral-900)' : 'white',
                  color: activeCategory === null ? 'white' : 'var(--text-secondary)',
                  whiteSpace: 'nowrap'
                }}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: '1.5px solid var(--neutral-200)',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    backgroundColor: activeCategory === cat.id ? 'var(--neutral-900)' : 'white',
                    color: activeCategory === cat.id ? 'white' : 'var(--text-secondary)',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {language === 'hi' ? cat.hi : cat.en}
                </button>
              ))}
            </div>

            {/* Grid of Schemes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {filteredSchemes.map(scheme => (
                <div 
                  key={scheme.id}
                  className="premium-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    borderLeft: '5px solid var(--primary)'
                  }}
                >
                  <div>
                    <span className="badge badge-primary" style={{ textTransform: 'uppercase', fontSize: '10px', marginBottom: '6px' }}>
                      {scheme.category}
                    </span>
                    <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{getLocalizedText(scheme.name)}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {getLocalizedText(scheme.description)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      📝 {scheme.documentsRequired.en.length} documents needed
                    </span>
                    <button 
                      onClick={() => { setSelectedScheme(scheme); window.scrollTo(0,0); }}
                      className="btn-outline"
                      style={{ padding: '6px 16px', fontSize: '13px' }}
                    >
                      <span>View Details</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {filteredSchemes.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No government schemes found matching your search.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Scheme Eligibility Calculator */}
          <div>
            <div className="premium-card" style={{ border: '2px solid rgba(0, 167, 111, 0.15)', backgroundColor: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Calculator size={22} style={{ color: 'var(--primary)' }} />
                <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Eligibility Matcher</h3>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.4 }}>
                Enter your profile below to find central schemes you might be eligible for instantly.
              </p>

              <form onSubmit={checkEligibility} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Age (उम्र)</label>
                  <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 8" className="form-input" style={{ padding: '8px 12px', fontSize: '13px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Gender (लिंग)</label>
                  <select value={gender} onChange={(e) => setGender(e.target.value)} className="form-input" style={{ padding: '8px 12px', fontSize: '13px' }}>
                    <option value="Male">Male (पुरुष)</option>
                    <option value="Female">Female (महिला)</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Annual Income (पारिवारिक आय)</label>
                  <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="₹ per year" className="form-input" style={{ padding: '8px 12px', fontSize: '13px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Occupation (व्यवसाय)</label>
                  <select value={occupation} onChange={(e) => setOccupation(e.target.value)} className="form-input" style={{ padding: '8px 12px', fontSize: '13px' }}>
                    <option value="Farmer">Farmer (किसान)</option>
                    <option value="Student">Student (छात्र)</option>
                    <option value="Rural Laborer">Rural Unskilled Laborer (ग्रामीण मजदूर)</option>
                    <option value="Others">Others / Professional (अन्य)</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Caste Category (जाति श्रेणी)</label>
                  <select value={caste} onChange={(e) => setCaste(e.target.value)} className="form-input" style={{ padding: '8px 12px', fontSize: '13px' }}>
                    <option value="General">General (सामान्य)</option>
                    <option value="OBC">OBC (अन्य पिछड़ा वर्ग)</option>
                    <option value="SC">SC (अनुसूचित जाति)</option>
                    <option value="ST">ST (अनुसूचित जनजाति)</option>
                  </select>
                </div>

                <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '8px', padding: '10px' }}>
                  <Sparkles size={16} />
                  <span>Check Eligibility</span>
                </button>
              </form>

              {/* Match Output */}
              {eligibleSchemes && (
                <div style={{ marginTop: '20px', borderTop: '1px solid var(--neutral-100)', paddingTop: '16px' }}>
                  <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>
                    Matches ({eligibleSchemes.length})
                  </h4>
                  {eligibleSchemes.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {eligibleSchemes.map(s => (
                        <div 
                          key={s.id}
                          onClick={() => setSelectedScheme(s)}
                          style={{
                            padding: '8px 12px',
                            backgroundColor: 'var(--primary-light)',
                            borderRadius: '8px',
                            border: '1px solid rgba(0, 167, 111, 0.1)',
                            fontSize: '12px',
                            fontWeight: 600,
                            color: 'var(--primary-hover)',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}
                        >
                          <span>{s.name[language]}</span>
                          <ChevronRight size={14} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      No direct scheme matches found for this profile.
                    </span>
                  )}
                </div>
              )}

            </div>
          </div>

        </div>
      ) : (
        /* Detailed Scheme Panel */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
          
          <div className="premium-card">
            <button 
              onClick={() => setSelectedScheme(null)}
              className="btn-outline"
              style={{ padding: '6px 12px', fontSize: '12px', marginBottom: '16px' }}
            >
              ← Back to Schemes
            </button>

            <span className="badge badge-primary" style={{ textTransform: 'uppercase', marginBottom: '8px' }}>
              {selectedScheme.category}
            </span>
            <h1 style={{ fontSize: '28px', fontFamily: 'var(--font-heading)' }}>
              {getLocalizedText(selectedScheme.name)}
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {selectedScheme.ministry}
            </p>
            <p style={{ fontSize: '15px', color: 'var(--text-primary)', marginTop: '16px', lineHeight: 1.6 }}>
              {getLocalizedText(selectedScheme.description)}
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="premium-card">
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>Key Benefits</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {getLocalizedText(selectedScheme.benefits).map((b, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <CheckCircle2 size={18} style={{ color: 'var(--success)' }} />
                  <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Eligibility Rules */}
          <div className="premium-card">
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>Who is Eligible?</h3>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {getLocalizedText(selectedScheme.eligibility).map((e, idx) => (
                <li key={idx} style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{e}</li>
              ))}
            </ul>
          </div>

          {/* Documents checklist */}
          <div className="premium-card" style={{ borderLeft: '6px solid var(--warning)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={20} style={{ color: 'var(--warning)' }} />
              <span>Documents Required Checklist</span>
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }} className="grid-cols-2">
              {getLocalizedText(selectedScheme.documentsRequired).map((doc, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  padding: '10px 14px',
                  backgroundColor: 'var(--neutral-50)',
                  border: '1px solid var(--neutral-100)',
                  borderRadius: '8px'
                }}>
                  <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step by step application process */}
          <div className="premium-card" style={{ borderLeft: '6px solid var(--secondary)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>Step-by-Step Application Process</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {getLocalizedText(selectedScheme.applicationProcess).map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--secondary-light)',
                    color: 'var(--secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '14px',
                    flexShrink: 0
                  }}>
                    {idx + 1}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--text-primary)', marginTop: '4px', lineHeight: 1.5 }}>
                    {step}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '30px' }}>
              <a 
                href={selectedScheme.officialUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                Apply on Official Portal
              </a>
            </div>
          </div>

        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .schemes-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
}
