import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Custom SVG Icons
const WaveIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M2 6c.6.5 1.2 1 2.5 1C6 7 7 5 9 5c2 0 3 2 4.5 2 1.3 0 1.9-.5 2.5-1" />
    <path d="M2 12c.6.5 1.2 1 2.5 1 1.5 0 2.5-2 4.5-2 2 0 3 2 4.5 2 1.3 0 1.9-.5 2.5-1" />
    <path d="M2 18c.6.5 1.2 1 2.5 1 1.5 0 2.5-2 4.5-2 2 0 3 2 4.5 2 1.3 0 1.9-.5 2.5-1" />
  </svg>
);

const WeatherIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M12 2v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="M20 12h2" />
    <path d="m19.07 4.93-1.41 1.41" />
    <path d="M15.9 10.1A5 5 0 0 0 6 12a3 3 0 0 0 1 5.9h11.1a4 4 0 0 0 3.9-3.9 4 4 0 0 0-4-3.9z" />
  </svg>
);

const IslandIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M2 20c4-1 8-1 12 0 3 0.8 6 0.8 8 0" />
    <path d="M12 20c-1-3-1-6 1-9" />
    <path d="M13 11c1.5-1.5 3.5-1 4.5.5" />
    <path d="M13 11c.5-2 2-3 4-2" />
    <path d="M13 11c-1.5-1.5-3.5-1-4.5.5" />
    <path d="M13 11c-.5-2-2-3-4-2" />
    <path d="M13 11c.5 1.5.5 3.5-1 4.5" />
  </svg>
);

const LeafIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2z" />
    <path d="M9 22v-4" />
  </svg>
);

const BotIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);

const LightbulbIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .5 2.5 1.5 3.5.7.8 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

const quickPrompts = [
  { text: 'Apa itu Hajat Laut?', icon: 'wave' },
  { text: 'Bagaimana nelayan membaca cuaca?', icon: 'weather' },
  { text: 'Apa tradisi masyarakat Bajo?', icon: 'island' },
  { text: 'Apa manfaat mangrove bagi pesisir?', icon: 'leaf' },
];

const renderPromptIcon = (iconName, size = 16, color = '#67E8F9') => {
  switch (iconName) {
    case 'wave':
      return <WaveIcon size={size} color={color} />;
    case 'weather':
      return <WeatherIcon size={size} color={color} />;
    case 'island':
      return <IslandIcon size={size} color={color} />;
    case 'leaf':
      return <LeafIcon size={size} color={color} />;
    default:
      return null;
  }
};

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Halo! Saya Ocean AI Assistant. Saya siap membantu Anda mempelajari tradisi, pengetahuan lokal nelayan, konservasi laut, dan kearifan bahari Indonesia. Ada yang ingin Anda tanyakan?',
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getAIResponse = (query) => {
    const q = query.toLowerCase();
    if (q.includes('hajat laut')) {
      return {
        text: '**Hajat Laut** (atau Sedekah Bumi Pesisir) merupakan ritual upacara syukuran masyarakat nelayan (terkenal di Pangandaran dan pantai selatan Jawa) sebagai bentuk terima kasih kepada Tuhan atas hasil laut melimpah. Ritual ini melibatkan pelarungan sesaji ke laut, doa bersama, pertunjukan seni tradisional, dan makan bersama seluruh desa nelayan.',
        link: '/library',
        linkLabel: 'Pelajari selengkapnya di Knowledge Library',
      };
    }
    if (q.includes('cuaca') || q.includes('angin') || q.includes('awan')) {
      return {
        text: '**Membaca Cuaca Tradisional**: Nelayan Nusantara menggunakan tanda-tanda alam untuk navigasi dan keselamatan:\n1. **Awan**: Jika awan kumulus menumpuk tinggi di ufuk barat saat sore, badai biasanya mendekat.\n2. **Burung**: Jika sekelompok burung laut terbang rendah menuju daratan, menandakan gelombang tinggi akan datang.\n3. **Bintang**: Menggunakan konstelasi bintang *Orion* (Bintang Waluku) sebagai petunjuk musim melaut.',
        link: '/library',
        linkLabel: 'Lihat artikel Navigasi Nelayan di Library',
      };
    }
    if (q.includes('bajo') || q.includes('suku laut')) {
      return {
        text: '**Suku Bajo (Bajo Guardian)** dikenal sebagai pengembara laut legendaris Nusantara. Suku Bajo menetap di rumah panggung di atas air laut dangkal dan memiliki kemampuan menyelam bebas yang luar biasa (hingga kedalaman puluhan meter tanpa tabung). Mereka memegang tradisi pelestarian terumbu karang lewat aturan adat larangan menangkap ikan berlebih.',
        link: '/map',
        linkLabel: 'Lihat peta persebaran Suku Bajo di Interactive Map',
      };
    }
    if (q.includes('mangrove') || q.includes('bakau')) {
      return {
        text: '**Manfaat Hutan Mangrove**:\n- **Perlindungan Pantai**: Akar tunjang mangrove memecah energi gelombang tsunami dan mencegah abrasi tanah.\n- **Spawning Ground**: Menjadi habitat asri pemijahan udang, kepiting, dan ikan karang.\n- **Carbon Sink**: Hutan bakau dapat menyimpan karbon organik 4-10 kali lipat dibanding hutan tropis biasa.',
        link: '/volunteer',
        linkLabel: 'Ikuti Program Penanaman Mangrove di halaman Volunteer',
      };
    }
    return {
      text: `Saya telah menganalisis pertanyaan Anda mengenai "${query}". Informasi ini terhubung dengan database lokal Ocean Legacy Bank. \n\nSilakan cek modul **Knowledge Library** atau **Interactive Map** kami untuk artikel komprehensif, cerita rakyat asli, dan wawancara nelayan dari wilayah tersebut.`,
      link: '/library',
      linkLabel: 'Jelajahi Knowledge Library',
    };
  };

  const handleSend = (textToSend) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    // User message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    // Simulate response delay
    setTimeout(() => {
      const response = getAIResponse(query);
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: response.text,
        link: response.link,
        linkLabel: response.linkLabel,
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div
      style={{
        paddingTop: '70px',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0A1628 0%, #0D2E4E 40%, #0B4F6C 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header Section */}
      <section
        style={{
          background: 'rgba(255, 255, 255, 0.03)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '2rem 1.5rem',
          textAlign: 'center',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(6, 182, 212, 0.15)',
              border: '1px solid rgba(6, 182, 212, 0.3)',
              borderRadius: '9999px',
              padding: '0.35rem 1rem',
              marginBottom: '1rem',
            }}
          >
            <BotIcon size={14} color="#67E8F9" />
            <span style={{ color: '#67E8F9', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em' }}>
              INTELLIGENT KNOWLEDGE CHATBOT
            </span>
          </div>
          <h1 className="serif" style={{ color: 'white', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.5rem' }}>
            Ocean AI Assistant
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '0.95rem' }}>
            Tanyakan segala hal mengenai budaya pesisir, teknik melaut tradisional, dongeng bahari, hingga konservasi maritim Nusantara.
          </p>
        </div>
      </section>

      {/* Chat Area */}
      <section style={{ flexGrow: 1, padding: '2rem 1.5rem', display: 'flex', justifyContent: 'center' }}>
        <div className="container" style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Main Chat Box */}
          <div
            className="glass-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              height: '550px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-ocean)',
              borderRadius: 'var(--radius-xl)',
            }}
          >
            {/* Header info */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '1rem 1.5rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: '#22C55E',
                    boxShadow: '0 0 10px #22C55E',
                  }}
                />
                <span style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>Ocean AI Assistant</span>
              </div>
              <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem' }}>
                Online • OLB Knowledge Base
              </span>
            </div>

            {/* Message History */}
            <div
              style={{
                flexGrow: 1,
                padding: '1.5rem',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    width: '100%',
                  }}
                >
                  <div
                    style={{
                      maxWidth: '75%',
                      background: msg.sender === 'user' ? 'rgba(6, 182, 212, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                      border: msg.sender === 'user' ? '1px solid rgba(6, 182, 212, 0.4)' : '1px solid rgba(255,255,255,0.12)',
                      padding: '1rem 1.25rem',
                      borderRadius:
                        msg.sender === 'user'
                          ? '1.25rem 1.25rem 0.25rem 1.25rem'
                          : '1.25rem 1.25rem 1.25rem 0.25rem',
                      color: 'white',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    <p style={{ fontSize: '0.925rem', whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                      {msg.text}
                    </p>
                    {msg.link && (
                      <Link
                        to={msg.link}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          marginTop: '0.75rem',
                          color: '#67E8F9',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          textDecoration: 'none',
                          borderBottom: '1px dashed #67E8F9',
                        }}
                      >
                        {msg.linkLabel} →
                      </Link>
                    )}
                    <span
                      style={{
                        display: 'block',
                        textAlign: 'right',
                        fontSize: '0.7rem',
                        color: 'rgba(255,255,255,0.4)',
                        marginTop: '0.5rem',
                      }}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      padding: '0.75rem 1.25rem',
                      borderRadius: '1.25rem 1.25rem 1.25rem 0.25rem',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', display: 'inline-block', animation: 'blink 1.4s infinite both' }} />
                    <span className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', display: 'inline-block', animation: 'blink 1.4s infinite both 0.2s' }} />
                    <span className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', display: 'inline-block', animation: 'blink 1.4s infinite both 0.4s' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              style={{
                background: 'rgba(0, 0, 0, 0.2)',
                padding: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                gap: '0.75rem',
              }}
            >
              <input
                type="text"
                placeholder="Tanyakan sesuatu..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                style={{
                  flexGrow: 1,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 1.25rem',
                  color: 'white',
                  fontSize: '0.925rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{ borderRadius: 'var(--radius-md)', padding: '0.75rem 1.5rem' }}
              >
                Send
              </button>
            </form>
          </div>

          {/* Quick Prompts */}
          <div>
            <h3 style={{ color: 'white', fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LightbulbIcon size={18} color="#F59E0B" /> Pertanyaan Populer:
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt.text}
                  onClick={() => handleSend(prompt.text)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '9999px',
                    padding: '0.6rem 1.2rem',
                    color: 'white',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'var(--transition)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(6, 182, 212, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  {renderPromptIcon(prompt.icon)}
                  <span>{prompt.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded CSS animation for dot blinking */}
      <style>{`
        @keyframes blink {
          0% { opacity: .2; }
          20% { opacity: 1; }
          100% { opacity: .2; }
        }
      `}</style>
    </div>
  );
}
