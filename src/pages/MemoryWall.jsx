import React, { useState } from 'react';
import {
  PenTool,
  MapPin,
  Heart,
  Bookmark,
  Share2,
  Plus,
  X,
  Heart as HeartOutline,
  FileText
} from 'lucide-react';

const initialMemories = [
  {
    id: 1, category: 'Pengetahuan Nelayan', region: 'Jawa Barat',
    text: 'Laut tidak pernah meminta imbalan, tetapi selalu memberi kehidupan.',
    likes: 120, color: '#DBEAFE', textColor: '#1E40AF', date: '15 Juni 2026',
  },
  {
    id: 2, category: 'Lingkungan dan Konservasi', region: 'Sulawesi Selatan',
    text: 'Jangan menangkap ikan lebih dari yang dibutuhkan. Laut adalah titipan untuk anak cucu.',
    likes: 87, color: '#DCFCE7', textColor: '#166534', date: '18 Juni 2026',
  },
  {
    id: 3, category: 'Cerita Rakyat', region: 'Maluku',
    text: 'Bintang adalah penunjuk arah terbaik ketika tidak ada daratan yang terlihat.',
    likes: 142, color: '#FFEDD5', textColor: '#9A3412', date: '10 Juni 2026',
  },
  {
    id: 4, category: 'Warisan Keluarga', region: 'Sulawesi Barat',
    text: 'Nenek selalu menceritakan bahwa setiap badai yang dilalui nelayan adalah pelajaran baru tentang keberanian.',
    likes: 65, color: '#EDE9FE', textColor: '#5B21B6', date: '5 Juni 2026',
  },
  {
    id: 5, category: 'Tradisi Lokal', region: 'Bali',
    text: 'Upacara Melasti adalah cara kami menyucikan diri dan bersyukur kepada laut sebelum musim melaut dimulai.',
    likes: 98, color: '#FEF9C3', textColor: '#854D0E', date: '1 Juni 2026',
  },
  {
    id: 6, category: 'Nasehat Kehidupan', region: 'Kalimantan Timur',
    text: 'Kakek mengajarkan bahwa laut harus dijaga karena laut memberi kehidupan bagi ribuan keluarga.',
    likes: 213, color: '#CFFAFE', textColor: '#155E75', date: '28 Mei 2026',
  },
];

const categories = ['All', 'Cerita Rakyat', 'Pengetahuan Nelayan', 'Tradisi Lokal', 'Nasehat Kehidupan', 'Lingkungan dan Konservasi', 'Pengalaman Pribadi', 'Warisan Keluarga'];

export default function MemoryWall() {
  const [memories, setMemories] = useState(initialMemories);
  const [activeFilter, setActiveFilter] = useState('All');
  const [form, setForm] = useState({ region: '', category: 'Cerita Rakyat', text: '' });
  const [likedIds, setLikedIds] = useState(new Set());
  const [showForm, setShowForm] = useState(false);

  const filtered = activeFilter === 'All' ? memories : memories.filter(m => m.category === activeFilter);

  const handleSubmit = () => {
    if (!form.text.trim()) {
      alert('Tuliskan cerita atau pengetahuanmu terlebih dahulu!');
      return;
    }
    const colorPairs = [
      ['#DBEAFE', '#1E40AF'], ['#DCFCE7', '#166534'], ['#FFEDD5', '#9A3412'],
      ['#EDE9FE', '#5B21B6'], ['#FEF9C3', '#854D0E'], ['#CFFAFE', '#155E75'],
    ];
    const [color, textColor] = colorPairs[Math.floor(Math.random() * colorPairs.length)];
    const newMemory = {
      id: Date.now(),
      category: form.category,
      region: form.region || 'Indonesia',
      text: form.text,
      likes: 0,
      color, textColor,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };
    setMemories([newMemory, ...memories]);
    setForm({ region: '', category: 'Cerita Rakyat', text: '' });
    setShowForm(false);
    setActiveFilter('All');
  };

  const handleLike = (id) => {
    if (likedIds.has(id)) return;
    setLikedIds(new Set([...likedIds, id]));
    setMemories(memories.map(m => m.id === id ? { ...m, likes: m.likes + 1 } : m));
  };

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(135deg, #0B4F6C, #0E7490, #06B6D4)',
        padding: '4rem 1.5rem', color: 'white', textAlign: 'center',
      }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <PenTool size={48} color="#67E8F9" />
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: '1rem' }}>
            Memory Wall
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Setiap cerita berharga untuk dijaga. Bagikan sepenggal pengetahuan, nasihat, cerita rakyat, atau pengalaman pesisir yang diwariskan dari keluargamu.
          </p>
          <button
            id="add-memory-btn"
            onClick={() => setShowForm(!showForm)}
            className="btn btn-lg"
            style={{
              background: 'white',
              color: '#0B4F6C',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              borderRadius: '50px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? 'Tutup Form' : 'Tambah Memori'}
          </button>
        </div>
      </section>

      {/* SUBMIT FORM */}
      {showForm && (
        <section style={{ background: '#F8FAFC', padding: '3rem 1.5rem' }}>
          <div className="container" style={{ maxWidth: '700px' }}>
            <div className="card" style={{ padding: '2.5rem', border: '1px solid #E2E8F0', borderRadius: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Waves size={24} color="#06B6D4" /> Apa kearifan yang diajarkan keluargamu?
              </h2>
              <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '0.9rem' }}>
                Setiap cerita yang kamu bagikan akan menjadi bagian dari arsip warisan bahari Indonesia.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={14} /> Asal Daerah
                  </label>
                  <input
                    id="memory-region"
                    type="text"
                    placeholder="Contoh: Pangandaran, Jawa Barat"
                    value={form.region}
                    onChange={e => setForm({ ...form, region: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <FileText size={14} /> Kategori
                  </label>
                  <select
                    id="memory-category"
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                    className="form-input form-select"
                  >
                    {categories.slice(1).map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <PenTool size={14} /> Cerita atau Pengetahuan
                  </label>
                  <textarea
                    id="memory-text"
                    placeholder="Tuliskan cerita, nasihat, atau pengetahuan yang pernah diajarkan kepadamu..."
                    value={form.text}
                    onChange={e => setForm({ ...form, text: e.target.value })}
                    className="form-input form-textarea"
                    rows={5}
                  />
                </div>
                <button
                  id="submit-memory-btn"
                  onClick={handleSubmit}
                  className="btn btn-primary btn-lg"
                  style={{ alignSelf: 'flex-start', borderRadius: '50px', background: 'linear-gradient(135deg, #F97316, #EA580C)', color: 'white', border: 'none', boxShadow: '0 4px 12px rgba(234, 88, 12, 0.2)' }}
                >
                  <Plus size={18} /> Simpan ke Memory Wall
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FILTER */}
      <section style={{ background: 'white', padding: '1.5rem' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.9rem', marginRight: '0.25rem' }}>Filter Kategori:</span>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="filter-chip"
                style={{
                  background: activeFilter === cat ? '#06B6D4' : '#F1F5F9',
                  color: activeFilter === cat ? 'white' : '#475569',
                  borderColor: activeFilter === cat ? '#06B6D4' : '#E2E8F0',
                  borderRadius: '50px',
                  border: '1px solid transparent',
                  padding: '0.5rem 1.25rem',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORY CARDS */}
      <section className="section" style={{ background: '#F0F9FF' }}>
        <div className="container">
          <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '0.9rem' }}>
            Menampilkan {filtered.length} cerita kearifan lokal
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {filtered.map(m => (
              <div key={m.id} className="memory-card" style={{ borderLeft: `5px solid ${m.textColor}`, borderRadius: '1rem', background: 'white', padding: '1.75rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{
                      background: m.color, color: m.textColor,
                      padding: '0.25rem 0.75rem', borderRadius: '9999px',
                      fontSize: '0.72rem', fontWeight: 700,
                    }}>
                      {m.category}
                    </span>
                    <span style={{ color: '#94A3B8', fontSize: '0.75rem' }}>{m.date}</span>
                  </div>
                  <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#1E293B', marginBottom: '1.25rem', fontStyle: 'italic', fontWeight: 500 }}>
                    "{m.text}"
                  </p>
                </div>
                <div>
                  <div style={{ color: '#64748B', fontSize: '0.82rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={13} /> {m.region}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      id={`like-${m.id}`}
                      onClick={() => handleLike(m.id)}
                      style={{
                        background: likedIds.has(m.id) ? '#FEE2E2' : '#F1F5F9',
                        border: 'none', borderRadius: '50px', padding: '0.5rem 1rem',
                        cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', color: likedIds.has(m.id) ? '#DC2626' : '#475569',
                        transition: 'all 0.2s',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      <Heart size={14} fill={likedIds.has(m.id) ? '#DC2626' : 'transparent'} /> {m.likes}
                    </button>
                    <button style={{
                      background: '#F1F5F9', border: 'none', borderRadius: '50px',
                      padding: '0.5rem 1rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', color: '#475569',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}><Bookmark size={14} /> Simpan</button>
                    <button style={{
                      background: '#F1F5F9', border: 'none', borderRadius: '50px',
                      padding: '0.5rem 1rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', color: '#475569',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}><Share2 size={14} /> Bagikan</button>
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
