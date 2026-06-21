import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import logo from '/images/logo.webp';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/quiz', label: 'Ocean Quiz' },
  { path: '/wrapped', label: 'Wrapped' },
  { path: '/memory-wall', label: 'Memory Wall' },
  { path: '/library', label: 'Library' },
  { path: '/map', label: 'Map' },
  { path: '/ai-assistant', label: 'AI Assistant' },
  { path: '/submit', label: 'Submit' },
  { path: '/volunteer', label: 'Volunteer' },
  { path: '/events', label: 'Events' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <nav
      id="main-navbar"
      style={{
        position: 'fixed',
        top: '15px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 40px)',
        maxWidth: '1200px',
        zIndex: 1000,
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(255, 255, 255, 0.95)'
          : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(10px)',
        borderRadius: '50px',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        boxShadow: scrolled
          ? '0 10px 30px rgba(0, 0, 0, 0.15)'
          : '0 8px 24px rgba(0, 0, 0, 0.08)',
        padding: '0 1.5rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px', width: '100%' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img
            src={logo}
            alt="Ocean Legacy Bank Logo"
            style={{ height: '46px', width: 'auto', borderRadius: '8px' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ color: '#1E293B', fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.01em' }}>
              Ocean Legacy
            </span>
            <span style={{ color: '#F97316', fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              Bank
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} className="desktop-nav">
          {navItems.slice(0, 7).map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={({ isActive }) => ({
                color: isActive ? '#0F172A' : '#475569',
                textDecoration: 'none',
                padding: '0.4rem 0.75rem',
                borderRadius: '50px',
                fontSize: '0.875rem',
                fontWeight: isActive ? 700 : 500,
                transition: 'all 0.2s',
                background: isActive ? 'rgba(15, 23, 42, 0.08)' : 'transparent',
              })}
              onMouseEnter={e => {
                if (!e.target.closest('[data-active]')) {
                  e.target.style.color = '#0F172A';
                  e.target.style.background = 'rgba(15, 23, 42, 0.05)';
                }
              }}
              onMouseLeave={e => {
                e.target.style.color = '';
                e.target.style.background = '';
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* CTA Button + Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link
            to="/volunteer"
            className="btn btn-sm"
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'linear-gradient(135deg, #F97316, #EA580C)',
              color: 'white',
              borderRadius: '50px',
              padding: '0.5rem 1.25rem',
              fontWeight: 600,
              border: 'none',
              boxShadow: '0 4px 12px rgba(234, 88, 12, 0.2)',
              textDecoration: 'none'
            }}
            id="nav-cta"
          >
            <Sprout size={14} /> Join Now
          </Link>
          <button
            id="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              background: 'rgba(15, 23, 42, 0.05)',
              border: '1px solid rgba(15, 23, 42, 0.1)',
              borderRadius: '50px',
              padding: '0.5rem',
              cursor: 'pointer',
              color: '#1E293B',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
            }}
          >
            {menuOpen ? (
              <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>✕</span>
            ) : (
              <>
                <span style={{ display: 'block', width: '18px', height: '2px', background: '#1E293B', borderRadius: '2px', transition: 'all 0.3s' }} />
                <span style={{ display: 'block', width: '18px', height: '2px', background: '#1E293B', borderRadius: '2px', transition: 'all 0.3s' }} />
                <span style={{ display: 'block', width: '14px', height: '2px', background: '#1E293B', borderRadius: '2px', transition: 'all 0.3s', alignSelf: 'flex-start' }} />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            right: 0,
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            border: '1px solid rgba(15, 23, 42, 0.1)',
            padding: '1rem 1.5rem 1.5rem',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
            animation: 'fadeInUp 0.2s ease',
            zIndex: 999,
          }}
        >
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={({ isActive }) => ({
                display: 'block',
                color: isActive ? '#EA580C' : '#475569',
                textDecoration: 'none',
                padding: '0.75rem 1rem',
                borderRadius: '50px',
                fontWeight: isActive ? 600 : 500,
                marginBottom: '0.25rem',
                background: isActive ? 'rgba(234, 88, 12, 0.08)' : 'transparent',
                borderLeft: isActive ? '3px solid #EA580C' : '3px solid transparent',
              })}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/volunteer"
            className="btn"
            style={{
              width: '100%',
              justifyContent: 'center',
              marginTop: '1rem',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'linear-gradient(135deg, #F97316, #EA580C)',
              color: 'white',
              borderRadius: '50px',
              padding: '0.75rem 1.5rem',
              fontWeight: 600,
              border: 'none',
              boxShadow: '0 4px 12px rgba(234, 88, 12, 0.2)',
              textDecoration: 'none',
              display: 'flex'
            }}
          >
            <Sprout size={16} /> Join as Volunteer
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          #nav-cta { display: inline-flex !important; }
        }
        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
        }
        @media (max-width: 1023px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
