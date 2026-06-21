import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Waves,
  Shell,
  Moon,
  Fish,
  Flower2,
  Anchor,
  Sparkles,
  BookText,
  Compass,
  ArrowRight,
  User,
  CheckCircle,
  RotateCcw,
  CloudLightning,
  Sun,
  Lock,
  Megaphone,
  TrendingUp,
  History,
  Mic,
  Eye,
  MapPin,
  Flame,
  Leaf
} from 'lucide-react';

const questions = [
  {
    id: 1,
    icon: <Waves size={36} color="#67E8F9" />,
    question: 'Would you choose a dramatic storm or the calm after the rain?',
    options: [
      { text: 'Storm — bold and electric', icon: <CloudLightning size={16} /> },
      { text: 'Calm — peaceful and clear', icon: <Sun size={16} /> }
    ],
    points: ['navigator', 'guardian'],
  },
  {
    id: 2,
    icon: <Shell size={36} color="#F97316" />,
    question: 'Do you usually keep your feelings to yourself or say them out loud?',
    options: [
      { text: 'Keep them — I process alone', icon: <Lock size={16} /> },
      { text: 'Say them — I communicate openly', icon: <Megaphone size={16} /> }
    ],
    points: ['guardian', 'storyteller'],
  },
  {
    id: 3,
    icon: <Moon size={36} color="#A855F7" />,
    question: 'At 2 a.m., are you thinking about the future or the past?',
    options: [
      { text: 'Future — I dream and plan ahead', icon: <TrendingUp size={16} /> },
      { text: 'Past — I reflect and remember', icon: <History size={16} /> }
    ],
    points: ['navigator', 'healer'],
  },
  {
    id: 4,
    icon: <Fish size={36} color="#22C55E" />,
    question: 'In a crowd, are you the loud one or the quiet observer?',
    options: [
      { text: 'Loud — I love connecting with people', icon: <Mic size={16} /> },
      { text: 'Observer — I watch and absorb', icon: <Eye size={16} /> }
    ],
    points: ['storyteller', 'guardian'],
  },
  {
    id: 5,
    icon: <Flower2 size={36} color="#EC4899" />,
    question: 'What would hurt you more to lose?',
    options: [
      { text: 'Stories — the tales that define us', icon: <BookText size={16} /> },
      { text: 'Places — the land and sea we belong to', icon: <MapPin size={16} /> }
    ],
    points: ['storyteller', 'fisherman'],
  },
  {
    id: 6,
    icon: <Anchor size={36} color="#F59E0B" />,
    question: 'How do you face a big challenge?',
    options: [
      { text: 'Head-on — fearless and decisive', icon: <Flame size={16} /> },
      { text: 'Steadily — patient and persistent', icon: <Leaf size={16} /> }
    ],
    points: ['navigator', 'fisherman'],
  },
  {
    id: 7,
    icon: <Waves size={36} color="#06B6D4" />,
    question: 'Your role in a community is usually?',
    options: [
      { text: 'The leader who sets direction', icon: <Compass size={16} /> },
      { text: 'The healer who brings people together', icon: <Flower2 size={16} /> }
    ],
    points: ['navigator', 'healer'],
  },
];

const archetypes = {
  navigator: {
    name: 'Bugis Navigator',
    icon: <Anchor size={48} />,
    quote: 'The horizon exists to be explored.',
    strengths: ['Leadership', 'Courage', 'Curiosity', 'Vision'],
    desc: 'Inspired by the legendary Bugis sailors who navigated vast oceans using courage, knowledge, and stars.',
    color: '#0B4F6C',
    gradient: 'linear-gradient(135deg, #0B4F6C, #0E7490, #06B6D4)',
  },
  guardian: {
    name: 'Bajo Guardian',
    icon: <Waves size={48} />,
    quote: 'Protect what gives life.',
    strengths: ['Loyalty', 'Protection', 'Calmness', 'Devotion'],
    desc: 'The Bajo people live on the sea, protecting the ocean and their community with unwavering dedication.',
    color: '#166534',
    gradient: 'linear-gradient(135deg, #14532D, #166534, #22C55E)',
  },
  storyteller: {
    name: 'Mandar Storyteller',
    icon: <BookText size={48} />,
    quote: 'Stories keep memories alive.',
    strengths: ['Creativity', 'Communication', 'Tradition', 'Memory'],
    desc: 'The Mandar community preserves knowledge through generations of storytelling and artistic expression.',
    color: '#7C3AED',
    gradient: 'linear-gradient(135deg, #4C1D95, #7C3AED, #A855F7)',
  },
  fisherman: {
    name: 'Madura Fisherman',
    icon: <Compass size={48} />,
    quote: 'Every storm teaches a new direction.',
    strengths: ['Resilience', 'Adaptability', 'Persistence', 'Strength'],
    desc: 'Madura fishermen embody toughness and adaptability, never giving up against the forces of nature.',
    color: '#D97706',
    gradient: 'linear-gradient(135deg, #92400E, #D97706, #F59E0B)',
  },
  healer: {
    name: 'Javanese Coastal Healer',
    icon: <Flower2 size={48} />,
    quote: 'Healing begins with understanding.',
    strengths: ['Empathy', 'Wisdom', 'Peace', 'Balance'],
    desc: 'Coastal healers of Java blend ancient wisdom with compassionate care for their communities.',
    color: '#BE185D',
    gradient: 'linear-gradient(135deg, #831843, #BE185D, #EC4899)',
  },
};

export default function Quiz() {
  const [stage, setStage] = useState('intro'); // intro | quiz | result
  const [username, setUsername] = useState('');
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({ navigator: 0, guardian: 0, storyteller: 0, fisherman: 0, healer: 0 });
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleStart = () => {
    if (!username.trim()) {
      alert('Masukkan namamu terlebih dahulu!');
      return;
    }
    setStage('quiz');
  };

  const handleAnswer = (index) => {
    if (selected !== null) return;
    setSelected(index);
    const q = questions[currentQ];
    const newScores = { ...scores, [q.points[index]]: scores[q.points[index]] + 1 };
    setScores(newScores);

    setTimeout(() => {
      setSelected(null);
      if (currentQ + 1 < questions.length) {
        setCurrentQ(currentQ + 1);
      } else {
        const winner = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
        setResult(winner);
        localStorage.setItem('olb_archetype', winner);
        localStorage.setItem('olb_username', username);
        setStage('result');
      }
    }, 600);
  };

  const progress = ((currentQ) / questions.length) * 100;
  const archetype = result ? archetypes[result] : null;

  return (
    <div style={{
      paddingTop: '70px', minHeight: '100vh',
      background: 'linear-gradient(160deg, #071E3D 0%, #0F4C75 50%, #3282B8 100%)',
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '3rem 1.5rem' }}>

        {/* INTRO */}
        {stage === 'intro' && (
          <div className="glass-card fade-in-up" style={{ padding: '3rem', textAlign: 'center', background: 'rgba(10, 22, 40, 0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Waves size={64} color="#67E8F9" />
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>
              Ocean Identity Quiz
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.7 }}>
              Setiap manusia memiliki jati diri baharinya masing-masing. Jawablah 7 pertanyaan singkat ini untuk menemukan **Ocean Archetype** Anda.
            </p>
            <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
              <User size={18} color="#94A3B8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                id="quiz-name-input"
                type="text"
                placeholder="Masukkan nama lengkap Anda..."
                value={username}
                onChange={e => setUsername(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleStart()}
                className="form-input"
                style={{ textAlign: 'left', paddingLeft: '2.75rem', fontSize: '1.05rem', background: 'rgba(255,255,255,0.95)', borderRadius: '50px' }}
              />
            </div>
            <button
              id="start-quiz-btn"
              onClick={handleStart}
              className="btn btn-lg"
              style={{ width: '100%', justifyContent: 'center', fontSize: '1.1rem', padding: '1rem', background: 'linear-gradient(135deg, #F97316, #EA580C)', color: 'white', border: 'none', borderRadius: '50px', fontWeight: 700, boxShadow: '0 4px 15px rgba(234, 88, 12, 0.3)' }}
            >
              Mulai Quiz Identitas Bahari
            </button>

            {/* Archetype Preview */}
            <div style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.75rem' }}>
              {Object.entries(archetypes).map(([key, arch], i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.05)', borderRadius: '1rem',
                  padding: '1.25rem 0.75rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)',
                }}>
                  <div style={{ color: '#67E8F9', display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>{arch.icon}</div>
                  <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.78rem', fontWeight: 600, lineHeight: 1.3 }}>{arch.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QUIZ */}
        {stage === 'quiz' && (
          <div className="glass-card fade-in-up" style={{ padding: '2.5rem', background: 'rgba(10, 22, 40, 0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1.5rem' }}>
            {/* Progress */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', fontWeight: 600 }}>
                  Question {currentQ + 1} of {questions.length}
                </span>
                <span style={{ color: '#67E8F9', fontWeight: 700, fontSize: '0.875rem' }}>
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="progress-bar" style={{ background: 'rgba(255,255,255,0.1)' }}>
                <div className="progress-fill" style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #67E8F9, #06B6D4)' }} />
              </div>
            </div>

            {/* Question */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
                {questions[currentQ].icon}
              </div>
              <h2 style={{ color: 'white', fontWeight: 700, fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', lineHeight: 1.4 }}>
                {questions[currentQ].question}
              </h2>
            </div>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {questions[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  id={`quiz-option-${i}`}
                  onClick={() => handleAnswer(i)}
                  className="quiz-option"
                  style={{
                    borderColor: selected === i ? '#67E8F9' : 'rgba(255,255,255,0.15)',
                    background: selected === i ? 'rgba(6, 182, 212, 0.25)' : 'rgba(255,255,255,0.06)',
                    transform: selected === i ? 'translateX(8px)' : '',
                    borderRadius: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1.1rem 1.75rem'
                  }}
                >
                  <span style={{ display: 'flex', color: '#67E8F9' }}>{opt.icon}</span>
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* RESULT */}
        {stage === 'result' && archetype && (
          <div className="fade-in-up">
            <div style={{
              background: archetype.gradient,
              borderRadius: '2.5rem',
              padding: 'clamp(2rem, 5vw, 3rem)',
              color: 'white',
              boxShadow: '0 30px 80px rgba(0,0,0,0.4)',
              textAlign: 'center',
              marginBottom: '1.5rem',
            }}>
              <p style={{ opacity: 0.7, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Your Ocean Identity
              </p>
              <p style={{ fontSize: '1.15rem', marginBottom: '0.5rem', opacity: 0.85 }}>{username}</p>

              <div style={{ display: 'flex', justifyContent: 'center', margin: '1.5rem 0', color: 'white' }}>
                {archetype.icon}
              </div>
              <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 900, marginBottom: '0.75rem', color: 'white' }}>
                {archetype.name}
              </h1>
              <p style={{ fontSize: '1.15rem', fontStyle: 'italic', opacity: 0.9, marginBottom: '2rem' }}>
                "{archetype.quote}"
              </p>

              {/* Strengths */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
                {archetype.strengths.map((s, i) => (
                  <span key={i} style={{
                    background: 'rgba(255,255,255,0.2)', padding: '0.4rem 1rem',
                    borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600,
                  }}>
                    {s}
                  </span>
                ))}
              </div>

              {/* Heritage Status */}
              <div style={{
                background: 'rgba(255,255,255,0.15)', borderRadius: '1rem',
                padding: '0.875rem 1.5rem', marginBottom: '2rem',
                border: '1px solid rgba(255,255,255,0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Sprout size={16} /> Active Heritage Keeper
              </div>

              <p style={{ opacity: 0.8, fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                {archetype.desc}
              </p>

              <button
                id="view-wrapped-btn"
                onClick={() => navigate('/wrapped')}
                className="btn btn-lg"
                style={{ width: '100%', background: 'white', color: archetype.color, fontWeight: 800, justifyContent: 'center', borderRadius: '50px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <Sparkles size={18} /> Lihat Ocean Legacy Wrapped
              </button>
            </div>

            <button
              id="retake-quiz-btn"
              onClick={() => { setStage('intro'); setCurrentQ(0); setScores({ navigator:0, guardian:0, storyteller:0, fisherman:0, healer:0 }); setUsername(''); setResult(null); }}
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'center', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <RotateCcw size={16} /> Ulangi Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
