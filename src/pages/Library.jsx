import React, { useState } from 'react';
import {
  BookOpen,
  Waves,
  Compass,
  Shell,
  Sprout,
  Search,
  BookText,
  MapPin
} from 'lucide-react';

const libraryItems = [
  {
    id: 1, category: 'Cerita Rakyat', region: 'Jawa Barat',
    title: 'Legenda Nyi Roro Kidul',
    desc: 'Kisah legenda yang berkembang di masyarakat pesisir selatan Jawa dan menjadi bagian penting dari identitas budaya maritim Indonesia.',
    image: null, badgeColor: '#DBEAFE', badgeText: '#1E40AF', emoji: 'book',
    readTime: '5 menit',
  },
  {
    id: 2, category: 'Tradisi Pesisir', region: 'Pangandaran',
    title: 'Hajat Laut',
    desc: 'Tradisi syukuran masyarakat nelayan sebagai ungkapan rasa terima kasih atas hasil laut yang melimpah sepanjang musim.',
    image: null, badgeColor: '#CFFAFE', badgeText: '#155E75', emoji: 'wave',
    readTime: '7 menit',
  },
  {
    id: 3, category: 'Pengetahuan Nelayan', region: 'Sulawesi Selatan',
    title: 'Navigasi Menggunakan Bintang',
    desc: 'Teknik tradisional yang digunakan nelayan Bugis untuk menentukan arah ketika berada jauh dari daratan menggunakan rasi bintang.',
    image: null, badgeColor: '#FFEDD5', badgeText: '#9A3412', emoji: 'fishing',
    readTime: '8 menit',
  },
  {
    id: 4, category: 'Konservasi Laut', region: 'Kalimantan Timur',
    title: 'Rehabilitasi Mangrove',
    desc: 'Praktik konservasi pesisir berbasis masyarakat untuk mengurangi abrasi dan melindungi habitat biota laut yang kaya.',
    image: null, badgeColor: '#DCFCE7', badgeText: '#166534', emoji: 'shell',
    readTime: '6 menit',
  },
  {
    id: 5, category: 'Adaptasi Perubahan Iklim', region: 'Demak',
    title: 'Strategi Menghadapi Abrasi',
    desc: 'Pengetahuan lokal masyarakat pesisir Demak dalam mengurangi dampak abrasi dan kenaikan permukaan laut secara berkelanjutan.',
    image: null, badgeColor: '#FEF9C3', badgeText: '#854D0E', emoji: 'leaf',
    readTime: '10 menit',
  },
  {
    id: 6, category: 'Cerita Rakyat', region: 'Maluku',
    title: 'Kisah Pelaut Banda',
    desc: 'Legenda para pelaut Banda yang menyeberangi lautan tanpa kompas, hanya berbekal pengetahuan alam dan keberanian.',
    image: null, badgeColor: '#DBEAFE', badgeText: '#1E40AF', emoji: 'book',
    readTime: '9 menit',
  },
  {
    id: 7, category: 'Tradisi Pesisir', region: 'Bali',
    title: 'Upacara Melasti',
    desc: 'Ritual suci masyarakat Bali yang dilakukan di tepi laut sebagai bentuk penyucian diri dan ungkapan syukur kepada Dewa Laut.',
    image: null, badgeColor: '#CFFAFE', badgeText: '#155E75', emoji: 'wave',
    readTime: '6 menit',
  },
  {
    id: 8, category: 'Pengetahuan Nelayan', region: 'Madura',
    title: 'Membaca Arah Angin',
    desc: 'Kearifan lokal nelayan Madura dalam membaca perubahan arah angin untuk menentukan waktu terbaik melaut.',
    image: null, badgeColor: '#FFEDD5', badgeText: '#9A3412', emoji: 'fishing',
    readTime: '5 menit',
  },
];

const categories = ['All', 'Cerita Rakyat', 'Tradisi Pesisir', 'Pengetahuan Nelayan', 'Konservasi Laut', 'Adaptasi Perubahan Iklim'];

function generateGradient(category) {
  const gradients = {
    'Cerita Rakyat': 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 50%, #93C5FD 100%)',
    'Tradisi Pesisir': 'linear-gradient(135deg, #155E75 0%, #06B6D4 50%, #A5F3FC 100%)',
    'Pengetahuan Nelayan': 'linear-gradient(135deg, #7C2D12 0%, #F97316 50%, #FED7AA 100%)',
    'Konservasi Laut': 'linear-gradient(135deg, #14532D 0%, #22C55E 50%, #BBF7D0 100%)',
    'Adaptasi Perubahan Iklim': 'linear-gradient(135deg, #713F12 0%, #D97706 50%, #FDE68A 100%)',
  };
  return gradients[category] || gradients['Cerita Rakyat'];
}

const renderLibraryIcon = (iconName, size = 20, color = 'white') => {
  switch (iconName) {
    case 'book':
      return <BookText size={size} color={color} />;
    case 'wave':
      return <Waves size={size} color={color} />;
    case 'fishing':
      return <Compass size={size} color={color} />;
    case 'shell':
      return <Shell size={size} color={color} />;
    case 'leaf':
      return <Sprout size={size} color={color} />;
    default:
      return <BookOpen size={size} color={color} />;
  }
};

export default function Library() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);

  const filtered = libraryItems.filter(item => {
    const matchCat = activeFilter === 'All' || item.category === activeFilter;
    const matchSearch = !search || item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase()) ||
      item.region.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(135deg, #003566, #0077B6, #00B4D8)',
        padding: '4.5rem 1.5rem', color: 'white', textAlign: 'center',
      }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <BookOpen size={48} color="#06B6D4" />
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: '1rem' }}>
            Knowledge Library
          </h1>
          <p style={{ opacity: 0.9, maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Explore Indonesia's coastal wisdom, traditions, stories, and maritime knowledge collected from communities across the archipelago.
          </p>
        </div>
      </section>

      {/* SEARCH */}
      <section style={{ background: 'white', padding: '2rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container" style={{ maxWidth: '700px' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
              <Search size={18} color="#94A3B8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                id="library-search"
                type="text"
                placeholder="Cari: Hajat Laut, Mangrove, Pangandaran..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="form-input"
                style={{ width: '100%', paddingLeft: '2.5rem' }}
              />
            </div>
            <button
              id="library-search-btn"
              className="btn btn-primary"
              style={{ whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Search size={16} /> Cari
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ background: '#F8FAFC', padding: '1.5rem' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.9rem', marginRight: '0.25rem' }}>Kategori:</span>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="filter-chip"
                style={{
                  background: activeFilter === cat ? '#06B6D4' : 'white',
                  color: activeFilter === cat ? 'white' : '#475569',
                  borderColor: activeFilter === cat ? '#06B6D4' : '#E2E8F0',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LIBRARY GRID */}
      <section className="section" style={{ background: '#F0F9FF' }}>
        <div className="container">
          <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '0.9rem' }}>
            Menampilkan {filtered.length} dari {libraryItems.length} pengetahuan
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.75rem' }}>
            {filtered.map(item => (
              <div key={item.id} className="card" style={{ overflow: 'hidden' }}>
                {/* Card Image / Gradient Header */}
                <div style={{
                  height: '180px',
                  background: generateGradient(item.category),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '4rem',
                  position: 'relative',
                }}>
                  {renderLibraryIcon(item.emoji, 64, 'white')}
                  <div style={{
                    position: 'absolute', bottom: '0.75rem', right: '0.75rem',
                    background: 'rgba(0,0,0,0.3)', color: 'white',
                    padding: '0.2rem 0.6rem', borderRadius: '0.4rem',
                    fontSize: '0.72rem', fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: '0.25rem'
                  }}>
                    <BookText size={12} /> {item.readTime} baca
                  </div>
                </div>

                <div style={{ padding: '1.5rem' }}>
                  <span style={{
                    background: item.badgeColor, color: item.badgeText,
                    padding: '0.25rem 0.75rem', borderRadius: '9999px',
                    fontSize: '0.75rem', fontWeight: 700,
                    display: 'inline-flex', alignItems: 'center', gap: '0.35rem'
                  }}>
                    {renderLibraryIcon(item.emoji, 12, item.badgeText)} {item.category}
                  </span>

                  <h3 style={{ fontWeight: 800, marginTop: '1rem', marginBottom: '0.6rem', fontSize: '1.1rem', color: '#0F172A' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.875rem', lineHeight: 1.65, marginBottom: '1rem' }}>
                    {expanded === item.id ? item.desc : item.desc.slice(0, 90) + '...'}
                  </p>

                  <div style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={12} /> {item.region}
                  </div>

                  <button
                    id={`read-${item.id}`}
                    onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                    className="btn btn-outline btn-sm"
                    style={{ borderColor: '#0E7490', color: '#0E7490' }}
                  >
                    {expanded === item.id ? '← Ringkas' : 'Baca Selengkapnya →'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#94A3B8' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <Search size={48} color="#94A3B8" />
              </div>
              <p style={{ fontSize: '1.1rem' }}>Tidak ada hasil yang ditemukan.</p>
              <p style={{ fontSize: '0.9rem' }}>Coba ubah kata kunci atau filter kategori.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
