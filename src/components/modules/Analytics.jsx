import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { BarChart2, TrendingUp, Target, Award } from 'lucide-react';
import { GROWTH_DATA, INCOME_DATA } from '../../data/initialData';

const CAREER_GOALS = [
  { area: 'Music / Band', progress: 42, target: 100, emoji: '🎵' },
  { area: 'Personal Brand', progress: 58, target: 100, emoji: '✨' },
  { area: 'Client Revenue', progress: 74, target: 100, emoji: '💼' },
  { area: 'Spiritual Growth', progress: 65, target: 100, emoji: '🔮' },
  { area: 'Life Balance', progress: 55, target: 100, emoji: '🌸' },
  { area: 'Financial Goals', progress: 48, target: 100, emoji: '💰' },
];

const ENGAGEMENT_DATA = [
  { week: 'W1 Mar', ig_reach: 1200, tt_views: 8400, saves: 340 },
  { week: 'W2 Mar', ig_reach: 1580, tt_views: 12000, saves: 420 },
  { week: 'W3 Mar', ig_reach: 1900, tt_views: 9800, saves: 390 },
  { week: 'W4 Mar', ig_reach: 2200, tt_views: 15600, saves: 560 },
  { week: 'W1 Apr', ig_reach: 2600, tt_views: 18200, saves: 640 },
];

const RADAR_DATA = [
  { subject: 'Content', A: 75 },
  { subject: 'Music', A: 55 },
  { subject: 'Clients', A: 80 },
  { subject: 'Mindset', A: 70 },
  { subject: 'Finance', A: 50 },
  { subject: 'Health', A: 65 },
];

const PIE_DATA = [
  { name: 'Sabrina Jones', value: 3200 },
  { name: 'Sea Glass Med Spa', value: 4500 },
  { name: 'RedCoach', value: 1800 },
  { name: 'Music / Other', value: 600 },
];

const PIE_COLORS = ['var(--pink-400)', 'var(--purple-400)', 'var(--grey-400)', '#fbbf24'];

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
          {p.name}: {p.value?.toLocaleString?.() ?? p.value}
        </p>
      ))}
    </div>
  );
};

export default function Analytics() {
  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, var(--pink-400), var(--purple-500))',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <BarChart2 size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Analytics & Visualization</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Your empire at a glance — growth, goals & momentum</p>
          </div>
        </div>
      </div>

      {/* Key Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Total Followers', value: '16.2K', change: '+1.1K', up: true, emoji: '📈' },
          { label: 'Monthly Streams', value: '18.6K', change: '+2.1K', up: true, emoji: '🎵' },
          { label: 'Client Revenue', value: '$7.7K', change: '+$1.4K', up: true, emoji: '💼' },
          { label: 'Habit Adherence', value: '68%', change: '+5%', up: true, emoji: '🌿' },
          { label: 'Goal Progress', value: '56%', change: '+8%', up: true, emoji: '🎯' },
        ].map(m => (
          <div key={m.label} className="stat-card">
            <div style={{ fontSize: 20, marginBottom: 4 }}>{m.emoji}</div>
            <div className="stat-value" style={{ fontSize: 20 }}>{m.value}</div>
            <div className="stat-label">{m.label}</div>
            <div className={`stat-change ${m.up ? 'up' : 'down'}`}>{m.up ? '↑' : '↓'} {m.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>

        {/* Social Growth Chart */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="card-title">Platform Growth</div>
              <div className="card-subtitle">Follower trajectory — 6 months</div>
            </div>
            <span className="badge badge-pink"><TrendingUp size={11} /> Trending Up</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={GROWTH_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--grey-100)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="instagram" name="Instagram" stroke="var(--pink-400)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="tiktok" name="TikTok" stroke="var(--purple-400)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="spotify" name="Spotify" stroke="#1db954" strokeWidth={2} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Income Chart */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="card-title">Revenue Dashboard</div>
              <div className="card-subtitle">Income vs expenses — 6 months</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={INCOME_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--pink-400)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--pink-400)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--purple-400)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--purple-400)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--grey-100)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="income" name="Income" stroke="var(--pink-400)" fill="url(#incGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="var(--purple-300)" fill="url(#expGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Life Balance Radar */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="card-title">Life Balance Radar</div>
              <div className="card-subtitle">Across all life dimensions</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart cx="50%" cy="50%" outerRadius="65%" data={RADAR_DATA}>
              <PolarGrid stroke="var(--pink-100)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: 'var(--grey-600)' }} />
              <Radar name="Kace" dataKey="A" stroke="var(--pink-500)" fill="var(--pink-500)" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Breakdown Pie */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="card-title">Revenue Breakdown</div>
              <div className="card-subtitle">This month by source</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 0, alignItems: 'center' }}>
            <ResponsiveContainer width="60%" height={200}>
              <PieChart>
                <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, '']} contentStyle={{ fontSize: 12, borderRadius: 10 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {PIE_DATA.map((entry, i) => (
                <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: PIE_COLORS[i], flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: 'var(--grey-700)', fontWeight: 500 }}>{entry.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>${entry.value.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Career Goal Progress */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="section-header">
          <div>
            <div className="card-title">10x Goal Progress</div>
            <div className="card-subtitle">Track toward your empire vision</div>
          </div>
          <span className="badge badge-purple"><Target size={11} /> 2026 Vision</span>
        </div>
        <div className="grid-2">
          {CAREER_GOALS.map(goal => (
            <div key={goal.area} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--grey-800)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>{goal.emoji}</span> {goal.area}
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: goal.progress >= 65 ? 'var(--pink-500)' : 'var(--grey-400)' }}>
                  {goal.progress}%
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${goal.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement Chart */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="card-title">Weekly Engagement Metrics</div>
            <div className="card-subtitle">Reach, views & saves — last 5 weeks</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={ENGAGEMENT_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--grey-100)" vertical={false} />
            <XAxis dataKey="week" tick={{ fontSize: 10, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="ig_reach" name="IG Reach" fill="var(--pink-300)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="tt_views" name="TT Views" fill="var(--purple-400)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="saves" name="Saves" fill="#fbbf24" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
