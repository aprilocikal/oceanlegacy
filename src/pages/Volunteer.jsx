import React, { useState } from 'react';
import {
  Sprout,
  Waves,
  BookText,
  Trash2,
  PenTool,
  Mic,
  Camera,
  Globe,
  BookOpen,
  User,
  Award,
  Calendar,
  MapPin,
  Leaf,
  CheckCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

const initialEvents = [
  { id: 1, name: 'Beach Clean Up Pangandaran', date: '25 July 2026', location: 'Pangandaran, Jawa Barat', points: 50, joined: false, icon: 'trash' },
  { id: 2, name: 'Mangrove Planting Day', date: '12 August 2026', location: 'Demak, Jawa Tengah', points: 60, joined: false, icon: 'sprout' },
  { id: 3, name: 'Ocean Story Collection', date: '15 August 2026', location: 'Makassar, Sulawesi Selatan', points: 70, joined: false, icon: 'book' },
];

const pointsInfo = [
  { icon: <Trash2 size={16} />, title: 'Bersih Pantai', pts: 50 },
  { icon: <PenTool size={16} />, title: 'Upload Pengetahuan', pts: 30 },
  { icon: <Mic size={16} />, title: 'Wawancara Nelayan', pts: 70 },
  { icon: <Sprout size={16} />, title: 'Tanam Mangrove', pts: 60 },
  { icon: <Camera size={16} />, title: 'Dokumentasi Budaya', pts: 40 },
];

export default function Volunteer() {
  const [events, setEvents] = useState(initialEvents);
  const [regData, setRegData] = useState({ name: '', region: '', org: '', interest: 'Documentation' });
  const [isRegistered, setIsRegistered] = useState(false);
  const [userPoints, setUserPoints] = useState(0);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!regData.name || !regData.region) {
      alert('Mohon isi nama dan wilayah Anda!');
      return;
    }
    setIsRegistered(true);
    setUserPoints(100); // Starter points
  };

  const toggleJoinEvent = (id, points) => {
    setEvents(events.map(ev => {
      if (ev.id === id) {
        const nextState = !ev.joined;
        setUserPoints(prev => nextState ? prev + points : Math.max(0, prev - points));
        return { ...ev, joined: nextState };
      }
      return ev;
    }));
  };

  const renderEventIcon = (type) => {
    switch (type) {
      case 'trash':
        return <Trash2 size={24} color="#F97316" />;
      case 'sprout':
        return <Sprout size={24} color="#22C55E" />;
      case 'book':
        return <BookText size={24} color="#06B6D4" />;
      default:
        return <Calendar size={24} color="#A855F7" />;
    }
  };

  return (
    <div
      style={{
        paddingTop: '70px',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0A1C28 0%, #064663 50%, #0B6E8A 100%)',
        color: 'white',
      }}
    >
      {/* Hero Header */}
      <section style={{ padding: '4rem 1.5rem', textAlign: 'center', position: 'relative' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'rgba(34, 197, 94, 0.15)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              borderRadius: '9999px',
              padding: '0.35rem 1rem',
              marginBottom: '1rem',
            }}
          >
            <Sprout size={14} color="#4ADE80" />
            <span style={{ color: '#4ADE80', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em' }}>
              MARINE MEMORY VOLUNTEER PROGRAM
            </span>
          </div>
          <h1 className="serif" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '1.25rem', color: 'white' }}>
            Jadi Relawan Warisan Bahari
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Bekerja berdampingan dengan nelayan pesisir untuk mendokumentasikan kearifan lokal maritim, merekam cerita sejarah, serta merehabilitasi ekosistem hutan mangrove secara langsung.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
            <a href="#register" className="btn btn-lg" style={{ background: 'linear-gradient(135deg, #22C55E, #16A34A)', color: 'white', textDecoration: 'none', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', boxShadow: '0 4px 15px rgba(22, 163, 74, 0.3)' }}>
              <User size={18} /> Join as Volunteer
            </a>
            <a href="#events" className="btn btn-secondary btn-lg" style={{ borderRadius: '50px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} /> Explore Events
            </a>
          </div>
        </div>
      </section>

      {/* Point Dashboard / Registration Panel */}
      <section id="register" style={{ padding: '2rem 1.5rem' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            
            {/* Left Box: Form or Success State */}
            <div className="glass-card" style={{ padding: '2.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1.5rem', background: 'rgba(10, 22, 40, 0.4)' }}>
              {!isRegistered ? (
                <>
                  <h2 className="serif" style={{ fontSize: '1.6rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
                    <User size={24} color="#67E8F9" /> Formulir Pendaftaran Relawan
                  </h2>
                  <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={regData.name}
                        onChange={(e) => setRegData({ ...regData, name: e.target.value })}
                        placeholder="Contoh: Iwan Ramdani"
                        style={{
                          width: '100%',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.15)',
                          borderRadius: '8px',
                          padding: '0.75rem 1rem',
                          color: 'white',
                          outline: 'none',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
                        Asal Daerah
                      </label>
                      <input
                        type="text"
                        required
                        value={regData.region}
                        onChange={(e) => setRegData({ ...regData, region: e.target.value })}
                        placeholder="Contoh: Pangandaran, Jawa Barat"
                        style={{
                          width: '100%',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.15)',
                          borderRadius: '8px',
                          padding: '0.75rem 1rem',
                          color: 'white',
                          outline: 'none',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
                        Komunitas / Institusi (Opsional)
                      </label>
                      <input
                        type="text"
                        value={regData.org}
                        onChange={(e) => setRegData({ ...regData, org: e.target.value })}
                        placeholder="Contoh: Universitas Bahari"
                        style={{
                          width: '100%',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.15)',
                          borderRadius: '8px',
                          padding: '0.75rem 1rem',
                          color: 'white',
                          outline: 'none',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.35rem', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
                        Bidang Minat Utama
                      </label>
                      <select
                        value={regData.interest}
                        onChange={(e) => setRegData({ ...regData, interest: e.target.value })}
                        style={{
                          width: '100%',
                          background: 'rgba(10,22,40,0.95)',
                          border: '1px solid rgba(255,255,255,0.15)',
                          borderRadius: '8px',
                          padding: '0.75rem 1rem',
                          color: 'white',
                          outline: 'none',
                        }}
                      >
                        <option>Documentation</option>
                        <option>Marine Conservation</option>
                        <option>Local Culture</option>
                        <option>Environmental Education</option>
                      </select>
                    </div>

                    <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', background: 'linear-gradient(135deg, #22C55E, #16A34A)', color: 'white', borderRadius: '50px', border: 'none', padding: '0.75rem 1.5rem', fontWeight: 700 }}>
                      Register Volunteer
                    </button>
                  </form>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                    <CheckCircle size={64} color="#4ADE80" />
                  </div>
                  <h3 className="serif" style={{ fontSize: '1.8rem', color: '#4ADE80', margin: '0 0 0.5rem' }}>
                    Registrasi Sukses!
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                    Selamat bergabung, <strong>{regData.name}</strong>. Anda kini resmi terdaftar sebagai <strong>Marine Memory Volunteer</strong>.
                  </p>
                  <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', display: 'block' }}>
                      Poin Kontribusi Awal
                    </span>
                    <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#67E8F9', display: 'block' }}>
                      {userPoints} PTS
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Right Box: Points Dashboard & Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1.5rem', background: 'rgba(10, 22, 40, 0.4)' }}>
                <h3 className="serif" style={{ fontSize: '1.35rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
                  <Award size={20} color="#F97316" /> Sistem Poin Penghargaan
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  Setiap aktivitas nyata dalam pelestarian pesisir memberikan Anda Poin Relawan untuk mengukur dampak kontribusi hijau Anda.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {pointsInfo.map((p, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'rgba(255,255,255,0.04)',
                        padding: '0.6rem 1rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.05)',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.9)' }}>
                        <span style={{ display: 'flex', color: '#67E8F9' }}>{p.icon}</span>
                        <span>{p.title}</span>
                      </span>
                      <span style={{ color: '#22C55E', fontWeight: 700, fontSize: '0.9rem' }}>+{p.pts} Pts</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Volunteer Activities Grid */}
      <section style={{ padding: '5rem 1.5rem', background: 'rgba(0,0,0,0.15)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>
              Kegiatan Pelestarian Relawan
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '600px', margin: '0 auto' }}>
              Kegiatan kami berfokus pada dua aspek vital: pemulihan fisik ekosistem pantai dan pelestarian memori sosial-budaya nelayan setempat.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: <Camera size={28} />, name: 'Cultural Documentation', desc: 'Dokumentasikan tradisi lokal, ritual, upacara adat, dan pakaian daerah pesisir lewat fotografi dan tulisan.' },
              { icon: <Mic size={28} />, name: 'Fisherman Interviews', desc: 'Wawancarai nelayan tua untuk merekam dongeng maritim kuno, navigasi bintang, dan prediksi badai tradisional.' },
              { icon: <Trash2 size={28} />, name: 'Beach Clean Up', desc: 'Bersihkan pesisir pantai dari polusi plastik guna melindungi terumbu karang dan kebersihan tempat tinggal biota laut.' },
              { icon: <Sprout size={28} />, name: 'Mangrove Planting', desc: 'Turun langsung menanam bibit bakau untuk mengurangi abrasi pantai, merestorasi tambak pesisir, dan menyerap emisi karbon.' },
              { icon: <Globe size={28} />, name: 'Environmental Education', desc: 'Berbagi edukasi interaktif mengenai pentingnya ekosistem laut kepada anak-anak sekolah dasar di desa nelayan.' },
              { icon: <BookOpen size={28} />, name: 'Archive Digitization', desc: 'Bantu mendigitalisasi dokumen kuno, naskah adat, lagu maritim lama, dan peta wilayah kelautan milik adat.' },
            ].map((act, i) => (
              <div
                key={i}
                className="card"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  padding: '2rem',
                  borderRadius: '16px',
                }}
              >
                <div style={{ color: '#67E8F9', marginBottom: '1rem', display: 'flex' }}>{act.icon}</div>
                <h3 className="serif" style={{ fontSize: '1.25rem', color: 'white', marginBottom: '0.5rem' }}>
                  {act.name}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
                  {act.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coastal Events Calendar */}
      <section id="events" style={{ padding: '5rem 1.5rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>
              Kalender Kegiatan Pesisir
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Pilihlah salah satu kegiatan terdekat di kota Anda dan bergabunglah bersama relawan lainnya.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {events.map((ev) => (
              <div
                key={ev.id}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '1.5rem 2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '12px' }}>
                    {renderEventIcon(ev.icon)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', color: 'white', margin: '0 0 0.25rem' }}>{ev.name}</h3>
                    <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={12} /> {ev.date} • <MapPin size={12} /> {ev.location}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <span style={{ color: '#22C55E', fontWeight: 700, fontSize: '0.9rem' }}>+{ev.points} PTS</span>
                  <button
                    onClick={() => toggleJoinEvent(ev.id, ev.points)}
                    style={{
                      background: ev.joined ? 'rgba(255,255,255,0.15)' : 'linear-gradient(135deg, #22C55E, #16A34A)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50px',
                      padding: '0.5rem 1.25rem',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      fontWeight: 600,
                      boxShadow: ev.joined ? 'none' : '0 4px 10px rgba(22, 163, 74, 0.2)',
                    }}
                  >
                    {ev.joined ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle size={14} /> Joined
                      </span>
                    ) : (
                      'Register Event'
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Tree Card Tracker */}
      <section style={{ padding: '0 1.5rem 5rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>
              Digital Tree Card
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Setiap penanaman mangrove oleh relawan dicatat secara digital. Pantau pertumbuhan pohon asuh Anda secara berkala dari rumah.
            </p>
          </div>

          <div
            className="glass-card"
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-ocean)',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(10, 22, 40, 0.4)'
            }}
          >
            {/* Tree Card Title Banner */}
            <div
              style={{
                background: 'linear-gradient(90deg, #15803D, #16A34A)',
                padding: '2rem',
                color: 'white',
              }}
            >
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.15em', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Sprout size={12} /> Mangrove Conservation Tracker
              </span>
              <h3 className="serif" style={{ fontSize: '2.2rem', margin: '0.25rem 0 0', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
                <Leaf size={32} /> Guardian Root
              </h3>
            </div>

            <div style={{ padding: '2rem' }}>
              {/* Tracker Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>Mangrove ID</span>
                    <strong style={{ fontSize: '1rem', color: 'white' }}>OLB-2026-1842</strong>
                  </div>
                  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>Lokasi Tanam</span>
                    <strong style={{ fontSize: '1rem', color: 'white' }}>Pangandaran, Jawa Barat</strong>
                  </div>
                  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>Tanggal Tanam</span>
                    <strong style={{ fontSize: '1rem', color: 'white' }}>20 June 2026</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>Status Pertumbuhan</span>
                    <span style={{ background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.4)', color: '#4ADE80', fontSize: '0.8rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                      Growing <Sprout size={10} />
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>Tinggi Terkini</span>
                    <strong style={{ fontSize: '1rem', color: 'white' }}>82 cm</strong>
                  </div>
                  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>Tingkat Kesehatan</span>
                    <strong style={{ fontSize: '1rem', color: '#4ADE80' }}>Excellent (Sangat Baik)</strong>
                  </div>
                  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>Terakhir Pemantauan</span>
                    <strong style={{ fontSize: '1rem', color: 'white' }}>15 September 2026</strong>
                  </div>
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '2rem 0' }} />

              <h4 style={{ fontSize: '1.15rem', color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Camera size={18} /> Foto Pemantauan Terakhir:</h4>
              <img
                src="https://images.unsplash.com/photo-1511497584788-876760111969"
                alt="Mangrove monitoring"
                style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', lineHeight: 1.6, marginTop: '1.25rem' }}>
                Bibit mangrove ini dirawat oleh kelompok nelayan binaan dan dipantau berkala oleh pengelola lapangan. Perkembangan tinggi batang dan kerapatan daun tercatat berkala agar Anda dapat memantau kontribusi nyata Anda bagi lingkungan hidup.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
