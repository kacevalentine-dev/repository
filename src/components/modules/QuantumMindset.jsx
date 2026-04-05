import { useState } from 'react';
import { Sparkles, Plus, RefreshCw, Leaf, Moon, Sun, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { AFFIRMATIONS, QUOTES } from '../../data/initialData';

const MANIFESTATION_PROMPTS = [
  "I am stepping into the version of myself who has already achieved: _______",
  "The feeling I want to embody today is _______ because _______",
  "One quantum shift I can make today to align with my highest vision is _______",
  "The evidence I see that my desires are already in motion: _______",
  "I choose to release the story that _______ and replace it with _______",
  "If I already had everything I wanted, how would I show up today? I would _______",
  "What I am most grateful for right now, even before the full manifestation: _______",
  "The action my future self would take today is _______",
];

const QUANTUM_EXERCISES = [
  {
    id: 1,
    title: 'Future Self Visualization',
    duration: '5 min',
    emoji: '🔮',
    description: 'Close your eyes. See your life 12 months from now as if it\'s already happened. Feel the emotions, see the environment, hear the sounds. Make it vivid.',
  },
  {
    id: 2,
    title: '5×55 Manifestation',
    duration: '10 min',
    emoji: '✍️',
    description: 'Write one specific manifestation statement 55 times for 5 consecutive days. This reprograms your subconscious through focused repetition.',
  },
  {
    id: 3,
    title: 'State Shifting Breath',
    duration: '3 min',
    emoji: '🌬️',
    description: '4-7-8 breathing: Inhale 4 counts, hold 7, exhale 8. Repeat 4 times. Shifts your nervous system from stress to possibility.',
  },
  {
    id: 4,
    title: 'Quantum Gratitude Scan',
    duration: '5 min',
    emoji: '💫',
    description: 'List 10 things you\'re grateful for — but feel each one deeply before writing the next. True gratitude is a frequency, not a list.',
  },
];

const MEDITATION_TYPES = [
  { id: 'visualization', label: 'Visualization', emoji: '🔮', description: 'Future self & outcomes' },
  { id: 'gratitude', label: 'Gratitude', emoji: '💛', description: 'Abundance & appreciation' },
  { id: 'breath', label: 'Breathwork', emoji: '🌬️', description: 'Calm & clarity' },
  { id: 'affirmation', label: 'Affirmation', emoji: '✨', description: 'Identity reprogramming' },
  { id: 'body-scan', label: 'Body Scan', emoji: '🌿', description: 'Presence & release' },
];

export default function QuantumMindset() {
  const [journalEntries, setJournalEntries] = useState([
    {
      id: 1,
      date: '2026-04-04',
      type: 'manifestation',
      prompt: MANIFESTATION_PROMPTS[0],
      content: 'I am stepping into the version of myself who has released the debut album, reached 100K followers, and is coaching clients I truly love. She wakes up excited, she moves with purpose, she creates from overflow.',
      mood: '🔥',
    },
    {
      id: 2,
      date: '2026-04-03',
      type: 'gratitude',
      prompt: 'What am I grateful for today?',
      content: 'The clarity I have about my music, the clients who trust me, the fact that I can build this life on my own terms. The morning. The possibility in every single day.',
      mood: '💫',
    },
  ]);
  const [activeEntry, setActiveEntry] = useState(null);
  const [newEntry, setNewEntry] = useState({ type: 'manifestation', content: '', mood: '✨' });
  const [currentPrompt, setCurrentPrompt] = useState(MANIFESTATION_PROMPTS[0]);
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [affirmation, setAffirmation] = useState(AFFIRMATIONS[0]);
  const [completedExercises, setCompletedExercises] = useState({});
  const [intentions, setIntentions] = useState([
    { id: 1, text: 'Release Ocean Static single by May 12', category: 'music', date: '2026-04-01', manifestations: 3 },
    { id: 2, text: 'Grow TikTok to 15K followers by June', category: 'brand', date: '2026-04-01', manifestations: 1 },
    { id: 3, text: 'Feel financially free — income exceeds $10K/mo', category: 'finance', date: '2026-04-01', manifestations: 2 },
  ]);
  const [newIntention, setNewIntention] = useState('');

  const shufflePrompt = () => {
    const others = MANIFESTATION_PROMPTS.filter(p => p !== currentPrompt);
    setCurrentPrompt(others[Math.floor(Math.random() * others.length)]);
  };

  const saveEntry = () => {
    if (!newEntry.content.trim()) return;
    setJournalEntries(prev => [{
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      type: newEntry.type,
      prompt: newEntry.type === 'manifestation' ? currentPrompt : '',
      content: newEntry.content,
      mood: newEntry.mood,
    }, ...prev]);
    setNewEntry({ type: 'manifestation', content: '', mood: '✨' });
    setShowNewEntry(false);
  };

  const addIntention = () => {
    if (!newIntention.trim()) return;
    setIntentions(prev => [...prev, {
      id: Date.now(),
      text: newIntention,
      category: 'personal',
      date: new Date().toISOString().split('T')[0],
      manifestations: 0,
    }]);
    setNewIntention('');
  };

  const categoryColors = {
    music: 'var(--purple-500)', brand: 'var(--pink-500)',
    finance: '#16a34a', personal: 'var(--grey-600)',
  };

  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, var(--purple-400), var(--purple-600))',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Sparkles size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Quantum Mindset</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Manifestation, journaling & spiritual alignment</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Daily Affirmation */}
        <div className="card" style={{ background: 'linear-gradient(135deg, var(--purple-100), var(--pink-50))', gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ fontSize: 32 }}>✨</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--purple-500)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                Today's Affirmation
              </div>
              <p style={{
                fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                fontSize: 18, color: 'var(--grey-800)', lineHeight: 1.7,
              }}>
                "{affirmation}"
              </p>
            </div>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setAffirmation(AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)])}
            >
              <RefreshCw size={13} />
            </button>
          </div>
        </div>

        {/* Manifestation Journal */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="section-header">
            <div>
              <div className="card-title">Manifestation & Reflection Journal</div>
              <div className="card-subtitle">Quantum experiments, intentions & gratitude</div>
            </div>
            <button className="btn btn-purple btn-sm" onClick={() => setShowNewEntry(true)}>
              <Plus size={13} /> New Entry
            </button>
          </div>

          {showNewEntry && (
            <div style={{
              background: 'linear-gradient(135deg, var(--purple-100), var(--pink-50))',
              border: '1px solid var(--purple-200)',
              borderRadius: 14, padding: 20, marginBottom: 20,
            }}>
              <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
                {['manifestation', 'gratitude', 'reflection', 'quantum'].map(type => (
                  <button key={type} onClick={() => setNewEntry(p => ({ ...p, type }))} style={{
                    padding: '5px 13px', borderRadius: 99, border: 'none',
                    background: newEntry.type === type ? 'var(--purple-500)' : 'white',
                    color: newEntry.type === type ? 'white' : 'var(--grey-600)',
                    fontSize: 12, fontWeight: 500, cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    boxShadow: newEntry.type === type ? '0 2px 8px rgba(168,85,247,0.3)' : 'none',
                  }}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>

              {newEntry.type === 'manifestation' && (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--purple-700)' }}>Prompt</span>
                    <button className="btn btn-ghost btn-sm" onClick={shufflePrompt}><RefreshCw size={11} /></button>
                  </div>
                  <div style={{
                    background: 'white', borderRadius: 10,
                    padding: '10px 14px', fontSize: 13, color: 'var(--grey-700)',
                    fontStyle: 'italic', lineHeight: 1.6,
                    border: '1px solid var(--purple-200)',
                  }}>
                    {currentPrompt}
                  </div>
                </div>
              )}

              <textarea
                className="textarea"
                style={{ minHeight: 120, background: 'white' }}
                placeholder={
                  newEntry.type === 'manifestation' ? 'Write from the perspective of your future self — present tense, fully felt...' :
                  newEntry.type === 'gratitude' ? 'Feel each one before writing the next. True gratitude is a frequency...' :
                  newEntry.type === 'reflection' ? 'What happened today? What did you learn? What will you do differently?' :
                  'Describe your quantum experiment — the intention, the action, the result...'
                }
                value={newEntry.content}
                onChange={e => setNewEntry(p => ({ ...p, content: e.target.value }))}
              />

              <div style={{ display: 'flex', gap: 8, marginTop: 12, alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Mood:</span>
                {['✨', '🔥', '💫', '🌙', '🌿', '💜', '🌊', '⚡'].map(emoji => (
                  <button key={emoji} onClick={() => setNewEntry(p => ({ ...p, mood: emoji }))} style={{
                    width: 30, height: 30, borderRadius: 8,
                    border: `1px solid ${newEntry.mood === emoji ? 'var(--purple-300)' : 'var(--grey-200)'}`,
                    background: newEntry.mood === emoji ? 'var(--purple-100)' : 'white',
                    cursor: 'pointer', fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {emoji}
                  </button>
                ))}
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => setShowNewEntry(false)}>Cancel</button>
                  <button className="btn btn-purple btn-sm" onClick={saveEntry}><Check size={13} /> Save</button>
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {journalEntries.map(entry => (
              <div key={entry.id} style={{
                background: 'var(--grey-50)',
                border: '1px solid var(--grey-100)',
                borderLeft: `3px solid ${entry.type === 'manifestation' ? 'var(--purple-400)' : entry.type === 'gratitude' ? 'var(--pink-400)' : 'var(--grey-300)'}`,
                borderRadius: '0 12px 12px 0',
                padding: '14px 18px',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
                onClick={() => setActiveEntry(activeEntry === entry.id ? null : entry.id)}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--pink-50)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--grey-50)'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: activeEntry === entry.id ? 10 : 0 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 18 }}>{entry.mood}</span>
                    <div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-800)', textTransform: 'capitalize' }}>
                        {entry.type}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--text-secondary)', marginLeft: 8 }}>{entry.date}</span>
                    </div>
                  </div>
                  {activeEntry === entry.id ? <ChevronUp size={14} color="var(--grey-400)" /> : <ChevronDown size={14} color="var(--grey-400)" />}
                </div>
                {activeEntry === entry.id && (
                  <div>
                    {entry.prompt && (
                      <p style={{ fontSize: 12, fontStyle: 'italic', color: 'var(--purple-600)', marginBottom: 8, lineHeight: 1.5 }}>
                        {entry.prompt}
                      </p>
                    )}
                    <p style={{ fontSize: 13, color: 'var(--grey-700)', lineHeight: 1.7 }}>{entry.content}</p>
                  </div>
                )}
                {activeEntry !== entry.id && (
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.5 }}>
                    {entry.content.slice(0, 100)}...
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quantum Exercises */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 4 }}>Quantum Exercises</div>
          <div className="card-subtitle">Practices to shift your state and align your frequency</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {QUANTUM_EXERCISES.map(ex => (
              <div key={ex.id} style={{
                background: completedExercises[ex.id] ? 'linear-gradient(135deg, #dcfce7, #f0fdf4)' : 'var(--grey-50)',
                border: `1px solid ${completedExercises[ex.id] ? '#bbf7d0' : 'var(--grey-100)'}`,
                borderRadius: 12, padding: '14px 16px',
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 22 }}>{ex.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--grey-800)' }}>{ex.title}</span>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{ex.duration}</span>
                        <button
                          onClick={() => setCompletedExercises(prev => ({ ...prev, [ex.id]: !prev[ex.id] }))}
                          style={{
                            width: 22, height: 22, borderRadius: 6,
                            border: `1px solid ${completedExercises[ex.id] ? '#16a34a' : 'var(--grey-300)'}`,
                            background: completedExercises[ex.id] ? '#16a34a' : 'white',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}
                        >
                          {completedExercises[ex.id] && <Check size={12} color="white" />}
                        </button>
                      </div>
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{ex.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Intention Tracking */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 4 }}>Intention Tracking</div>
          <div className="card-subtitle">Your active manifestations & quantum goals</div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <input
              className="input"
              placeholder="Set a new intention..."
              value={newIntention}
              onChange={e => setNewIntention(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') addIntention(); }}
            />
            <button className="btn btn-purple btn-sm" onClick={addIntention}>
              <Plus size={13} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {intentions.map(int => (
              <div key={int.id} style={{
                background: 'linear-gradient(135deg, var(--purple-100), var(--pink-50))',
                border: '1px solid var(--purple-200)',
                borderRadius: 12, padding: '12px 16px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--grey-800)', lineHeight: 1.5, flex: 1 }}>
                    {int.text}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className="tag" style={{
                    background: categoryColors[int.category] + '15',
                    borderColor: categoryColors[int.category] + '30',
                    color: categoryColors[int.category],
                  }}>
                    {int.category}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                    {int.manifestations} manifestation{int.manifestations !== 1 ? 's' : ''}
                  </span>
                  <button
                    onClick={() => setIntentions(prev => prev.map(i => i.id === int.id ? { ...i, manifestations: i.manifestations + 1 } : i))}
                    style={{
                      marginLeft: 'auto', fontSize: 11, padding: '2px 8px',
                      background: 'var(--purple-500)', color: 'white',
                      border: 'none', borderRadius: 99, cursor: 'pointer',
                      fontFamily: 'var(--font-sans)',
                    }}
                  >
                    + Journal it
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
