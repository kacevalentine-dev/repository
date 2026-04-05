import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, AreaChart, Area
} from 'recharts';
import { Heart, TrendingUp, DollarSign, Activity, Plus, Check, Flame } from 'lucide-react';
import { INITIAL_HABITS, INCOME_DATA } from '../../data/initialData';

const today = new Date();
const getLast7Days = () => {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - 6 + i);
    return d.toISOString().split('T')[0];
  });
};
const LAST_7 = getLast7Days();
const DAY_LABELS = LAST_7.map(d => new Date(d).toLocaleDateString('en-US', { weekday: 'short' }));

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
          {p.name}: {p.value}{p.name === 'Expenses' || p.name === 'Income' ? '' : ''}
        </p>
      ))}
    </div>
  );
};

export default function LifeOptimization() {
  const [habits, setHabits] = useState(() =>
    INITIAL_HABITS.map(h => ({
      ...h,
      log: LAST_7.map((d, i) => ({ date: d, done: Math.random() > 0.35 })),
    }))
  );
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [newHabit, setNewHabit] = useState({ name: '', emoji: '⭐' });
  const [expenseInput, setExpenseInput] = useState({ label: '', amount: '', type: 'expense' });
  const [transactions, setTransactions] = useState([
    { id: 1, label: 'Sabrina Jones retainer', amount: 3200, type: 'income', date: 'Apr 1' },
    { id: 2, label: 'Sea Glass Med Spa', amount: 4500, type: 'income', date: 'Apr 1' },
    { id: 3, label: 'Software subscriptions', amount: 89, type: 'expense', date: 'Apr 2' },
    { id: 4, label: 'Studio time deposit', amount: 200, type: 'expense', date: 'Apr 3' },
    { id: 5, label: 'Content equipment', amount: 340, type: 'expense', date: 'Apr 4' },
  ]);

  const toggleHabit = (habitId, dateIndex) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== habitId) return h;
      const newLog = h.log.map((entry, i) => i === dateIndex ? { ...entry, done: !entry.done } : entry);
      const streak = newLog.filter(e => e.done).length;
      return { ...h, log: newLog, streak };
    }));
  };

  const addHabit = () => {
    if (!newHabit.name.trim()) return;
    setHabits(prev => [...prev, {
      id: Date.now(),
      name: newHabit.name,
      emoji: newHabit.emoji,
      streak: 0,
      log: LAST_7.map(d => ({ date: d, done: false })),
    }]);
    setNewHabit({ name: '', emoji: '⭐' });
    setShowAddHabit(false);
  };

  const addTransaction = () => {
    if (!expenseInput.label || !expenseInput.amount) return;
    setTransactions(prev => [{
      id: Date.now(),
      label: expenseInput.label,
      amount: parseFloat(expenseInput.amount),
      type: expenseInput.type,
      date: 'Today',
    }, ...prev]);
    setExpenseInput({ label: '', amount: '', type: 'expense' });
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const netProfit = totalIncome - totalExpenses;

  const habitAdherenceData = DAY_LABELS.map((day, i) => ({
    day,
    done: habits.filter(h => h.log[i]?.done).length,
    total: habits.length,
    pct: Math.round((habits.filter(h => h.log[i]?.done).length / habits.length) * 100),
  }));

  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, var(--pink-400), var(--pink-600))',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Heart size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Life Optimization</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Habits, health & financial dashboard</p>
          </div>
        </div>
      </div>

      {/* Financial Summary */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
          Financial Overview
        </div>
        <div className="grid-3" style={{ marginBottom: 16 }}>
          {[
            { label: 'Total Income', value: `$${totalIncome.toLocaleString()}`, color: '#16a34a', bg: '#f0fdf4', emoji: '💰' },
            { label: 'Total Expenses', value: `$${totalExpenses.toLocaleString()}`, color: 'var(--pink-500)', bg: 'var(--pink-50)', emoji: '💳' },
            { label: 'Net Profit', value: `$${netProfit.toLocaleString()}`, color: 'var(--purple-600)', bg: 'var(--purple-100)', emoji: '📈' },
          ].map(s => (
            <div key={s.label} style={{
              background: s.bg, borderRadius: 14, padding: '18px',
              border: '1px solid transparent', textAlign: 'center',
            }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{s.emoji}</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, color: s.color }}>
                {s.value}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em', marginTop: 3 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: '18px 20px', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div className="card-title">Income vs Expenses</div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={INCOME_DATA} margin={{ top: 0, right: 0, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--grey-100)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="var(--pink-400)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="var(--purple-300)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Transactions */}
        <div className="card" style={{ padding: '18px 20px' }}>
          <div className="section-header">
            <div className="card-title">Recent Transactions</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input className="input" style={{ width: 160, padding: '6px 10px' }} placeholder="Description..." value={expenseInput.label} onChange={e => setExpenseInput(p => ({ ...p, label: e.target.value }))} />
              <input className="input" type="number" style={{ width: 90, padding: '6px 10px' }} placeholder="Amount" value={expenseInput.amount} onChange={e => setExpenseInput(p => ({ ...p, amount: e.target.value }))} />
              <select className="input" style={{ width: 100, padding: '6px 10px' }} value={expenseInput.type} onChange={e => setExpenseInput(p => ({ ...p, type: e.target.value }))}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <button className="btn btn-primary btn-sm" onClick={addTransaction}><Plus size={13} /></button>
            </div>
          </div>
          <div>
            {transactions.slice(0, 6).map(t => (
              <div key={t.id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 0', borderBottom: '1px solid var(--grey-100)',
              }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: t.type === 'income' ? '#dcfce7' : 'var(--pink-50)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <DollarSign size={13} color={t.type === 'income' ? '#16a34a' : 'var(--pink-500)'} />
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--grey-800)' }}>{t.label}</span>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{t.date}</span>
                  <span style={{
                    fontSize: 13, fontWeight: 700,
                    color: t.type === 'income' ? '#16a34a' : 'var(--pink-500)',
                  }}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Habit Tracker */}
      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
        Habit Tracker — Last 7 Days
      </div>

      <div className="card">
        <div className="section-header">
          <div>
            <div className="card-title">Daily Habits</div>
            <div className="card-subtitle">Click any dot to toggle · Streaks update automatically</div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAddHabit(!showAddHabit)}>
            <Plus size={13} /> Add Habit
          </button>
        </div>

        {showAddHabit && (
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, padding: '12px', background: 'var(--pink-50)', borderRadius: 10 }}>
            <input className="input" style={{ width: 40, padding: '6px 10px', textAlign: 'center' }} placeholder="🌟" value={newHabit.emoji} onChange={e => setNewHabit(p => ({ ...p, emoji: e.target.value }))} />
            <input className="input" placeholder="Habit name..." value={newHabit.name} onChange={e => setNewHabit(p => ({ ...p, name: e.target.value }))} onKeyDown={e => { if (e.key === 'Enter') addHabit(); }} autoFocus />
            <button className="btn btn-primary btn-sm" onClick={addHabit}><Check size={13} /></button>
          </div>
        )}

        {/* Day headers */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px repeat(7, 24px) 60px', gap: 8, alignItems: 'center', marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid var(--grey-100)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Habit</div>
          <div style={{ fontSize: 10, color: 'var(--text-secondary)', textAlign: 'center' }}>🔥</div>
          {DAY_LABELS.map((d, i) => (
            <div key={i} style={{ fontSize: 10, color: 'var(--text-secondary)', textAlign: 'center', fontWeight: 600 }}>{d}</div>
          ))}
          <div style={{ fontSize: 10, color: 'var(--text-secondary)', textAlign: 'center' }}>Week %</div>
        </div>

        {habits.map(habit => {
          const weekPct = Math.round((habit.log.filter(e => e.done).length / 7) * 100);
          return (
            <div key={habit.id} style={{ display: 'grid', gridTemplateColumns: '1fr 40px repeat(7, 24px) 60px', gap: 8, alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--grey-800)' }}>
                <span>{habit.emoji}</span>
                {habit.name}
              </div>
              <div style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: habit.streak >= 5 ? 'var(--pink-500)' : 'var(--grey-400)' }}>
                {habit.streak >= 1 ? `${habit.streak}` : '-'}
              </div>
              {habit.log.map((entry, i) => (
                <div
                  key={i}
                  className={`habit-dot ${entry.done ? 'done' : ''}`}
                  onClick={() => toggleHabit(habit.id, i)}
                  title={entry.date}
                />
              ))}
              <div style={{ textAlign: 'center' }}>
                <span style={{
                  fontSize: 11, fontWeight: 700,
                  color: weekPct >= 70 ? 'var(--pink-500)' : weekPct >= 50 ? 'var(--purple-500)' : 'var(--grey-400)',
                }}>
                  {weekPct}%
                </span>
              </div>
            </div>
          );
        })}

        {/* Adherence chart */}
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>Daily Adherence Rate This Week</div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={habitAdherenceData} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
              <defs>
                <linearGradient id="gradHabit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--pink-400)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--pink-400)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--grey-100)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: 'var(--grey-400)' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`${v}%`, 'Adherence']} contentStyle={{ fontSize: 12, borderRadius: 10, border: '1px solid var(--pink-100)' }} />
              <Area type="monotone" dataKey="pct" name="Adherence" stroke="var(--pink-400)" fill="url(#gradHabit)" strokeWidth={2} dot={{ fill: 'var(--pink-400)', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
