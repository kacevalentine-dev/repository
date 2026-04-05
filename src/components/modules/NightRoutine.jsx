import { useState } from 'react';
import { Moon, Star, Check, RefreshCw, ChevronRight, Sparkles, Plus, ArrowRight } from 'lucide-react';
import { QUOTES, PRIORITIES_SAMPLE } from '../../data/initialData';

const WIN_PROMPTS = [
  "What's one thing I'm genuinely proud of today?",
  "How did I show up powerfully today, even imperfectly?",
  "What moment today felt most aligned with my vision?",
  "What evidence did I see today that my desires are manifesting?",
];

const LESSON_PROMPTS = [
  "What would I do differently if I could replay today?",
  "What did today teach me about myself?",
  "Where did I play small — and what would boldness have looked like?",
  "What pattern am I noticing that I want to consciously change?",
];

const GRATITUDE_PROMPTS = [
  "I am grateful for the small things today, like...",
  "Who helped me, inspired me, or held space for me today?",
  "What about today's challenges am I grateful for in hindsight?",
  "What is working beautifully in my life that I sometimes overlook?",
];

const WIND_DOWN = [
  { id: 1, label: 'Put phone to bed (DND on)', emoji: '📵', done: false },
  { id: 2, label: 'Light stretch or yin yoga', emoji: '🧘', done: false },
  { id: 3, label: 'Magnesium / supplements', emoji: '💊', done: false },
  { id: 4, label: 'Dim lights + no screens 30 min', emoji: '🕯️', done: false },
  { id: 5, label: 'Read or listen (no social)', emoji: '📚', done: false },
  { id: 6, label: 'Gratitude — 3 things', emoji: '🙏', done: false },
];

export default function NightRoutine() {
  const [reflection, setReflection] = useState({ wins: '', lessons: '', gratitude: '', tomorrowPriorities: '' });
  const [windDown, setWindDown] = useState(WIND_DOWN);
  const [tomorrowItems, setTomorrowItems] = useState([
    { id: 1, text: '', impact: 'high', area: 'client' },
    { id: 2, text: '', impact: 'high', area: 'music' },
    { id: 3, text: '', impact: 'med', area: 'brand' },
  ]);
  const [saved, setSaved] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  const [winPrompt] = useState(WIN_PROMPTS[Math.floor(Math.random() * WIN_PROMPTS.length)]);
  const [lessonPrompt] = useState(LESSON_PROMPTS[Math.floor(Math.random() * LESSON_PROMPTS.length)]);
  const [gratitudePrompt] = useState(GRATITUDE_PROMPTS[Math.floor(Math.random() * GRATITUDE_PROMPTS.length)]);

  const toggleWindDown = (id) => setWindDown(prev => prev.map(w => w.id === id ? { ...w, done: !w.done } : w));
  const completedWindDown = windDown.filter(w => w.done).length;

  const updatePriority = (id, field, value) => {
    setTomorrowItems(prev => prev.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  const saveReflection = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const areaEmoji = { client: '💼', music: '🎵', brand: '✨', work: '🏆', personal: '🌸' };

  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, #374151, #111827)',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Moon size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Night Routine</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Reflect, release & set tomorrow's vision</p>
          </div>
        </div>
      </div>

      {/* Closing quote */}
      <div style={{
        background: 'linear-gradient(135deg, #0a0a0a, #1f2937)',
        borderRadius: 16, padding: '24px 28px', marginBottom: 24,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, right: 0, width: 200, height: 200,
          background: 'radial-gradient(circle, rgba(244,63,126,0.15) 0%, transparent 70%)',
          borderRadius: '50%', transform: 'translate(30%, -30%)',
        }} />
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--pink-400)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
          ✦ Closing Reflection
        </div>
        <p style={{
          fontFamily: 'var(--font-serif)', fontStyle: 'italic',
          fontSize: 17, color: 'rgba(255,255,255,0.85)', lineHeight: 1.7,
        }}>
          "{currentQuote}"
        </p>
        <button
          onClick={() => setCurrentQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)])}
          style={{ marginTop: 14, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '5px 12px', cursor: 'pointer', fontSize: 11, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-sans)' }}
        >
          <RefreshCw size={11} /> New Quote
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Evening Reflection */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 4 }}>Evening Reflection</div>
          <div className="card-subtitle">Wins, lessons & gratitude journal</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8,
                padding: '8px 12px', background: '#fef3c7', borderRadius: 8,
              }}>
                <span>🏆</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: '#d97706' }}>{winPrompt}</span>
              </div>
              <textarea
                className="textarea"
                style={{ minHeight: 80 }}
                placeholder="Write your wins here..."
                value={reflection.wins}
                onChange={e => setReflection(p => ({ ...p, wins: e.target.value }))}
              />
            </div>

            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8,
                padding: '8px 12px', background: 'var(--purple-100)', borderRadius: 8,
              }}>
                <span>💡</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--purple-700)' }}>{lessonPrompt}</span>
              </div>
              <textarea
                className="textarea"
                style={{ minHeight: 80 }}
                placeholder="What did today teach you?"
                value={reflection.lessons}
                onChange={e => setReflection(p => ({ ...p, lessons: e.target.value }))}
              />
            </div>

            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8,
                padding: '8px 12px', background: 'var(--pink-50)', borderRadius: 8,
              }}>
                <span>🙏</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--pink-700)' }}>{gratitudePrompt}</span>
              </div>
              <textarea
                className="textarea"
                style={{ minHeight: 80 }}
                placeholder="I am grateful for..."
                value={reflection.gratitude}
                onChange={e => setReflection(p => ({ ...p, gratitude: e.target.value }))}
              />
            </div>
          </div>
        </div>

        {/* Tomorrow's Setup */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Tomorrow Priorities */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 4 }}>Tomorrow's Top 3</div>
            <div className="card-subtitle">Plan from your vision — aligned with 10x goals</div>

            {tomorrowItems.map((item, i) => (
              <div key={item.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 6,
                    background: i === 0 ? 'linear-gradient(135deg, var(--pink-500), var(--pink-600))' :
                                 i === 1 ? 'linear-gradient(135deg, var(--purple-400), var(--purple-600))' :
                                 'var(--grey-200)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: i < 2 ? 'white' : 'var(--grey-600)',
                    fontSize: 11, fontWeight: 700, flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  <select
                    className="input"
                    style={{ width: 100, padding: '4px 8px', fontSize: 12 }}
                    value={item.area}
                    onChange={e => updatePriority(item.id, 'area', e.target.value)}
                  >
                    {Object.keys(areaEmoji).map(a => <option key={a} value={a}>{areaEmoji[a]} {a}</option>)}
                  </select>
                  <select
                    className="input"
                    style={{ width: 90, padding: '4px 8px', fontSize: 12 }}
                    value={item.impact}
                    onChange={e => updatePriority(item.id, 'impact', e.target.value)}
                  >
                    <option value="high">High impact</option>
                    <option value="med">Med impact</option>
                    <option value="low">Low impact</option>
                  </select>
                </div>
                <input
                  className="input"
                  placeholder={`Priority ${i + 1} — what must happen tomorrow?`}
                  value={item.text}
                  onChange={e => updatePriority(item.id, 'text', e.target.value)}
                />
              </div>
            ))}

            <div style={{
              background: 'linear-gradient(135deg, var(--pink-50), var(--purple-100))',
              borderRadius: 10, padding: '10px 14px',
              fontSize: 12, color: 'var(--grey-700)', lineHeight: 1.7,
              fontStyle: 'italic',
            }}>
              ✦ 10x Question: Which one of these tasks, if done exceptionally, creates the most momentum toward your biggest vision?
            </div>
          </div>

          {/* Wind Down Checklist */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div className="card-title">Wind Down Ritual</div>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{completedWindDown}/{windDown.length}</span>
            </div>
            <div className="progress-bar" style={{ marginBottom: 14 }}>
              <div className="progress-fill" style={{
                width: `${(completedWindDown / windDown.length) * 100}%`,
                background: 'linear-gradient(90deg, #374151, var(--purple-400))',
              }} />
            </div>
            {windDown.map(item => (
              <div key={item.id} className={`checkbox-item ${item.done ? 'done' : ''}`} onClick={() => toggleWindDown(item.id)}>
                <input type="checkbox" checked={item.done} onChange={() => toggleWindDown(item.id)} onClick={e => e.stopPropagation()} />
                <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>{item.emoji}</span> {item.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          {saved && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 13, color: '#16a34a', fontWeight: 600,
            }}>
              <Check size={16} /> Reflection saved! Sleep well, Kace. 🌙
            </div>
          )}
          <button className="btn btn-primary" onClick={saveReflection} style={{ padding: '10px 24px' }}>
            <Moon size={15} /> Save Night Reflection
          </button>
        </div>

      </div>
    </div>
  );
}
