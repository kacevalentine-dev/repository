import { useState } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Star, TrendingUp, Music2, Video, Calendar, Plus, Check, Clock, ChevronRight } from 'lucide-react';
import { SOCIAL_METRICS, CONTENT_CALENDAR, GROWTH_DATA } from '../../data/initialData';

const PLATFORM_COLORS = {
  Instagram: 'var(--pink-500)',
  TikTok: 'var(--grey-800)',
  Spotify: '#1db954',
};

const STATUS_CONFIG = {
  draft: { label: 'Draft', bg: 'var(--grey-100)', color: 'var(--grey-600)' },
  scheduled: { label: 'Scheduled', bg: 'var(--purple-100)', color: 'var(--purple-600)' },
  published: { label: 'Published', bg: '#dcfce7', color: '#16a34a' },
  idea: { label: 'Idea', bg: 'var(--pink-50)', color: 'var(--pink-600)' },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'white', border: '1px solid var(--pink-100)',
      borderRadius: 10, padding: '10px 14px',
      boxShadow: 'var(--shadow-md)', fontSize: 12,
    }}>
      <p style={{ fontWeight: 600, marginBottom: 6, color: 'var(--grey-700)' }}>{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {typeof p.value === 'number' && p.value > 1000 ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
};

function SocialCard({ platform, stats, color, icon: Icon }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{
          width: 36, height: 36,
          background: color, borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={17} color="white" />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--grey-900)' }}>{platform}</div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{stats.trend}</div>
        </div>
      </div>
      <div className="grid-2" style={{ gap: 10 }}>
        <div style={{ textAlign: 'center', padding: '10px', background: 'var(--pink-50)', borderRadius: 10 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 700, color: 'var(--pink-600)' }}>
            {(stats.followers >= 1000 ? (stats.followers / 1000).toFixed(1) + 'K' : stats.followers)}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 500, textTransform: 'uppercase' }}>Followers</div>
        </div>
        <div style={{ textAlign: 'center', padding: '10px', background: 'var(--purple-100)', borderRadius: 10 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 700, color: 'var(--purple-600)' }}>
            {stats.engagement || stats.streams
              ? (stats.engagement ? stats.engagement + '%' : (stats.streams / 1000).toFixed(1) + 'K')
              : (stats.monthlyListeners ? (stats.monthlyListeners / 1000).toFixed(1) + 'K' : '-')}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 500, textTransform: 'uppercase' }}>
            {stats.engagement ? 'Engagement' : stats.streams ? 'Streams' : 'Monthly Listeners'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CareerHub() {
  const [calendar, setCalendar] = useState(CONTENT_CALENDAR);
  const [showAddContent, setShowAddContent] = useState(false);
  const [newContent, setNewContent] = useState({ date: '', platform: 'Instagram', type: 'Post', topic: '', status: 'idea' });

  const addContent = () => {
    if (!newContent.topic.trim()) return;
    setCalendar(prev => [...prev, { ...newContent, id: Date.now() }]);
    setNewContent({ date: '', platform: 'Instagram', type: 'Post', topic: '', status: 'idea' });
    setShowAddContent(false);
  };

  const toggleStatus = (id) => {
    setCalendar(prev => prev.map(item => {
      if (item.id !== id) return item;
      const cycle = ['idea', 'draft', 'scheduled', 'published'];
      const next = cycle[(cycle.indexOf(item.status) + 1) % cycle.length];
      return { ...item, status: next };
    }));
  };

  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 26 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, var(--pink-400), var(--purple-500))',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Star size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Career & Influence Hub</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Social analytics, content calendar & brand growth</p>
          </div>
        </div>
      </div>

      {/* Social Platform Stats */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
          Platform Analytics
        </div>
        <div className="grid-3">
          <SocialCard
            platform="Instagram"
            stats={SOCIAL_METRICS.instagram}
            color="linear-gradient(135deg, #e1306c, #833ab4)"
            icon={Video}
          />
          <SocialCard
            platform="TikTok"
            stats={SOCIAL_METRICS.tiktok}
            color="var(--grey-900)"
            icon={Video}
          />
          <SocialCard
            platform="Spotify"
            stats={SOCIAL_METRICS.spotify}
            color="#1db954"
            icon={Music2}
          />
        </div>
      </div>

      {/* Growth Chart */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="section-header">
          <div>
            <div className="card-title">Follower Growth</div>
            <div className="card-subtitle">6-month trajectory across all platforms</div>
          </div>
          <span className="badge badge-pink">
            <TrendingUp size={11} /> Growing
          </span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={GROWTH_DATA} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gradIG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--pink-400)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="var(--pink-400)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradTT" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--purple-400)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="var(--purple-400)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradSP" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1db954" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#1db954" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--grey-100)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
            <Area type="monotone" dataKey="instagram" name="Instagram" stroke="var(--pink-400)" fill="url(#gradIG)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="tiktok" name="TikTok" stroke="var(--purple-400)" fill="url(#gradTT)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="spotify" name="Spotify" stroke="#1db954" fill="url(#gradSP)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Content Calendar */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="card-title">Content Calendar</div>
            <div className="card-subtitle">Upcoming posts, reels & releases</div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {showAddContent && (
              <div style={{
                display: 'flex', gap: 8, alignItems: 'center',
                background: 'var(--grey-50)', padding: '6px 10px',
                borderRadius: 10, border: '1px solid var(--grey-200)',
              }}>
                <input
                  className="input"
                  style={{ width: 120, padding: '5px 10px' }}
                  type="date"
                  value={newContent.date}
                  onChange={e => setNewContent(p => ({ ...p, date: e.target.value }))}
                />
                <select className="input" style={{ width: 100, padding: '5px 10px' }}
                  value={newContent.platform}
                  onChange={e => setNewContent(p => ({ ...p, platform: e.target.value }))}>
                  {['Instagram', 'TikTok', 'Spotify'].map(p => <option key={p}>{p}</option>)}
                </select>
                <select className="input" style={{ width: 90, padding: '5px 10px' }}
                  value={newContent.type}
                  onChange={e => setNewContent(p => ({ ...p, type: e.target.value }))}>
                  {['Post', 'Reel', 'Story', 'Video', 'Release', 'Duet'].map(t => <option key={t}>{t}</option>)}
                </select>
                <input
                  className="input"
                  style={{ width: 200, padding: '5px 10px' }}
                  placeholder="Content topic..."
                  value={newContent.topic}
                  onChange={e => setNewContent(p => ({ ...p, topic: e.target.value }))}
                />
                <button className="btn btn-primary btn-sm" onClick={addContent}><Check size={13} /></button>
                <button className="btn btn-ghost btn-sm" onClick={() => setShowAddContent(false)}>✕</button>
              </div>
            )}
            {!showAddContent && (
              <button className="btn btn-primary btn-sm" onClick={() => setShowAddContent(true)}>
                <Plus size={13} /> Add Content
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {calendar.map(item => {
            const sc = STATUS_CONFIG[item.status] || STATUS_CONFIG.idea;
            const pc = PLATFORM_COLORS[item.platform] || 'var(--grey-500)';
            return (
              <div key={item.id} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '10px 14px',
                background: 'var(--grey-50)',
                borderRadius: 10,
                border: '1px solid var(--grey-100)',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--pink-50)'; e.currentTarget.style.borderColor = 'var(--pink-100)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--grey-50)'; e.currentTarget.style.borderColor = 'var(--grey-100)'; }}
              >
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', minWidth: 80, fontWeight: 500 }}>
                  {item.date || '—'}
                </div>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: pc, flexShrink: 0,
                }} />
                <div style={{ fontSize: 12, fontWeight: 600, color: pc, minWidth: 70 }}>{item.platform}</div>
                <div style={{
                  fontSize: 11, background: 'var(--grey-100)', color: 'var(--grey-600)',
                  padding: '1px 8px', borderRadius: 99, minWidth: 50, textAlign: 'center',
                }}>
                  {item.type}
                </div>
                <div style={{ flex: 1, fontSize: 13, color: 'var(--grey-800)' }}>{item.topic}</div>
                <button
                  onClick={() => toggleStatus(item.id)}
                  style={{
                    fontSize: 11, padding: '3px 10px',
                    background: sc.bg, color: sc.color,
                    border: 'none', borderRadius: 99, cursor: 'pointer',
                    fontWeight: 600, fontFamily: 'var(--font-sans)',
                    transition: 'all 0.15s',
                  }}
                >
                  {sc.label}
                </button>
              </div>
            );
          })}
        </div>

        {/* AI Content Suggestion */}
        <div style={{
          marginTop: 18,
          background: 'linear-gradient(135deg, var(--pink-50), var(--purple-100))',
          border: '1px solid var(--pink-100)',
          borderRadius: 12, padding: '14px 18px',
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--purple-600)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ✨ AI Content Suggestions
          </div>
          <p style={{ fontSize: 12, color: 'var(--grey-700)', lineHeight: 1.7 }}>
            <strong>High-impact this week:</strong> Behind-the-scenes band content typically gets 3x more saves on TikTok.
            Consider pairing your Ocean Static recording session with a "day in the life of a musician" format —
            this aligns with your personal brand and drives Spotify discovery simultaneously.
          </p>
        </div>
      </div>
    </div>
  );
}
