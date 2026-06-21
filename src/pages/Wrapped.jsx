import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Anchor,
  Waves,
  BookText,
  Compass,
  Flower2,
  Sparkles,
  Sprout,
  Shield,
  Leaf,
  Heart,
  Mic,
  PenTool,
  Shell,
  Zap,
  Activity,
  Award,
  Scale,
  Download,
  Target,
  Music,
  MessageCircle
} from 'lucide-react';

const InstagramIcon = ({ size = 16, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = ({ size = 16, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const archetypeData = {
  navigator: {
    name: 'Bugis Navigator',
    icon: <Anchor size={48} />,
    quote: 'The horizon exists to be explored.',
    longQuote: 'There is no storm strong enough to stop someone who knows where they\'re sailing.',
    strengths: [
      { text: 'Leadership', icon: <Anchor size={14} /> },
      { text: 'Curiosity', icon: <Compass size={14} /> },
      { text: 'Courage', icon: <Zap size={14} /> },
      { text: 'Adaptability', icon: <Waves size={14} /> }
    ],
    heritage: 'Active Heritage Keeper',
    legacy: 'People with the Bugis Navigator archetype are inspired by generations of sailors who explored vast oceans using courage, navigation skills, and determination.',
    gradient: 'linear-gradient(160deg, #041C32 0%, #064663 40%, #0B6E8A 70%, #F4A261 100%)',
    accent: '#06B6D4',
  },
  guardian: {
    name: 'Bajo Guardian',
    icon: <Waves size={48} />,
    quote: 'Protect what gives life.',
    longQuote: 'The sea is not just our home, it is our soul.',
    strengths: [
      { text: 'Loyalty', icon: <Waves size={14} /> },
      { text: 'Protection', icon: <Shield size={14} /> },
      { text: 'Calmness', icon: <Leaf size={14} /> },
      { text: 'Devotion', icon: <Heart size={14} /> }
    ],
    heritage: 'Cultural Legacy',
    legacy: 'The Bajo people, known as Sea Nomads, have lived on the ocean for centuries — protecting marine ecosystems with their deep wisdom.',
    gradient: 'linear-gradient(160deg, #052E16 0%, #14532D 45%, #166534 70%, #22C55E 100%)',
    accent: '#22C55E',
  },
  storyteller: {
    name: 'Mandar Storyteller',
    icon: <BookText size={48} />,
    quote: 'Stories keep memories alive.',
    longQuote: 'Every wave that touches the shore brings a new story to tell.',
    strengths: [
      { text: 'Creativity', icon: <BookText size={14} /> },
      { text: 'Communication', icon: <Mic size={14} /> },
      { text: 'Tradition', icon: <Award size={14} /> },
      { text: 'Memory', icon: <PenTool size={14} /> }
    ],
    heritage: 'Memory Preserver',
    legacy: 'The Mandar community from West Sulawesi preserves extraordinary knowledge through art, oral tradition, and storytelling.',
    gradient: 'linear-gradient(160deg, #2E1065 0%, #4C1D95 45%, #7C3AED 75%, #F4A261 100%)',
    accent: '#A855F7',
  },
  fisherman: {
    name: 'Madura Fisherman',
    icon: <Compass size={48} />,
    quote: 'Every storm teaches a new direction.',
    longQuote: 'The sea tests you, shapes you, and makes you stronger each time.',
    strengths: [
      { text: 'Resilience', icon: <Zap size={14} /> },
      { text: 'Adaptability', icon: <Waves size={14} /> },
      { text: 'Persistence', icon: <Activity size={14} /> },
      { text: 'Strength', icon: <Award size={14} /> }
    ],
    heritage: 'Ocean Legacy Contributor',
    legacy: 'Madura fishermen embody toughness and grit. Facing the open sea daily has shaped them into some of Indonesia\'s most resilient communities.',
    gradient: 'linear-gradient(160deg, #451A03 0%, #78350F 40%, #D97706 70%, #FCD34D 100%)',
    accent: '#F59E0B',
  },
  healer: {
    name: 'Javanese Coastal Healer',
    icon: <Flower2 size={48} />,
    quote: 'Healing begins with understanding.',
    longQuote: 'The ocean heals what land cannot. Listen to the tides, and you will find peace.',
    strengths: [
      { text: 'Empathy', icon: <Heart size={14} /> },
      { text: 'Wisdom', icon: <Award size={14} /> },
      { text: 'Peace', icon: <Leaf size={14} /> },
      { text: 'Balance', icon: <Scale size={14} /> }
    ],
    heritage: 'Active Heritage Keeper',
    legacy: 'Coastal healers of Java blend ancient Javanese philosophy with maritime wisdom — bringing harmony between people, sea, and land.',
    gradient: 'linear-gradient(160deg, #4A044E 0%, #831843 45%, #BE185D 70%, #F4A261 100%)',
    accent: '#EC4899',
  },
};

const socialShare = [
  { icon: <InstagramIcon size={16} />, label: 'Instagram' },
  { icon: <Music size={16} />, label: 'TikTok' },
  { icon: <TwitterIcon size={16} />, label: 'Twitter' },
  { icon: <MessageCircle size={16} />, label: 'WhatsApp' },
];

export default function Wrapped() {
  const [archetype, setArchetype] = useState(null);
  const [username, setUsername] = useState('');
  const [selected, setSelected] = useState('navigator');

  useEffect(() => {
    const savedArchetype = localStorage.getItem('olb_archetype') || 'navigator';
    const savedUsername = localStorage.getItem('olb_username') || 'Ocean Explorer';
    setArchetype(savedArchetype);
    setSelected(savedArchetype);
    setUsername(savedUsername);
  }, []);

  const current = archetypeData[selected] || archetypeData.navigator;

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: '#F0F9FF', padding: '70px 1.5rem 3rem' }}>
      <div style={{ maxWidth: '520px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="section-tag" style={{ borderRadius: '30px', padding: '0.4rem 1rem' }}>2026</span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', fontWeight: 900, color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Waves size={28} color="#06B6D4" /> Ocean Legacy Wrapped
          </h1>
          <p style={{ color: '#64748B', marginTop: '0.5rem' }}>Kartu identitas maritim digital Anda</p>
        </div>

        {/* Archetype selector */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
          {Object.entries(archetypeData).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setSelected(key)}
              style={{
                padding: '0.5rem 1rem', borderRadius: '9999px', cursor: 'pointer',
                fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.8rem', border: 'none',
                background: selected === key ? val.accent : 'rgba(0,0,0,0.06)',
                color: selected === key ? 'white' : '#475569',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span style={{ display: 'flex' }}>{val.icon}</span>
              <span>{val.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Main Wrapped Card */}
        <div
          id="wrapped-card"
          className="wrapped-card"
          style={{ background: current.gradient, borderRadius: '2rem', padding: '2.5rem', boxShadow: '0 20px 50px rgba(0,0,0,0.25)', color: 'white' }}
        >
          <p style={{ opacity: 0.65, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Waves size={12} /> Ocean Legacy Wrapped 2026
          </p>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ opacity: 0.7, fontSize: '0.85rem', marginBottom: '0.25rem' }}>Name</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'white' }}>{selected === archetype ? username : 'Ocean Explorer'}</h2>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ opacity: 0.7, fontSize: '0.85rem', marginBottom: '0.25rem' }}>Ocean Archetype</p>
            <div style={{ display: 'flex', color: '#67E8F9', marginBottom: '0.5rem' }}>{current.icon}</div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'white' }}>{current.name}</h3>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ opacity: 0.7, fontSize: '0.85rem', marginBottom: '0.5rem' }}>Personal Quote</p>
            <p style={{ fontSize: '1.1rem', fontStyle: 'italic', lineHeight: 1.5 }}>
              "{current.longQuote}"
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ opacity: 0.7, fontSize: '0.85rem', marginBottom: '0.75rem' }}>Strengths</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {current.strengths.map((s, i) => (
                <span key={i} style={{
                  background: 'rgba(255,255,255,0.18)', padding: '0.35rem 0.875rem',
                  borderRadius: '9999px', fontSize: '0.82rem', fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}>
                  {s.icon} {s.text}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ opacity: 0.7, fontSize: '0.85rem', marginBottom: '0.5rem' }}>Heritage Status</p>
            <div style={{
              background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '0.875rem', padding: '0.75rem 1.25rem', fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Sprout size={16} /> {current.heritage}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <p style={{ opacity: 0.7, fontSize: '0.85rem', marginBottom: '0.5rem' }}>Cultural Legacy</p>
            <p style={{ opacity: 0.85, fontSize: '0.875rem', lineHeight: 1.7 }}>{current.legacy}</p>
          </div>

          {/* Share Buttons */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1.5rem' }}>
            <p style={{ textAlign: 'center', opacity: 0.7, marginBottom: '1rem', fontSize: '0.875rem' }}>
              Bagikan Jati Diri Maritim Anda
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
              {socialShare.map((s, i) => (
                <button key={i} id={`wrapped-share-${i}`} style={{
                  background: 'white', color: '#0F172A', border: 'none',
                  padding: '0.75rem', borderRadius: '0.875rem', cursor: 'pointer',
                  fontFamily: 'Outfit', fontWeight: 700, fontSize: '0.85rem',
                  transition: 'transform 0.2s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {s.icon} {s.label}
                </button>
              ))}
            </div>
            <button
              id="download-wrapped-btn"
              style={{
                width: '100%', background: current.accent, color: 'white', border: 'none',
                padding: '1rem', borderRadius: '0.875rem', cursor: 'pointer',
                fontFamily: 'Outfit', fontWeight: 800, fontSize: '1rem',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem'
              }}
              onClick={() => alert('Download feature — connect with html2canvas or dom-to-image for export!')}
            >
              <Download size={18} /> Download Wrapped Card
            </button>
          </div>
        </div>

        {/* Retake / Take Quiz */}
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <Link to="/quiz" className="btn btn-outline" style={{ borderColor: '#0E7490', color: '#0E7490', borderRadius: '50px', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none' }}>
            <Target size={16} /> Retake the Quiz
          </Link>
        </div>
      </div>
    </div>
  );
}
