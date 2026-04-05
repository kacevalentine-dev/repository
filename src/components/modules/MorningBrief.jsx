import { useState, useEffect } from 'react';
import {
  Sun, Mail, Calendar, Zap, Wind, ChevronRight, RefreshCw,
  Smile, Droplets, Dumbbell, Music, ArrowUpRight, Sparkles,
  Check, Play
} from 'lucide-react';
import { QUOTES, AFFIRMATIONS, MOVEMENT_SUGGESTIONS, PRIORITIES_SAMPLE } from '../../data/initialData';

const MOCK_EMAILS = [
  { id: 1, from: "Sabrina Jones", subject: "April content review", preview: "Hi Kace! Can we connect Thursday to review the April content plan?", time: "7:42 AM", unread: true, priority: true },
  { id: 2, from: "Sea Glass Med Spa", subject: "Campaign assets ready", preview: "The spring glow campaign photos are ready for your review...", time: "6:15 AM", unread: true, priority: false },
  { id: 3, from: "Spotify for Artists", subject: "Your stream milestone!", preview: "Congratulations! Ocean Static just crossed 5,000 streams.", time: "Yesterday", unread: false, priority: false },
  { id: 4, from: "RedCoach HQ", subject: "Team sync Tuesday", preview: "Reminder: team sync at 10 AM on Tuesday. Agenda attached.", time: "Yesterday", unread: false, priority: false },
];

const MOCK_CALENDAR = [
  { id: 1, time: "9:00 AM", title: "RedCoach Team Sync", type: "work", duration: "60 min" },
  { id: 2, time: "11:30 AM", title: "Client Call — Sabrina Jones", type: "client", duration: "45 min" },
  { id: 3, time: "2:00 PM", title: "Band Practice — Ocean Static session", type: "music", duration: "2 hrs" },
  { id: 4, time: "5:00 PM", title: "Pilates", type: "health", duration: "45 min" },
];

const CALENDAR_COLORS = {
  work: 'var(--grey-600)',
  client: 'var(--pink-500)',
  music: 'var(--purple-500)',
  health: '#16a34a',
};

const CALENDAR_BG = {
  work: 'var(--grey-100)',
  client: 'var(--pink-50)',
  music: 'var(--purple-100)',
  health: '#f0fdf4',
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function getTodayDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });
}

export default function MorningBrief({ data, setData }) {
  const [quote, setQuote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  const [affirmation, setAffirmation] = useState(AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]);
  const [movement, setMovement] = useState(MOVEMENT_SUGGESTIONS[0]);
  const [checklist, setChecklist] = useState({
    meditate: false,
    journal: false,
    move: false,
    hydrate: false,
    priorities: false,
    affirmation: false,
  });
  const [briefGenerated, setBriefGenerated] = useState(true);
  const [priorities, setPriorities] = useState(PRIORITIES_SAMPLE);

  const refreshQuote = () => setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  const refreshAffirmation = () => setAffirmation(AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]);
  const shuffleMovement = () => {
    const options = MOVEMENT_SUGGESTIONS.filter(m => m.name !== movement.name);
    setMovement(options[Math.floor(Math.random() * options.length)]);
  };

  const toggleCheck = (key) => setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  const completedCount = Object.values(checklist).filter(Boolean).length;
  const totalChecks = Object.keys(checklist).length;

  const impactColors = { high: 'var(--pink-500)', med: 'var(--purple-400)', low: 'var(--grey-400)' };
  const areaEmoji = { client: '💼', music: '🎵', brand: '✨', work: '🏆', personal: '🌸' };

  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, #fde68a, #fbbf24)',
            borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(251,191,36,0.3)',
          }}>
            <Sun size={22} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700, color: 'var(--grey-900)' }}>
              {getGreeting()}, Kace ✨
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{getTodayDate()}</p>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <div style={{
              background: completedCount === totalChecks
                ? 'linear-gradient(135deg, var(--pink-50), var(--purple-100))'
                : 'var(--grey-50)',
              border: `1px solid ${completedCount === totalChecks ? 'var(--pink-200)' : 'var(--grey-200)'}`,
              borderRadius: 12,
              padding: '8px 16px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-serif)', color: 'var(--pink-600)' }}>
                {completedCount}/{totalChecks}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 500 }}>MORNING DONE</div>
            </div>
          </div>
        </div>
        <div className="progress-bar" style={{ marginTop: 12 }}>
          <div className="progress-fill" style={{ width: `${(completedCount / totalChecks) * 100}%` }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Inspiration Quote */}
        <div className="card" style={{ gridColumn: '1 / -1', background: 'linear-gradient(135deg, #fff5f8, #f5f0ff)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--pink-400)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
                ✦ Today's Inspiration
              </div>
              <p style={{
                fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                fontSize: 17, color: 'var(--grey-800)', lineHeight: 1.7,
              }}>
                "{quote}"
              </p>
            </div>
            <button
              onClick={refreshQuote}
              className="btn btn-ghost btn-sm"
              style={{ marginLeft: 16, flexShrink: 0 }}
            >
              <RefreshCw size={13} /> Refresh
            </button>
          </div>
        </div>

        {/* Morning Checklist */}
        <div className="card">
          <div className="card-title">Morning Ritual Checklist</div>
          <div className="card-subtitle">Set your frequency for the day</div>
          {[
            { key: 'meditate', label: 'Meditate (5–20 min)', emoji: '🧘' },
            { key: 'affirmation', label: 'Say affirmations aloud', emoji: '💫' },
            { key: 'journal', label: 'Morning journal entry', emoji: '📓' },
            { key: 'move', label: movement.emoji + ' ' + movement.name, emoji: '' },
            { key: 'hydrate', label: 'Drink water before coffee', emoji: '💧' },
            { key: 'priorities', label: 'Review today\'s top 3', emoji: '🎯' },
          ].map(({ key, label, emoji }) => (
            <div
              key={key}
              className={`checkbox-item ${checklist[key] ? 'done' : ''}`}
              onClick={() => toggleCheck(key)}
            >
              <input
                type="checkbox"
                checked={checklist[key]}
                onChange={() => toggleCheck(key)}
                onClick={e => e.stopPropagation()}
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {emoji && <span>{emoji}</span>}
                {label}
              </label>
              {checklist[key] && (
                <span style={{ marginLeft: 'auto', color: 'var(--pink-400)' }}>
                  <Check size={14} />
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Today's Priorities */}
        <div className="card">
          <div className="card-title">Top 3 Priorities</div>
          <div className="card-subtitle">Ranked by impact + due date</div>
          {priorities.map((p, i) => (
            <div key={p.id} style={{
              display: 'flex',
              gap: 12,
              padding: '10px 0',
              borderBottom: i < priorities.length - 1 ? '1px solid var(--grey-100)' : 'none',
            }}>
              <div style={{
                width: 26, height: 26,
                background: i === 0 ? 'linear-gradient(135deg, var(--pink-500), var(--pink-600))' :
                             i === 1 ? 'linear-gradient(135deg, var(--purple-400), var(--purple-600))' :
                             'var(--grey-200)',
                borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: i < 2 ? 'white' : 'var(--grey-600)',
                fontSize: 12, fontWeight: 700, flexShrink: 0,
              }}>
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--grey-800)', marginBottom: 3 }}>
                  {areaEmoji[p.area] || '⚡'} {p.text}
                </div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span className="badge badge-pink" style={{ fontSize: 10 }}>{p.impact} impact</span>
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Due {p.due}</span>
                </div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 8, fontWeight: 500 }}>
              💡 10X Insight
            </div>
            <div style={{
              background: 'linear-gradient(135deg, var(--pink-50), var(--purple-100))',
              borderRadius: 10, padding: '10px 14px',
              fontSize: 12, color: 'var(--grey-700)',
              fontStyle: 'italic', lineHeight: 1.6,
            }}>
              Completing priority #1 today generates the most downstream momentum. Start there. Block 90 minutes, protect it.
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className="card">
          <div className="card-title">Today's Calendar</div>
          <div className="card-subtitle">Synced from Google Calendar</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {MOCK_CALENDAR.map(event => (
              <div key={event.id} style={{
                display: 'flex', gap: 12, alignItems: 'flex-start',
                padding: '10px 12px',
                background: CALENDAR_BG[event.type],
                borderRadius: 10,
                borderLeft: `3px solid ${CALENDAR_COLORS[event.type]}`,
              }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: CALENDAR_COLORS[event.type], minWidth: 64, paddingTop: 1 }}>
                  {event.time}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--grey-800)' }}>{event.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{event.duration}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Email Brief */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
            <div>
              <div className="card-title">Email Brief</div>
              <div className="card-subtitle">AI-summarized priority emails</div>
            </div>
            <span className="badge badge-pink">{MOCK_EMAILS.filter(e => e.unread).length} new</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {MOCK_EMAILS.map(email => (
              <div key={email.id} style={{
                padding: '10px 12px',
                background: email.unread ? 'var(--pink-50)' : 'var(--grey-50)',
                borderRadius: 10,
                border: `1px solid ${email.unread ? 'var(--pink-100)' : 'var(--grey-100)'}`,
                cursor: 'pointer',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 12, fontWeight: email.unread ? 700 : 500, color: 'var(--grey-800)' }}>
                    {email.priority && <span style={{ color: 'var(--pink-500)', marginRight: 4 }}>●</span>}
                    {email.from}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{email.time}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--grey-700)', marginBottom: 2 }}>{email.subject}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{email.preview}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Movement + Affirmation */}
        <div className="card" style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Movement */}
          <div>
            <div className="card-title" style={{ marginBottom: 12 }}>Movement Suggestion</div>
            <div style={{
              background: 'linear-gradient(135deg, var(--pink-50), var(--purple-100))',
              borderRadius: 12, padding: '18px',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{
                width: 52, height: 52,
                background: 'linear-gradient(135deg, var(--pink-400), var(--purple-400))',
                borderRadius: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24,
              }}>
                {movement.emoji}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600, color: 'var(--grey-800)' }}>
                  {movement.name}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{movement.duration} · home-friendly</div>
              </div>
              <button onClick={shuffleMovement} className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto' }}>
                <RefreshCw size={12} />
              </button>
            </div>
          </div>

          {/* Affirmation */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div className="card-title">Today's Affirmation</div>
              <button onClick={refreshAffirmation} className="btn btn-ghost btn-sm">
                <RefreshCw size={12} />
              </button>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #fff5f8, #f5f0ff)',
              borderLeft: '3px solid var(--pink-400)',
              borderRadius: '0 12px 12px 0',
              padding: '16px 18px',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 14,
              color: 'var(--grey-700)',
              lineHeight: 1.7,
            }}>
              "{affirmation}"
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
