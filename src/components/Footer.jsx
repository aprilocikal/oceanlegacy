import React from 'react';
import { Link } from 'react-router-dom';
import logo from '/images/logo.webp';
import {
  Home,
  Compass,
  Sparkles,
  PenTool,
  BookOpen,
  Map,
  Bot,
  UploadCloud,
  Sprout,
  Calendar,
  Palmtree,
  BookText,
  Waves
} from 'lucide-react';

// Custom Social SVG Icons to avoid brand-dependency issues
const InstagramIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TikTokIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
  </svg>
);

const TwitterIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const WhatsAppIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const socialItems = [
  { icon: <InstagramIcon size={18} />, label: 'Instagram' },
  { icon: <TikTokIcon size={18} />, label: 'TikTok' },
  { icon: <TwitterIcon size={18} />, label: 'Twitter' },
  { icon: <WhatsAppIcon size={18} />, label: 'WhatsApp' },
];

const platformItems = [
  { to: '/', label: 'Home', icon: <Home size={15} /> },
  { to: '/quiz', label: 'Ocean Identity Quiz', icon: <Compass size={15} /> },
  { to: '/wrapped', label: 'Ocean Wrapped', icon: <Sparkles size={15} /> },
  { to: '/memory-wall', label: 'Memory Wall', icon: <PenTool size={15} /> },
  { to: '/library', label: 'Knowledge Library', icon: <BookOpen size={15} /> },
];

const communityItems = [
  { to: '/map', label: 'Interactive Map', icon: <Map size={15} /> },
  { to: '/ai-assistant', label: 'AI Assistant', icon: <Bot size={15} /> },
  { to: '/submit', label: 'Submit Knowledge', icon: <UploadCloud size={15} /> },
  { to: '/volunteer', label: 'Volunteer Program', icon: <Sprout size={15} /> },
  { to: '/events', label: 'Events & Activities', icon: <Calendar size={15} /> },
];

const statItems = [
  { icon: <BookOpen size={20} color="#67E8F9" />, value: '12,450', label: 'Knowledge Saved' },
  { icon: <Palmtree size={20} color="#67E8F9" />, value: '127', label: 'Communities' },
  { icon: <Sprout size={20} color="#67E8F9" />, value: '4,820', label: 'Active Volunteers' },
  { icon: <BookText size={20} color="#67E8F9" />, value: '8,720', label: 'Stories Collected' },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: 'linear-gradient(160deg, #041C32 0%, #0A2540 60%, #0D2E4E 100%)',
        color: 'white',
        padding: '4rem 1.5rem 2rem',
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <img src={logo} alt="OLB Logo" style={{ height: '48px', width: 'auto', borderRadius: '8px' }} />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>Ocean Legacy Bank</div>
                <div style={{ color: '#06B6D4', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Preserving Maritime Heritage</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.7 }}>
              Every coast holds a memory. Every memory deserves to survive. We preserve Indonesia's coastal wisdom for future generations.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
              {socialItems.map((item, i) => (
                <button key={i} aria-label={item.label} style={{
                  width: '38px', height: '38px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(6,182,212,0.3)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                >
                  {item.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 style={{ fontWeight: 700, marginBottom: '1.25rem', color: '#06B6D4', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Platform
            </h3>
            {platformItems.map(item => (
              <Link key={item.to} to={item.to} style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
                padding: '0.35rem 0', fontSize: '0.9rem', transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#67E8F9'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* More Links */}
          <div>
            <h3 style={{ fontWeight: 700, marginBottom: '1.25rem', color: '#06B6D4', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Community
            </h3>
            {communityItems.map(item => (
              <Link key={item.to} to={item.to} style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
                padding: '0.35rem 0', fontSize: '0.9rem', transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#67E8F9'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div>
            <h3 style={{ fontWeight: 700, marginBottom: '1.25rem', color: '#06B6D4', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Impact
            </h3>
            {statItems.map((stat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                {stat.icon}
                <div>
                  <div style={{ fontWeight: 700, color: '#67E8F9', fontSize: '0.95rem' }}>{stat.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem' }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
            © 2026 Ocean Legacy Bank. All rights reserved.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Waves size={14} color="#06B6D4" /> Preserving Indonesia's Maritime Heritage
          </p>
        </div>
      </div>
    </footer>
  );
}
