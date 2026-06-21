import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero_background.png';
import indonesiaMap from '../assets/indonesia_map.png';
import {
  BookOpen,
  Palmtree,
  Sprout,
  BookText,
  MapPin,
  Waves,
  Shell,
  Compass,
  Sparkles,
  PenTool,
  Bot,
  UploadCloud,
  Calendar,
  ArrowRight,
  Search,
  Map,
  Users,
  Home as HomeIcon
} from 'lucide-react';

const stats = [
  { icon: <BookOpen size={28} />, value: 12450, label: 'Pengetahuan Tersimpan', color: '#06B6D4' },
  { icon: <Palmtree size={28} />, value: 127, label: 'Komunitas Pesisir', color: '#F97316' },
  { icon: <Sprout size={28} />, value: 4820, label: 'Relawan Aktif', color: '#22C55E' },
  { icon: <BookText size={28} />, value: 8720, label: 'Cerita Terkumpul', color: '#A855F7' },
];

const regions = [
  { name: 'Pangandaran', icon: <MapPin size={16} color="#06B6D4" />, knowledge: 245, volunteers: 32, communities: 5, mangrove: '1.250 Trees' },
  { name: 'Makassar', icon: <Waves size={16} color="#3B82F6" />, knowledge: 312, volunteers: 48, communities: 8, mangrove: '2.100 Trees' },
  { name: 'Raja Ampat', icon: <Palmtree size={16} color="#F59E0B" />, knowledge: 189, volunteers: 27, communities: 4, mangrove: '950 Trees' },
  { name: 'Maluku', icon: <Shell size={16} color="#EC4899" />, knowledge: 278, volunteers: 41, communities: 7, mangrove: '1.800 Trees' },
];

function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const step = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString('id-ID')}</span>;
}

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState(0);

  return (
    <div style={{ paddingTop: '0px' }}>
      {/* HERO SECTION */}
      <section
        id="hero-section"
        style={{
          background: `linear-gradient(180deg, rgba(10, 22, 40, 0.45) 0%, rgba(10, 22, 40, 0.85) 100%), url(${heroBg}) no-repeat`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '6rem',
          paddingBottom: '4rem',
        }}
      >
        {/* Background waves */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, overflow: 'hidden', lineHeight: 0 }}>
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
            <path d="M0,96L48,85.3C96,75,192,53,288,58.7C384,64,480,96,576,96C672,96,768,64,864,48C960,32,1056,32,1152,42.7C1248,53,1344,75,1392,85.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="rgba(248,250,252,0.05)" />
          </svg>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '4rem 2rem', width: '100%' }}>
          <div style={{ maxWidth: '800px', textAlign: 'left', marginLeft: '0' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '9999px', padding: '0.4rem 1.25rem', marginBottom: '2rem',
              backdropFilter: 'blur(10px)',
            }}>
              <span style={{ color: '#F97316', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Waves size={14} /> Preserving Indonesia's Maritime Heritage
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.75rem, 7vw, 5rem)',
              fontWeight: 900,
              color: 'white',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em',
            }}>
              Ocean Legacy{' '}
              <span style={{
                background: 'linear-gradient(135deg, #F97316, #EA580C)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Bank
              </span>
            </h1>

            <p style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: 1.7,
              marginBottom: '2.5rem',
              maxWidth: '650px',
            }}>
              Setiap pesisir menyimpan memori. Setiap kearifan nelayan layak untuk dilestarikan. Mari bersama mendokumentasikan dongeng bahari, metode navigasi bintang tradisional, dan melestarikan hutan bakau Nusantara.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'flex-start' }}>
              <Link
                to="/volunteer"
                className="btn btn-lg"
                style={{
                  background: 'linear-gradient(135deg, #F97316, #EA580C)',
                  color: 'white',
                  borderRadius: '50px',
                  padding: '0.85rem 2.25rem',
                  fontWeight: 700,
                  boxShadow: '0 8px 20px rgba(234, 88, 12, 0.4)',
                  border: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  fontSize: '1.05rem',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(234, 88, 12, 0.5)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = '';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(234, 88, 12, 0.4)';
                }}
              >
                <Sprout size={18} /> Daftar Relawan
              </Link>
              <Link
                to="/library"
                className="btn btn-lg"
                style={{
                  background: 'transparent',
                  color: 'white',
                  borderRadius: '50px',
                  padding: '0.85rem 2.25rem',
                  fontWeight: 700,
                  border: '2px solid white',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  fontSize: '1.05rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.color = '#0B4F6C';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = '';
                }}
              >
                Tentang Kami <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section id="dashboard-section" className="section" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-tag">Live Dashboard</span>
            <h2 className="section-title">Ocean Legacy Dashboard</h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>
              Data real-time pelestarian warisan bahari Indonesia yang terus berkembang bersama komunitas
            </p>
          </div>

          <div className="grid-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="stat-card"
                style={{ borderBottomColor: stat.color, animationDelay: `${i * 0.1}s`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                <div style={{ color: stat.color, marginBottom: '0.75rem' }}>{stat.icon}</div>
                <span className="stat-number" style={{ color: stat.color, fontSize: '2rem', fontWeight: 800 }}>
                  <AnimatedCounter target={stat.value} />
                </span>
                <span className="stat-label" style={{ color: '#64748B', fontWeight: 600 }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MAP SECTION */}
      <section id="map-section" className="section" style={{ background: 'linear-gradient(160deg, #041C32 0%, #0D2E4E 60%, #0B4F6C 100%)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">Peta Interaktif</span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Map size={28} color="#06B6D4" /> Peta Persebaran Data
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem' }}>
              Eksplorasi pengetahuan bahari dari seluruh pesisir Indonesia
            </p>
          </div>

          {/* Map Placeholder with Regions */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '1.5rem',
            padding: '2rem',
            border: '1px solid rgba(255,255,255,0.1)',
          }}>
            {/* Decorative Map Area */}
            <div style={{
              backgroundImage: `url(${indonesiaMap})`,
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundColor: '#030712', // Pure deep dark background
              borderRadius: '1rem',
              minHeight: '380px',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8)',
              marginBottom: '2rem',
            }}>
              {/* Decorative dots for map */}
              {[
                { top: '68.5%', left: '36.5%', name: 'Pangandaran' },
                { top: '64.5%', left: '58.5%', name: 'Makassar' },
                { top: '51.5%', left: '78.5%', name: 'Raja Ampat' },
                { top: '59.5%', left: '73.5%', name: 'Maluku' },
              ].map((dot, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedRegion(i)}
                  style={{
                    position: 'absolute', top: dot.top, left: dot.left,
                    cursor: 'pointer', transform: 'translate(-50%,-50%)',
                  }}
                >
                  <div style={{
                    width: selectedRegion === i ? '18px' : '12px',
                    height: selectedRegion === i ? '18px' : '12px',
                    background: selectedRegion === i ? '#F97316' : '#06B6D4',
                    borderRadius: '50%',
                    border: '3px solid white',
                    boxShadow: `0 0 0 ${selectedRegion === i ? '6px' : '3px'} rgba(6,182,212,0.3)`,
                    transition: 'all 0.3s',
                    animation: 'pulse-glow 2s infinite',
                  }} />
                  <div style={{
                    position: 'absolute', top: '100%', left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(0,0,0,0.8)', color: 'white',
                    padding: '0.2rem 0.6rem', borderRadius: '0.4rem',
                    fontSize: '0.7rem', whiteSpace: 'nowrap', marginTop: '4px',
                    opacity: selectedRegion === i ? 1 : 0,
                    transition: 'opacity 0.2s',
                  }}>
                    {dot.name}
                  </div>
                </div>
              ))}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                color: 'rgba(255,255,255,0.25)',
                pointerEvents: 'none',
                zIndex: 5
              }}>
                <Map size={48} color="#06B6D4" style={{ marginBottom: '0.5rem', opacity: 0.4 }} />
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>Klik titik di peta untuk melihat detail</p>
              </div>
            </div>

            {/* Region Cards */}
            <div className="grid-4">
              {regions.map((region, i) => (
                <div
                  key={i}
                  className="map-region"
                  onClick={() => setSelectedRegion(i)}
                  style={{
                    background: selectedRegion === i ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)',
                    borderColor: selectedRegion === i ? '#06B6D4' : 'rgba(255,255,255,0.1)',
                    cursor: 'pointer'
                  }}
                >
                  <h3 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    {region.icon} {region.name}
                  </h3>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', lineHeight: 2 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><BookOpen size={13} /> {region.knowledge} Pengetahuan</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Users size={13} /> {region.volunteers} Relawan</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><HomeIcon size={13} /> {region.communities} Komunitas</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Sprout size={13} /> {region.mangrove}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features-section" className="section" style={{ background: '#F8FAFC' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-tag">Platform Features</span>
            <h2 className="section-title">Jelajahi Semua Fitur OLB</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: <Compass size={28} color="#06B6D4" />, title: 'Ocean Identity Quiz', desc: 'Temukan Ocean Archetype-mu dan kenali identitas maritimmu', to: '/quiz', color: '#06B6D4' },
              { icon: <Sparkles size={28} color="#A855F7" />, title: 'Ocean Legacy Wrapped', desc: 'Kartu identitas maritim digitalmu seperti Spotify Wrapped', to: '/wrapped', color: '#A855F7' },
              { icon: <PenTool size={28} color="#F97316" />, title: 'Memory Wall', desc: 'Bagikan pengetahuan dan cerita yang diwariskan keluargamu', to: '/memory-wall', color: '#F97316' },
              { icon: <BookOpen size={28} color="#0E7490" />, title: 'Knowledge Library', desc: 'Perpustakaan digital pengetahuan bahari Indonesia', to: '/library', color: '#0E7490' },
              { icon: <Map size={28} color="#22C55E" />, title: 'Interactive Map', desc: 'Eksplorasi budaya pesisir berdasarkan wilayah geografis', to: '/map', color: '#22C55E' },
              { icon: <Bot size={28} color="#EF4444" />, title: 'AI Assistant', desc: 'Tanya tentang budaya bahari Indonesia dengan AI chatbot', to: '/ai-assistant', color: '#EF4444' },
              { icon: <UploadCloud size={28} color="#F59E0B" />, title: 'Submit Knowledge', desc: 'Kontribusikan pengetahuanmu untuk memperkaya arsip OLB', to: '/submit', color: '#F59E0B' },
              { icon: <Sprout size={28} color="#166534" />, title: 'Volunteer Program', desc: 'Bergabung sebagai Marine Memory Volunteer', to: '/volunteer', color: '#166534' },
              { icon: <Calendar size={28} color="#7C3AED" />, title: 'Events & Activities', desc: 'Kalender kegiatan pantai, mangrove, dan festival budaya', to: '/events', color: '#7C3AED' },
            ].map((feature, i) => (
              <Link
                key={i}
                to={feature.to}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="card"
                  style={{ padding: '2rem', height: '100%' }}
                >
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '1rem',
                    background: `${feature.color}15`, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.25rem',
                    border: `1px solid ${feature.color}25`,
                  }}>
                    {feature.icon}
                  </div>
                  <h3 style={{ fontWeight: 700, marginBottom: '0.6rem', color: '#0F172A', fontSize: '1.05rem' }}>
                    {feature.title}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6 }}>{feature.desc}</p>
                  <div style={{ marginTop: '1.25rem', color: feature.color, fontWeight: 600, fontSize: '0.85rem' }}>
                    Explore →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="cta-section" style={{
        background: 'linear-gradient(135deg, #0B4F6C, #0E7490, #06B6D4)',
        padding: '5rem 1.5rem',
        textAlign: 'center',
      }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white', fontWeight: 900, marginBottom: '1.25rem' }}>
            Jadilah Bagian dari Gerakan
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Bersama-sama kita jaga warisan bahari Indonesia agar tetap hidup untuk generasi mendatang
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/volunteer" className="btn btn-lg" style={{ background: 'white', color: '#0B4F6C', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              <Sprout size={20} /> Daftar Jadi Relawan
            </Link>
            <Link to="/submit" className="btn btn-secondary btn-lg" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              <UploadCloud size={20} /> Submit Pengetahuan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
