import React, { useState } from 'react';
import {
  UploadCloud,
  CheckCircle,
  Waves,
  Camera,
  Mic,
  Video,
  Image as ImageIcon,
  Headphones,
  Volume2,
  MapPin,
  FileText,
  User,
  Check
} from 'lucide-react';

const initialGallery = [
  {
    id: 1,
    type: 'photo',
    title: 'Hajat Laut Festival',
    category: 'Tradisi Pesisir',
    location: 'Pangandaran, Jawa Barat',
    contributor: 'Iwan Ridwan',
    desc: 'Upacara tahunan masyarakat nelayan pesisir Pangandaran sebagai rasa syukur atas melimpahnya berkah hasil laut.',
    mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  },
  {
    id: 2,
    type: 'photo',
    title: 'Mangrove Conservation Day',
    category: 'Konservasi Laut',
    location: 'Demak, Jawa Tengah',
    contributor: 'Marine Volunteer',
    desc: 'Aksi penanaman pohon mangrove bersama masyarakat pesisir guna mengurangi tingkat abrasi air laut.',
    mediaUrl: 'https://images.unsplash.com/photo-1468581264429-2548ef9eb732',
  },
  {
    id: 3,
    type: 'audio',
    title: 'Story of Coastal Ancestors',
    category: 'Cerita Rakyat',
    location: 'Banda Neira, Maluku',
    contributor: 'Ocean Community',
    desc: 'Dongeng turun-temurun mengenai petualangan pelaut Nusantara melintasi ombak besar menuju Kepulauan Rempah.',
    mediaUrl: '',
  },
];

export default function SubmitKnowledge() {
  const [gallery, setGallery] = useState(initialGallery);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Cerita Rakyat',
    location: '',
    contributor: '',
    desc: '',
    type: 'photo',
  });
  const [activeFilter, setActiveFilter] = useState('all');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.desc || !formData.location || !formData.contributor) {
      alert('Mohon lengkapi semua kolom formulir!');
      return;
    }

    const newItem = {
      id: Date.now(),
      type: formData.type,
      title: formData.title,
      category: formData.category,
      location: formData.location,
      contributor: formData.contributor,
      desc: formData.desc,
      mediaUrl: formData.type === 'photo' ? 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee' : '',
    };

    setGallery([newItem, ...gallery]);
    setFormData({
      title: '',
      category: 'Cerita Rakyat',
      location: '',
      contributor: '',
      desc: '',
      type: 'photo',
    });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  const filteredGallery = gallery.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  return (
    <div
      style={{
        paddingTop: '70px',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0A1C28 0%, #0D2E4E 50%, #0B4F6C 100%)',
        color: 'white',
      }}
    >
      {/* Success Alert */}
      {showSuccess && (
        <div
          style={{
            position: 'fixed',
            top: '90px',
            right: '20px',
            zIndex: 1000,
            background: 'rgba(16, 185, 129, 0.95)',
            border: '1px solid #34D399',
            borderRadius: '12px',
            padding: '1rem 1.5rem',
            color: 'white',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            animation: 'fadeInUp 0.3s ease',
          }}
        >
          <CheckCircle size={20} color="white" />
          <div>
            <h4 style={{ margin: 0, fontWeight: 700 }}>Sukses Mengunggah!</h4>
            <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.9 }}>Kontribusi Anda sedang diverifikasi admin.</p>
          </div>
        </div>
      )}

      {/* Hero Header */}
      <section style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'rgba(6, 182, 212, 0.15)',
              border: '1px solid rgba(6, 182, 212, 0.3)',
              borderRadius: '9999px',
              padding: '0.35rem 1rem',
              marginBottom: '1rem',
            }}
          >
            <UploadCloud size={14} color="#67E8F9" />
            <span style={{ color: '#67E8F9', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em' }}>
              DIGITAL HERITAGE DEPOSITORY
            </span>
          </div>
          <h1 className="serif" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '1rem', color: 'white' }}>
            Submit Knowledge
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Bantu kami menyelamatkan ingatan pesisir. Bagikan cerita rakyat, tradisi maritim, maupun metode bertahan hidup nelayan di daerah Anda agar tidak lekang dimakan waktu.
          </p>
        </div>
      </section>

      {/* Form Submission */}
      <section style={{ padding: '0 1.5rem 4rem' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="glass-card" style={{ padding: '2.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1.5rem', background: 'rgba(10, 22, 40, 0.4)' }}>
            <h2 className="serif" style={{ fontSize: '1.75rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'white' }}>
              <Waves size={24} color="#67E8F9" /> Kirim Dokumen Pengetahuan
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    <FileText size={14} /> Judul Pengetahuan <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Contoh: Ritual Sedekah Laut Karangwuni"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '8px',
                      padding: '0.85rem 1rem',
                      color: 'white',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    <FileText size={14} /> Kategori Khas <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(10, 28, 40, 0.95)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '8px',
                      padding: '0.85rem 1rem',
                      color: 'white',
                      outline: 'none',
                    }}
                  >
                    <option>Cerita Rakyat</option>
                    <option>Tradisi Pesisir</option>
                    <option>Pengetahuan Nelayan</option>
                    <option>Konservasi Laut</option>
                    <option>Adaptasi Perubahan Iklim</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    <MapPin size={14} /> Wilayah / Lokasi Asal <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Contoh: Pangandaran, Jawa Barat"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '8px',
                      padding: '0.85rem 1rem',
                      color: 'white',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    <User size={14} /> Nama Kontributor <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contributor}
                    onChange={(e) => setFormData({ ...formData, contributor: e.target.value })}
                    placeholder="Masukkan nama lengkap Anda"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '8px',
                      padding: '0.85rem 1rem',
                      color: 'white',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Tipe Lampiran Media
                </label>
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="mediaType"
                      checked={formData.type === 'photo'}
                      onChange={() => setFormData({ ...formData, type: 'photo' })}
                    />
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}><Camera size={14} /> Photo / Gallery</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="mediaType"
                      checked={formData.type === 'audio'}
                      onChange={() => setFormData({ ...formData, type: 'audio' })}
                    />
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}><Headphones size={14} /> Audio / Rekaman</span>
                  </label>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Deskripsi / Catatan Pengetahuan <span style={{ color: '#EF4444' }}>*</span>
                </label>
                <textarea
                  required
                  rows="5"
                  value={formData.desc}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                  placeholder="Ceritakan sedetail mungkin tentang kearifan lokal tersebut, bagaimana prosesnya, dan maknanya bagi masyarakat setempat..."
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '8px',
                    padding: '0.85rem 1rem',
                    color: 'white',
                    outline: 'none',
                    lineHeight: 1.5,
                  }}
                />
              </div>

              {/* Upload Boxes Mockup */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div
                  style={{
                    border: '2px dashed rgba(255,255,255,0.2)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: 'rgba(255,255,255,0.02)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#06B6D4'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                >
                  <Camera size={28} color="#67E8F9" style={{ margin: '0 auto 0.5rem' }} />
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', display: 'block' }}>Upload Foto Budaya</span>
                </div>
                <div
                  style={{
                    border: '2px dashed rgba(255,255,255,0.2)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: 'rgba(255,255,255,0.02)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#22C55E'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                >
                  <Mic size={28} color="#4ADE80" style={{ margin: '0 auto 0.5rem' }} />
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', display: 'block' }}>Upload Rekaman Suara</span>
                </div>
                <div
                  style={{
                    border: '2px dashed rgba(255,255,255,0.2)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: 'rgba(255,255,255,0.02)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#F97316'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                >
                  <Video size={28} color="#F97316" style={{ margin: '0 auto 0.5rem' }} />
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', display: 'block' }}>Upload Video Aktivitas</span>
                </div>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <button type="submit" className="btn btn-lg" style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, #F97316, #EA580C)', color: 'white', border: 'none', borderRadius: '50px', fontWeight: 700, boxShadow: '0 4px 15px rgba(234, 88, 12, 0.3)' }}>
                  <UploadCloud size={18} /> Kirim Kontribusi Pengetahuan
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Community Gallery */}
      <section style={{ background: 'rgba(255,255,255,0.02)', padding: '5rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <ImageIcon size={28} color="#06B6D4" /> Galeri Pengetahuan Komunitas
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '600px', margin: '0 auto' }}>
              Jelajahi dokumentasi langsung berupa foto-foto kegiatan adat maritim dan rekaman suara eksklusif dari sesepuh desa nelayan se-Nusantara.
            </p>

            {/* Filter buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setActiveFilter('all')}
                style={{
                  background: activeFilter === 'all' ? '#06B6D4' : 'rgba(255,255,255,0.05)',
                  border: 'none',
                  color: 'white',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
              >
                Semua Koleksi
              </button>
              <button
                onClick={() => setActiveFilter('photo')}
                style={{
                  background: activeFilter === 'photo' ? '#06B6D4' : 'rgba(255,255,255,0.05)',
                  border: 'none',
                  color: 'white',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <Camera size={14} /> Foto Kegiatan
              </button>
              <button
                onClick={() => setActiveFilter('audio')}
                style={{
                  background: activeFilter === 'audio' ? '#06B6D4' : 'rgba(255,255,255,0.05)',
                  border: 'none',
                  color: 'white',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <Headphones size={14} /> Rekaman Suara
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                className="card"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  overflow: 'hidden',
                }}
              >
                {item.type === 'photo' ? (
                  <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                    <img
                      src={item.mediaUrl}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'rgba(6,182,212,0.95)',
                        color: 'white',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.3rem 0.8rem',
                        borderRadius: '9999px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <Camera size={12} /> Photo Gallery
                    </span>
                  </div>
                ) : (
                  <div
                    style={{
                      height: '160px',
                      background: 'linear-gradient(135deg, #0B4F6C, #0F6A88)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <Headphones size={48} color="white" />
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'rgba(249,115,22,0.95)',
                        color: 'white',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.3rem 0.8rem',
                        borderRadius: '9999px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <Volume2 size={12} /> Audio Rec
                    </span>
                  </div>
                )}

                <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#06B6D4', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
                      {item.category}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={12} /> {item.location}</span>
                  </div>

                  <h3 className="serif" style={{ fontSize: '1.35rem', color: 'white', margin: 0 }}>
                    {item.title}
                  </h3>

                  <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, margin: 0, flexGrow: 1 }}>
                    "{item.desc}"
                  </p>

                  {item.type === 'audio' && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <audio controls style={{ width: '100%', height: '36px' }}>
                        <source src="#" />
                        Your browser does not support the audio element.
                      </audio>
                    </div>
                  )}

                  <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '0.5rem 0' }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                    <span>Kontributor: <strong>{item.contributor}</strong></span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#4ADE80' }}><Check size={12} /> Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
