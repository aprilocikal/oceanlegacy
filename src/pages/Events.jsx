import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Award, Search, Check, Sparkles } from 'lucide-react';

const initialEventsList = [
  {
    id: 1,
    title: 'Beach Clean Up Pangandaran',
    date: '25 July 2026',
    time: '07:30 - 11:30 WIB',
    location: 'Pantai Barat Pangandaran, Jawa Barat',
    category: 'Clean Up',
    pts: 50,
    volunteers: 45,
    maxVolunteers: 100,
    desc: 'Bergabunglah bersama komunitas nelayan lokal membersihkan kawasan pantai barat Pangandaran dari sampah plastik sekali pakai demi kelestarian terumbu karang.',
    joined: false,
  },
  {
    id: 2,
    title: 'Mangrove Planting Day',
    date: '12 August 2026',
    time: '08:00 - 12:00 WIB',
    location: 'Kawasan Pesisir Sayung, Demak, Jawa Tengah',
    category: 'Conservation',
    pts: 60,
    volunteers: 82,
    maxVolunteers: 150,
    desc: 'Langkah nyata meredam abrasi laut dengan menanam bibit bakau baru. Nikmati pengalaman belajar bercocok tanam mangrove di wilayah rawan abrasi Demak.',
    joined: false,
  },
  {
    id: 3,
    title: 'Ocean Story Collection',
    date: '15 August 2026',
    time: '09:00 - 15:00 WITA',
    location: 'Pelabuhan Paotere, Makassar, Sulawesi Selatan',
    category: 'Storytelling',
    pts: 70,
    volunteers: 18,
    maxVolunteers: 30,
    desc: 'Mendampingi budayawan lokal dalam mendokumentasikan dongeng maritim tua langsung dari lisan para pelaut Bugis senior di pelabuhan Paotere.',
    joined: false,
  },
  {
    id: 4,
    title: 'Coastal Heritage Festival',
    date: '20 September 2026',
    time: '14:00 - 22:00 WIB',
    location: 'Pantai Indah Kapuk, Jakarta Utara',
    category: 'Festival',
    pts: 40,
    volunteers: 110,
    maxVolunteers: 200,
    desc: 'Pameran akbar seni tradisional pesisir, kuliner khas nelayan Nusantara, pertunjukan teater maritim, dan workshop pembuatan miniatur kapal Pinisi.',
    joined: false,
  },
  {
    id: 5,
    title: 'Marine Conservation Workshop',
    date: '05 October 2026',
    time: '10:00 - 13:00 WIB',
    location: 'Virtual / Zoom Meeting',
    category: 'Education',
    pts: 30,
    volunteers: 245,
    maxVolunteers: 500,
    desc: 'Seminar daring bersama pakar kelautan membahas peran generasi muda dalam mitigasi perubahan iklim pesisir menggunakan kearifan lokal.',
    joined: false,
  },
];

export default function Events() {
  const [events, setEvents] = useState(initialEventsList);
  const [filter, setFilter] = useState('All');
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const toggleJoin = (id) => {
    setEvents(events.map(ev => {
      if (ev.id === id) {
        const nextState = !ev.joined;
        setToastMsg(nextState ? `Sukses mendaftar event: ${ev.title}` : `Membatalkan pendaftaran: ${ev.title}`);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        return {
          ...ev,
          joined: nextState,
          volunteers: nextState ? ev.volunteers + 1 : ev.volunteers - 1,
        };
      }
      return ev;
    }));
  };

  const filteredEvents = events.filter(ev => {
    if (filter === 'All') return true;
    if (filter === 'Clean Up') return ev.category === 'Clean Up';
    if (filter === 'Conservation') return ev.category === 'Conservation';
    if (filter === 'Storytelling') return ev.category === 'Storytelling';
    if (filter === 'Festival & Education') return ev.category === 'Festival' || ev.category === 'Education';
    return true;
  });

  return (
    <div
      style={{
        paddingTop: '90px',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #070F1E 0%, #0D2040 50%, #05162E 100%)',
        color: 'white',
      }}
    >
      {/* Toast Alert */}
      {showToast && (
        <div
          style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: 1000,
            background: 'rgba(6, 182, 212, 0.95)',
            border: '1px solid #67E8F9',
            borderRadius: '12px',
            padding: '1rem 1.5rem',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
            color: 'white',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            animation: 'fadeInUp 0.3s ease',
          }}
        >
          <Check size={18} />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <section style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(249, 115, 22, 0.15)',
              border: '1px solid rgba(249, 115, 22, 0.3)',
              borderRadius: '9999px',
              padding: '0.35rem 1rem',
              marginBottom: '1.5rem',
            }}
          >
            <Calendar size={14} color="#FB923C" />
            <span style={{ color: '#FB923C', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em' }}>
              EVENTS & ACTIVITIES PORTAL
            </span>
          </div>
          <h1 className="serif" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #ffffff, #93C5FD)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Aktivitas & Event Pesisir
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '650px', margin: '0 auto' }}>
            Daftarkan diri Anda pada program sosial, bersih pantai, restorasi lingkungan, dan pelestarian seni maritim. Bersama, kita jaga pesisir Indonesia.
          </p>

          {/* Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginTop: '3rem' }}>
            {['All', 'Clean Up', 'Conservation', 'Storytelling', 'Festival & Education'].map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                style={{
                  background: filter === opt ? '#06B6D4' : 'rgba(255,255,255,0.03)',
                  border: filter === opt ? '1px solid #22D3EE' : '1px solid rgba(255,255,255,0.08)',
                  color: 'white',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: filter === opt ? '0 0 15px rgba(6, 182, 212, 0.3)' : 'none',
                }}
                onMouseEnter={(e) => {
                  if (filter !== opt) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (filter !== opt) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  }
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events Feed */}
      <section style={{ padding: '0 1.5rem 6rem' }}>
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {filteredEvents.length > 0 ? (
              filteredEvents.map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    padding: '2.5rem',
                    background: 'rgba(30, 41, 59, 0.4)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '24px',
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '1.75rem',
                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                  className="event-card"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <span
                        style={{
                          background:
                            ev.category === 'Clean Up'
                              ? 'rgba(6,182,212,0.15)'
                              : ev.category === 'Conservation'
                              ? 'rgba(34,197,94,0.15)'
                              : 'rgba(249,115,22,0.15)',
                          color:
                            ev.category === 'Clean Up'
                              ? '#67E8F9'
                              : ev.category === 'Conservation'
                              ? '#4ADE80'
                              : '#FB923C',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '0.35rem 0.85rem',
                          borderRadius: '9999px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      >
                        {ev.category}
                      </span>
                      <h3 style={{ fontSize: '1.75rem', color: 'white', margin: '0.85rem 0 0.5rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
                        {ev.title}
                      </h3>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MapPin size={14} className="text-cyan-400" />
                        {ev.location}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10B981', fontWeight: 800, fontSize: '1.35rem' }}>
                        <Award size={20} />
                        +{ev.pts} PTS
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', display: 'block', marginTop: '2px' }}>Dampak Nilai</span>
                    </div>
                  </div>

                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', lineHeight: 1.7, margin: 0 }}>
                    {ev.desc}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1.5rem',
                      background: 'rgba(15, 23, 42, 0.5)',
                      padding: '1.25rem 2rem',
                      borderRadius: '16px',
                      border: '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
                      <div>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                          <Clock size={12} /> Waktu Pelaksanaan
                        </span>
                        <strong style={{ fontSize: '0.95rem', color: '#F8FAFC' }}>
                          {ev.date} ({ev.time})
                        </strong>
                      </div>
                      <div>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                          <Users size={12} /> Kapasitas Kuota
                        </span>
                        <strong style={{ fontSize: '0.95rem', color: '#F8FAFC' }}>
                          {ev.volunteers} / {ev.maxVolunteers} Relawan
                        </strong>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleJoin(ev.id)}
                      style={{
                        padding: '0.75rem 2rem',
                        borderRadius: '12px',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: ev.joined ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)',
                        color: ev.joined ? 'rgba(255,255,255,0.8)' : 'white',
                        border: ev.joined ? '1px solid rgba(255,255,255,0.1)' : 'none',
                        boxShadow: ev.joined ? 'none' : '0 4px 14px rgba(6, 182, 212, 0.3)'
                      }}
                      onMouseEnter={(e) => {
                        if (!ev.joined) {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 6px 20px rgba(6, 182, 212, 0.4)';
                        } else {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!ev.joined) {
                          e.currentTarget.style.transform = 'none';
                          e.currentTarget.style.boxShadow = '0 4px 14px rgba(6, 182, 212, 0.3)';
                        } else {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        }
                      }}
                    >
                      {ev.joined ? (
                        <>
                          <Check size={16} />
                          <span>Terdaftar</span>
                        </>
                      ) : (
                        <span>Gabung Kegiatan</span>
                      )}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '5rem 2rem', background: 'rgba(30, 41, 59, 0.2)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Search size={48} style={{ color: 'rgba(255,255,255,0.2)', marginBottom: '1.5rem', margin: '0 auto' }} />
                <h3 style={{ fontSize: '1.5rem', color: 'white', marginTop: '1rem', fontWeight: 600 }}>
                  Tidak ada event ditemukan
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Pilihlah filter kategori lainnya.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
