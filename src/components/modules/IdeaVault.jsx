import { useState } from 'react';
import { Lightbulb, Plus, Sparkles, Music, Star, TrendingUp, Briefcase, ChevronRight, Filter, Search, Zap } from 'lucide-react';
import Modal from '../shared/Modal';

const INITIAL_IDEAS = [
  {
    id: 1,
    title: 'Behind-the-Scenes Studio Vlog Series',
    description: 'Document the recording process for Ocean Static — show the raw moments, the rewrites, the late nights. Authentic content that builds deep audience connection.',
    category: 'content',
    area: 'brand',
    score: 92,
    status: 'active',
    connections: ['Ocean Static release campaign', 'Band TikTok growth'],
    nextStep: 'Film at next recording session (Apr 7)',
    tags: ['TikTok', 'Reel', 'music', 'behind-the-scenes'],
  },
  {
    id: 2,
    title: 'Quantum Creator Newsletter',
    description: 'Weekly newsletter for female entrepreneurs on quantum mindset, content creation, and brand building. Monetize through sponsorships and paid tier.',
    category: 'business',
    area: 'brand',
    score: 88,
    status: 'idea',
    connections: ['Personal brand', 'Client education', 'Passive income stream'],
    nextStep: 'Draft first 3 issue outlines',
    tags: ['newsletter', 'passive income', 'authority'],
  },
  {
    id: 3,
    title: 'Lyric Poem Series — "Glass & Frequencies"',
    description: 'Visual lyric poetry cards using imagery from Ocean Static and Glass Empire. Post as a rotating Instagram carousel series with atmospheric photography.',
    category: 'content',
    area: 'music',
    score: 85,
    status: 'active',
    connections: ['Ocean Static marketing', 'Instagram growth', 'Brand aesthetic'],
    nextStep: 'Commission graphic designer for 6 cards',
    tags: ['Instagram', 'music', 'lyric art', 'aesthetic'],
  },
  {
    id: 4,
    title: 'Signature Brand Strategy Package',
    description: 'Productize your client work into a defined 90-day brand launch package with deliverables, pricing, and case studies. Enables scaling beyond hourly work.',
    category: 'business',
    area: 'client',
    score: 90,
    status: 'idea',
    connections: ['Sabrina Jones framework', 'Sea Glass Med Spa results', 'Scale revenue'],
    nextStep: 'Document current client workflow and package it',
    tags: ['productize', 'scalable', 'brand strategy'],
  },
  {
    id: 5,
    title: 'Morning Ritual Content Series',
    description: 'Share your actual morning routine — manifestation, movement, music — as aesthetic TikTok/Reels content. The "quantum morning" angle is untapped.',
    category: 'content',
    area: 'brand',
    score: 78,
    status: 'idea',
    connections: ['Personal brand', 'Quantum Mindset positioning', 'TikTok growth'],
    nextStep: 'Film one morning — raw edit first to test the format',
    tags: ['morning routine', 'lifestyle', 'quantum', 'TikTok'],
  },
  {
    id: 6,
    title: '"Soft Signal" Acoustic EP',
    description: 'Strip back 4–5 songs to raw acoustic versions. Release as a separate EP to expand the audience from the full-band sound. Intimate, viral potential.',
    category: 'music',
    area: 'music',
    score: 82,
    status: 'future',
    connections: ['Soft Signal song idea', 'Spotify growth', 'New audience segment'],
    nextStep: 'After Ocean Static single — revisit in Q3',
    tags: ['acoustic', 'EP', 'Spotify', 'intimate'],
  },
];

const CATEGORY_CONFIG = {
  content: { label: 'Content', emoji: '📱', color: 'var(--pink-500)', bg: 'var(--pink-50)', border: 'var(--pink-100)' },
  business: { label: 'Business', emoji: '💼', color: 'var(--grey-700)', bg: 'var(--grey-50)', border: 'var(--grey-200)' },
  music: { label: 'Music', emoji: '🎵', color: 'var(--purple-500)', bg: 'var(--purple-100)', border: 'var(--purple-200)' },
  personal: { label: 'Personal', emoji: '🌸', color: 'var(--pink-400)', bg: 'var(--pink-50)', border: 'var(--pink-100)' },
};

const STATUS_CONFIG = {
  active: { label: 'In Progress', color: '#16a34a', bg: '#dcfce7' },
  idea: { label: 'Idea', color: 'var(--purple-600)', bg: 'var(--purple-100)' },
  future: { label: 'Future Queue', color: 'var(--grey-600)', bg: 'var(--grey-100)' },
  done: { label: 'Shipped', color: 'var(--grey-500)', bg: 'var(--grey-50)' },
};

function ScoreBar({ score }) {
  const color = score >= 85 ? 'var(--pink-500)' : score >= 70 ? 'var(--purple-400)' : 'var(--grey-300)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ flex: 1, height: 4, background: 'var(--grey-100)', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: `${score}%`, height: '100%', background: color, borderRadius: 99, transition: 'width 0.6s ease' }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color, minWidth: 28 }}>{score}</span>
    </div>
  );
}

export default function IdeaVault() {
  const [ideas, setIdeas] = useState(INITIAL_IDEAS);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [newIdea, setNewIdea] = useState({
    title: '', description: '', category: 'content', area: 'brand', status: 'idea', tags: ''
  });

  const addIdea = () => {
    if (!newIdea.title.trim()) return;
    const score = Math.floor(Math.random() * 25) + 65;
    setIdeas(prev => [{
      id: Date.now(),
      ...newIdea,
      score,
      tags: newIdea.tags.split(',').map(t => t.trim()).filter(Boolean),
      connections: [],
      nextStep: 'Define next step...',
    }, ...prev]);
    setNewIdea({ title: '', description: '', category: 'content', area: 'brand', status: 'idea', tags: '' });
    setShowAddModal(false);
  };

  const filtered = ideas
    .filter(i => filter === 'all' || i.category === filter || i.status === filter)
    .filter(i => !search || i.title.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()));

  const sorted = [...filtered].sort((a, b) => b.score - a.score);

  const areaEmoji = { brand: '✨', music: '🎵', client: '💼', work: '🏆', personal: '🌸' };

  return (
    <div className="fade-in" style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Lightbulb size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Idea & Brainstorm Vault</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Free-flow ideas, scored by impact & connected to your vision</p>
          </div>
          <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={() => setShowAddModal(true)}>
            <Plus size={14} /> Capture Idea
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Ideas', value: ideas.length, emoji: '💡' },
          { label: 'Active', value: ideas.filter(i => i.status === 'active').length, emoji: '⚡' },
          { label: 'High Impact (85+)', value: ideas.filter(i => i.score >= 85).length, emoji: '🔥' },
          { label: 'Avg Score', value: Math.round(ideas.reduce((s, i) => s + i.score, 0) / ideas.length), emoji: '📊' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: 22, marginBottom: 4 }}>{s.emoji}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--grey-400)' }} />
          <input
            className="input"
            style={{ paddingLeft: 32 }}
            placeholder="Search ideas..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { id: 'all', label: 'All' },
            { id: 'active', label: 'Active' },
            { id: 'content', label: 'Content' },
            { id: 'business', label: 'Business' },
            { id: 'music', label: 'Music' },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: '6px 14px', borderRadius: 8, border: 'none',
              background: filter === f.id ? 'var(--pink-500)' : 'var(--grey-100)',
              color: filter === f.id ? 'white' : 'var(--grey-600)',
              fontSize: 12, fontWeight: filter === f.id ? 600 : 400,
              cursor: 'pointer', fontFamily: 'var(--font-sans)',
              transition: 'all 0.15s',
            }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Insight Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--pink-500), var(--purple-500))',
        borderRadius: 14, padding: '16px 20px', marginBottom: 20,
        color: 'white',
      }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Zap size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6, opacity: 0.8 }}>
              AI Cross-Project Connection
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.92 }}>
              <strong>High-leverage opportunity:</strong> Your "Studio Vlog Series" (score 92) + "Ocean Static release campaign" + "TikTok growth" goals are all momentum-linked.
              One weekly behind-the-scenes video drives 3 goals simultaneously. This is your highest-ROI content move right now.
            </p>
          </div>
        </div>
      </div>

      {/* Ideas Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {sorted.map(idea => {
          const cat = CATEGORY_CONFIG[idea.category] || CATEGORY_CONFIG.content;
          const sc = STATUS_CONFIG[idea.status] || STATUS_CONFIG.idea;
          const isExpanded = expandedId === idea.id;

          return (
            <div
              key={idea.id}
              className="card"
              style={{ padding: '16px 20px', cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={() => setExpandedId(isExpanded ? null : idea.id)}
            >
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{
                  width: 44, height: 44,
                  background: cat.bg,
                  border: `1px solid ${cat.border}`,
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, flexShrink: 0,
                }}>
                  {cat.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--grey-900)', lineHeight: 1.4 }}>
                      {idea.title}
                    </h3>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0, marginLeft: 12 }}>
                      <span style={{
                        fontSize: 10, padding: '2px 8px', borderRadius: 99,
                        background: sc.bg, color: sc.color, fontWeight: 600,
                      }}>
                        {sc.label}
                      </span>
                      <ChevronRight
                        size={14}
                        color="var(--grey-400)"
                        style={{ transform: isExpanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}
                      />
                    </div>
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>
                    {isExpanded ? idea.description : idea.description.slice(0, 100) + '...'}
                  </p>

                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="badge" style={{ background: cat.bg, color: cat.color }}>
                      {cat.label}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{areaEmoji[idea.area]} {idea.area}</span>
                    <div style={{ flex: 1, minWidth: 80, maxWidth: 120 }}>
                      <ScoreBar score={idea.score} />
                    </div>
                    {idea.tags.slice(0, 3).map(tag => <span key={tag} className="tag">{tag}</span>)}
                  </div>

                  {isExpanded && (
                    <div style={{ marginTop: 14 }} onClick={e => e.stopPropagation()}>
                      <div className="divider" />
                      <div className="grid-2" style={{ gap: 14 }}>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--grey-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                            Connections
                          </div>
                          {idea.connections.map((c, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                              <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--pink-400)' }} />
                              <span style={{ fontSize: 12, color: 'var(--grey-700)' }}>{c}</span>
                            </div>
                          ))}
                        </div>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--grey-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                            Next Step
                          </div>
                          <div style={{
                            background: 'var(--pink-50)', border: '1px solid var(--pink-100)',
                            borderRadius: 8, padding: '8px 12px',
                            fontSize: 12, color: 'var(--pink-700)', lineHeight: 1.5,
                          }}>
                            <Sparkles size={11} style={{ display: 'inline', marginRight: 4 }} />
                            {idea.nextStep}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {sorted.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">💡</div>
            <p>No ideas match your filter.</p>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => { setFilter('all'); setSearch(''); }}>
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Add Idea Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Capture New Idea" size="md">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Idea Title *</label>
            <input className="input" placeholder="Name this idea..." value={newIdea.title} onChange={e => setNewIdea(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Description</label>
            <textarea className="textarea" placeholder="Describe the idea, the opportunity, the potential..." value={newIdea.description} onChange={e => setNewIdea(p => ({ ...p, description: e.target.value }))} />
          </div>
          <div className="grid-2">
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Category</label>
              <select className="input" value={newIdea.category} onChange={e => setNewIdea(p => ({ ...p, category: e.target.value }))}>
                {Object.entries(CATEGORY_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.emoji} {v.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Life Area</label>
              <select className="input" value={newIdea.area} onChange={e => setNewIdea(p => ({ ...p, area: e.target.value }))}>
                {['brand', 'music', 'client', 'work', 'personal'].map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>
              Tags <span style={{ fontWeight: 400, color: 'var(--grey-400)' }}>(comma-separated)</span>
            </label>
            <input className="input" placeholder="TikTok, music, passive income..." value={newIdea.tags} onChange={e => setNewIdea(p => ({ ...p, tags: e.target.value }))} />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => setShowAddModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={addIdea}><Lightbulb size={14} /> Add Idea</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
