import { useState } from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Briefcase, Plus, Check, DollarSign, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { CLIENT_PROJECTS } from '../../data/initialData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'white', border: '1px solid var(--pink-100)',
      borderRadius: 10, padding: '10px 14px',
      boxShadow: 'var(--shadow-md)', fontSize: 12,
    }}>
      <p style={{ fontWeight: 600, marginBottom: 4 }}>{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {p.value}{p.name.includes('Rate') || p.name.includes('ness') || p.name.includes('Traffic') ? '%' : ''}
        </p>
      ))}
    </div>
  );
};

function KPIBar({ kpi, color }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--grey-700)' }}>{kpi.label}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color }}>
          {kpi.value}% <span style={{ color: 'var(--grey-400)', fontWeight: 400 }}>/ {kpi.target}%</span>
        </span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{
          width: `${(kpi.value / kpi.target) * 100}%`,
          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
        }} />
      </div>
    </div>
  );
}

export default function ClientWork() {
  const [clients, setClients] = useState(CLIENT_PROJECTS);
  const [activeClient, setActiveClient] = useState('sabrina');
  const [newTask, setNewTask] = useState('');
  const [newDue, setNewDue] = useState('');
  const [showTaskInput, setShowTaskInput] = useState(false);

  const client = clients.find(c => c.id === activeClient);
  const clientColor = client?.color === 'pink' ? 'var(--pink-500)' : 'var(--purple-500)';
  const clientBg = client?.color === 'pink' ? 'var(--pink-50)' : 'var(--purple-100)';
  const clientBorder = client?.color === 'pink' ? 'var(--pink-200)' : 'var(--purple-200)';

  const toggleTask = (taskId) => {
    setClients(prev => prev.map(c => {
      if (c.id !== activeClient) return c;
      return {
        ...c,
        tasks: c.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t),
      };
    }));
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    setClients(prev => prev.map(c => {
      if (c.id !== activeClient) return c;
      return {
        ...c,
        tasks: [...c.tasks, { id: Date.now(), text: newTask, done: false, due: newDue }],
      };
    }));
    setNewTask('');
    setNewDue('');
    setShowTaskInput(false);
  };

  const completedTasks = client?.tasks.filter(t => t.done).length || 0;
  const totalTasks = client?.tasks.length || 0;
  const avgKPI = client ? Math.round(client.kpis.reduce((s, k) => s + k.value, 0) / client.kpis.length) : 0;

  const kpiChartData = client?.kpis.map(k => ({
    name: k.label.split(' ').slice(0, 2).join(' '),
    current: k.value,
    target: k.target,
  })) || [];

  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, var(--grey-700), var(--grey-900))',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Briefcase size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Client Work</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>KPIs, tasks & project progress</p>
          </div>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Sabrina Revenue', value: `$${CLIENT_PROJECTS[0].revenue.toLocaleString()}`, emoji: '🌟' },
          { label: 'Sea Glass Revenue', value: `$${CLIENT_PROJECTS[1].revenue.toLocaleString()}`, emoji: '🌊' },
          { label: 'Total Monthly', value: `$${(CLIENT_PROJECTS[0].revenue + CLIENT_PROJECTS[1].revenue).toLocaleString()}`, emoji: '💰' },
          { label: 'Active Clients', value: '2', emoji: '🤝' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: 22, marginBottom: 4 }}>{s.emoji}</div>
            <div className="stat-value" style={{ fontSize: 20 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Client Selector */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
        {clients.map(c => (
          <button
            key={c.id}
            onClick={() => setActiveClient(c.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 20px',
              borderRadius: 12,
              border: `1px solid ${activeClient === c.id
                ? (c.color === 'pink' ? 'var(--pink-200)' : 'var(--purple-200)')
                : 'var(--grey-200)'}`,
              background: activeClient === c.id
                ? (c.color === 'pink' ? 'var(--pink-50)' : 'var(--purple-100)')
                : 'white',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              fontWeight: activeClient === c.id ? 700 : 400,
              color: activeClient === c.id
                ? (c.color === 'pink' ? 'var(--pink-600)' : 'var(--purple-600)')
                : 'var(--grey-600)',
              transition: 'all 0.15s',
            }}
          >
            <span style={{ fontSize: 18 }}>{c.emoji}</span>
            {c.client}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* KPIs */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="card-title">{client?.client} — KPIs</div>
              <div className="card-subtitle">Progress toward targets</div>
            </div>
            <div style={{
              background: clientBg, border: `1px solid ${clientBorder}`,
              borderRadius: 10, padding: '6px 12px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: clientColor, fontFamily: 'var(--font-serif)' }}>
                {avgKPI}%
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 500 }}>AVG KPI</div>
            </div>
          </div>
          {client?.kpis.map(kpi => (
            <KPIBar key={kpi.label} kpi={kpi} color={clientColor} />
          ))}

          <div style={{ marginTop: 20 }}>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={kpiChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--grey-100)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="current" name="Current" fill={client?.color === 'pink' ? 'var(--pink-400)' : 'var(--purple-400)'} radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" name="Target" fill="var(--grey-200)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tasks */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="card-title">{client?.client} — Tasks</div>
              <div className="card-subtitle">{completedTasks}/{totalTasks} completed</div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setShowTaskInput(true)}>
              <Plus size={13} /> Add Task
            </button>
          </div>

          <div className="progress-bar" style={{ marginBottom: 16 }}>
            <div className="progress-fill" style={{
              width: totalTasks ? `${(completedTasks / totalTasks) * 100}%` : '0%',
            }} />
          </div>

          {showTaskInput && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, alignItems: 'center' }}>
              <input
                className="input"
                placeholder="New task..."
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') addTask(); }}
                autoFocus
              />
              <input
                className="input"
                type="date"
                value={newDue}
                onChange={e => setNewDue(e.target.value)}
                style={{ width: 140 }}
              />
              <button className="btn btn-primary btn-sm" onClick={addTask}><Check size={13} /></button>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowTaskInput(false)}>✕</button>
            </div>
          )}

          <div>
            {client?.tasks.map(task => (
              <div
                key={task.id}
                className={`checkbox-item ${task.done ? 'done' : ''}`}
                onClick={() => toggleTask(task.id)}
                style={{ paddingTop: 10, paddingBottom: 10 }}
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  onClick={e => e.stopPropagation()}
                />
                <label style={{ flex: 1 }}>
                  {task.text}
                  {task.due && (
                    <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-secondary)' }}>
                      <Clock size={10} style={{ display: 'inline', marginRight: 2 }} />
                      {task.due}
                    </span>
                  )}
                </label>
                {task.done && <CheckCircle2 size={14} color="var(--pink-400)" style={{ flexShrink: 0 }} />}
              </div>
            ))}
          </div>

          {/* AI Recommendation */}
          <div style={{
            marginTop: 20,
            background: 'linear-gradient(135deg, var(--pink-50), var(--purple-100))',
            border: '1px solid var(--pink-100)',
            borderRadius: 10, padding: '12px 16px',
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--purple-600)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
              ✨ AI Recommendation
            </div>
            <p style={{ fontSize: 12, color: 'var(--grey-700)', lineHeight: 1.6 }}>
              {activeClient === 'sabrina'
                ? "Sabrina's content engagement is 72% vs 85% target. Prioritize the 4 April reels — short-form video is driving her audience segment's highest engagement rate right now."
                : "Sea Glass Bookings via Social (45%) needs the most attention. The April glow campaign launch is your highest-leverage action — complete this first to close the gap before month-end."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
