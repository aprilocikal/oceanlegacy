import React, { useState } from 'react';
import indonesiaMap from '../assets/indonesia_map.png';
import {
  MapPin,
  Anchor,
  Fish,
  Waves,
  Flower2,
  Compass,
  Map,
  BookOpen,
  Sprout,
  Home as HomeIcon,
  Leaf,
  BookText
} from 'lucide-react';

const regions = [
  {
    id: 'pangandaran', name: 'Pangandaran', province: 'Jawa Barat',
    knowledge: 245, volunteers: 32, communities: 5, mangrove: '1.250',
    emoji: 'beach', color: '#06B6D4',
    traditions: ['Hajat Laut', 'Festival Nelayan', 'Sedekah Laut'],
    stories: ['Legenda Pantai Selatan', 'Kisah Para Nelayan Pangandaran'],
    knowledge_items: ['Membaca cuaca dari awan', 'Musim ikan layur', 'Teknik menjala tradisional'],
    coords: { x: '36.5%', y: '68.5%' },
  },
  {
    id: 'makassar', name: 'Makassar', province: 'Sulawesi Selatan',
    knowledge: 312, volunteers: 48, communities: 8, mangrove: '2.100',
    emoji: 'anchor', color: '#F97316',
    traditions: ['Pelayaran Pinisi', 'Festival Bugis', 'Upacara Andeguru'],
    stories: ['Kisah Pelaut Bugis', 'Legenda Sawerigading', 'Cerita Kapal Pinisi'],
    knowledge_items: ['Navigasi bintang tradisional', 'Pembuatan kapal Pinisi', 'Pola angin musim'],
    coords: { x: '58.5%', y: '64.5%' },
  },
  {
    id: 'raja-ampat', name: 'Raja Ampat', province: 'Papua Barat Daya',
    knowledge: 189, volunteers: 27, communities: 4, mangrove: '950',
    emoji: 'fish', color: '#22C55E',
    traditions: ['Sasi Laut', 'Ritual Pemanggil Ikan', 'Pesta Nelayan Raja Ampat'],
    stories: ['Legenda Pulau Misool', 'Kisah Penjaga Terumbu Karang'],
    knowledge_items: ['Sistem Sasi untuk konservasi', 'Pengenalan spesies ikan endemik', 'Navigasi antar pulau'],
    coords: { x: '78.5%', y: '51.5%' },
  },
  {
    id: 'maluku', name: 'Maluku', province: 'Maluku',
    knowledge: 278, volunteers: 41, communities: 7, mangrove: '1.800',
    emoji: 'waves', color: '#A855F7',
    traditions: ['Festival Pukul Sapu', 'Meti Kei', 'Upacara Cuci Negeri'],
    stories: ['Kisah Kapitan Pattimura', 'Legenda Bandanaira', 'Cerita Pelaut Banda'],
    knowledge_items: ['Rempah-rempah pesisir', 'Teknik menangkap ikan tuna', 'Navigasi antar kepulauan'],
    coords: { x: '73.5%', y: '59.5%' },
  },
  {
    id: 'bali', name: 'Bali', province: 'Bali',
    knowledge: 167, volunteers: 23, communities: 6, mangrove: '720',
    emoji: 'flower', color: '#EF4444',
    traditions: ['Upacara Melasti', 'Ngaben di Pesisir', 'Festival Jukung'],
    stories: ['Legenda Tanah Lot', 'Kisah Nelayan Jimbaran'],
    knowledge_items: ['Ritual sebelum melaut', 'Pembuatan jukung tradisional', 'Sistem subak pesisir'],
    coords: { x: '49%', y: '71%' },
  },
  {
    id: 'madura', name: 'Madura', province: 'Jawa Timur',
    knowledge: 198, volunteers: 29, communities: 5, mangrove: '860',
    emoji: 'fishing', color: '#D97706',
    traditions: ['Karapan Sapi Pesisir', 'Festival Nelayan Madura', 'Tradisi Rokat Tase'],
    stories: ['Legenda Madura', 'Kisah Nelayan Tangguh Madura'],
    knowledge_items: ['Teknik memancing di laut dalam', 'Membaca arus laut', 'Pembuatan perahu kayu'],
    coords: { x: '45.5%', y: '69.5%' },
  },
];

const renderRegionIcon = (iconName, size = 16, color = 'currentColor') => {
  switch (iconName) {
    case 'beach':
      return <MapPin size={size} color={color} />;
    case 'anchor':
      return <Anchor size={size} color={color} />;
    case 'fish':
      return <Fish size={size} color={color} />;
    case 'waves':
      return <Waves size={size} color={color} />;
    case 'flower':
      return <Flower2 size={size} color={color} />;
    case 'fishing':
      return <Compass size={size} color={color} />;
    default:
      return <MapPin size={size} color={color} />;
  }
};

export default function InteractiveMap() {
  const [selected, setSelected] = useState(regions[0]);
  const [activeTab, setActiveTab] = useState('traditions');

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(135deg, #0A1628, #0D2E4E, #0B4F6C)',
        padding: '4rem 1.5rem', color: 'white', textAlign: 'center',
      }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <Map size={48} color="#06B6D4" />
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: '1rem' }}>
            Interactive Map
          </h1>
          <p style={{ opacity: 0.9, maxWidth: '550px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Jelajahi pengetahuan, budaya, tradisi, dan cerita masyarakat pesisir Indonesia berdasarkan wilayah geografis.
          </p>
        </div>
      </section>

      {/* MAP + DETAIL */}
      <section className="section" style={{ background: 'linear-gradient(160deg, #041C32 0%, #0A2540 100%)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.3fr)', gap: '2rem', alignItems: 'start' }} className="map-grid">

            {/* Region Selector */}
            <div>
              <h2 style={{ color: '#06B6D4', fontWeight: 800, marginBottom: '1.5rem', fontSize: '1.1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Pilih Wilayah Pesisir
              </h2>

              {/* Decorative Map */}
              <div style={{
                backgroundImage: `url(${indonesiaMap})`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '1.5rem',
                minHeight: '380px',
                position: 'relative',
                marginBottom: '1.5rem',
                overflow: 'hidden',
                boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8)',
                backgroundColor: '#030712', // Pure deep dark background
              }}>
                <span style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1.25rem',
                  background: 'rgba(10, 22, 40, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '30px',
                  padding: '0.4rem 1rem',
                  color: 'white',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  backdropFilter: 'blur(5px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  pointerEvents: 'none',
                  zIndex: 10
                }}>
                  <Map size={14} color="#06B6D4" /> Peta Pengetahuan Nusantara
                </span>

                {regions.map(region => (
                  <button
                    key={region.id}
                    onClick={() => setSelected(region)}
                    style={{
                      position: 'absolute', top: region.coords.y, left: region.coords.x,
                      transform: 'translate(-50%,-50%)', cursor: 'pointer', border: 'none',
                      background: 'none', padding: 0,
                      zIndex: 20
                    }}
                  >
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        width: selected.id === region.id ? '22px' : '14px',
                        height: selected.id === region.id ? '22px' : '14px',
                        background: selected.id === region.id ? region.color : 'rgba(255,255,255,0.7)',
                        borderRadius: '50%', border: '3px solid white',
                        boxShadow: `0 0 0 ${selected.id === region.id ? '8px' : '3px'} ${region.color}40`,
                        transition: 'all 0.3s', margin: '0 auto',
                      }} />
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'white', fontSize: '0.65rem', marginTop: '3px',
                        fontWeight: 700, whiteSpace: 'nowrap',
                        opacity: selected.id === region.id ? 1 : 0.7,
                        background: selected.id === region.id ? 'rgba(10, 22, 40, 0.85)' : 'rgba(0,0,0,0.6)',
                        padding: '2px 6px', borderRadius: '4px',
                        border: selected.id === region.id ? `1px solid ${region.color}` : '1px solid transparent'
                      }}>
                        {renderRegionIcon(region.emoji, 10, 'white')} {region.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Region list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {regions.map(region => (
                  <div
                    key={region.id}
                    onClick={() => setSelected(region)}
                    className="map-region"
                    style={{
                      background: selected.id === region.id ? `${region.color}20` : 'rgba(255,255,255,0.05)',
                      borderColor: selected.id === region.id ? region.color : 'rgba(255,255,255,0.1)',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '0.875rem 1.25rem',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ color: region.color }}>{renderRegionIcon(region.emoji, 20)}</div>
                      <div>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{region.name}</span>
                        <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{region.province}</span>
                      </div>
                    </div>
                    <span style={{
                      background: `${region.color}30`, color: region.color,
                      padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700,
                      display: 'inline-flex', alignItems: 'center', gap: '0.25rem'
                    }}>
                      {region.knowledge} <BookOpen size={12} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detail Panel */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.06)', backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '1.5rem',
              padding: '2rem', color: 'white',
            }}>
              {/* Header */}
              <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: `${selected.color}20`, padding: '1rem', borderRadius: '1rem', color: selected.color }}>
                  {renderRegionIcon(selected.emoji, 32)}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 900 }}>{selected.name}</h2>
                  <p style={{ opacity: 0.65, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14} /> {selected.province}</p>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
                {[
                  { icon: <BookOpen size={20} />, val: selected.knowledge, label: 'Pengetahuan' },
                  { icon: <Sprout size={20} />, val: selected.volunteers, label: 'Relawan' },
                  { icon: <HomeIcon size={20} />, val: selected.communities, label: 'Komunitas' },
                  { icon: <Leaf size={20} />, val: `${selected.mangrove} pohon`, label: 'Mangrove' },
                ].map((s, i) => (
                  <div key={i} style={{
                    background: 'rgba(255, 255, 255, 0.07)', borderRadius: '0.875rem',
                    padding: '1rem', textAlign: 'center',
                  }}>
                    <div style={{ color: selected.color, display: 'flex', justifyContent: 'center', marginBottom: '0.25rem' }}>{s.icon}</div>
                    <div style={{ fontWeight: 800, color: selected.color, fontSize: '1.1rem' }}>{s.val}</div>
                    <div style={{ opacity: 0.65, fontSize: '0.75rem' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {['traditions', 'stories', 'knowledge'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      flex: 1, padding: '0.65rem 0.5rem', borderRadius: '0.75rem', border: 'none',
                      cursor: 'pointer', fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.8rem',
                      background: activeTab === tab ? selected.color : 'rgba(255, 255, 255, 0.08)',
                      color: 'white', transition: 'all 0.2s', textTransform: 'capitalize',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem'
                    }}
                  >
                    {tab === 'traditions' ? <Waves size={14} /> : tab === 'stories' ? <BookText size={14} /> : <Compass size={14} />}
                    {tab === 'traditions' ? 'Tradisi' : tab === 'stories' ? 'Cerita' : 'Pengetahuan'}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {(activeTab === 'traditions' ? selected.traditions
                  : activeTab === 'stories' ? selected.stories
                  : selected.knowledge_items
                ).map((item, i) => (
                  <div key={i} style={{
                    background: 'rgba(255, 255, 255, 0.06)', borderRadius: '0.875rem',
                    padding: '0.875rem 1.25rem', borderLeft: `3px solid ${selected.color}`,
                    fontSize: '0.9rem', lineHeight: 1.5,
                  }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .map-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
