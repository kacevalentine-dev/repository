import { useState } from 'react';
import { Music, Plus, Mic2, Disc3, Users, Calendar, Play, Edit3, Star, Sparkles } from 'lucide-react';
import Modal from '../shared/Modal';
import { SONG_IDEAS } from '../../data/initialData';

const STATUS_CONFIG = {
  idea: { label: 'Idea', bg: 'var(--pink-50)', color: 'var(--pink-600)', border: 'var(--pink-100)' },
  demo: { label: 'Demo', bg: 'var(--purple-100)', color: 'var(--purple-600)', border: 'var(--purple-200)' },
  recording: { label: 'Recording', bg: '#fef3c7', color: '#d97706', border: '#fde68a' },
  complete: { label: 'Complete', bg: '#dcfce7', color: '#16a34a', border: '#bbf7d0' },
  released: { label: 'Released', bg: 'var(--grey-900)', color: 'white', border: 'var(--grey-700)' },
};

const MOOD_EMOJIS = {
  dreamy: '🌙', anthemic: '🔥', intimate: '💫', ethereal: '✨',
  dark: '🖤', upbeat: '⚡', melancholic: '🌧️', empowering: '💪',
};

const RECORDING_SCHEDULE = [
  { id: 1, date: 'Apr 7', session: 'Ocean Static — vocals & harmonies', collaborator: 'Full band', studio: 'Home studio', status: 'confirmed' },
  { id: 2, date: 'Apr 10', session: 'Glass Empire — drum tracking', collaborator: 'Jake (drums)', studio: 'Studio B', status: 'confirmed' },
  { id: 3, date: 'Apr 14', session: 'New ideas brainstorm', collaborator: 'Full band', studio: 'Home studio', status: 'tentative' },
  { id: 4, date: 'Apr 21', session: 'Ocean Static — final mix review', collaborator: 'Producer Leo', studio: 'Remote', status: 'confirmed' },
];

const RELEASE_PLAN = [
  { id: 1, title: 'Ocean Static', type: 'Single', date: 'May 12, 2026', status: 'on-track', platforms: ['Spotify', 'Apple Music', 'TikTok'] },
  { id: 2, title: 'Glass Empire', type: 'Single', date: 'Jul 2026', status: 'in-progress', platforms: ['All platforms'] },
  { id: 3, title: 'Debut Album', type: 'Album', date: 'Dec 2026', status: 'planning', platforms: ['All platforms'] },
];

export default function MusicHub() {
  const [songs, setSongs] = useState(SONG_IDEAS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSong, setEditingSong] = useState(null);
  const [newSong, setNewSong] = useState({ title: '', lyric: '', mood: 'dreamy', status: 'idea', priority: 'med' });
  const [activeTab, setActiveTab] = useState('songs');

  const addSong = () => {
    if (!newSong.title.trim()) return;
    setSongs(prev => [...prev, { ...newSong, id: Date.now() }]);
    setNewSong({ title: '', lyric: '', mood: 'dreamy', status: 'idea', priority: 'med' });
    setShowAddModal(false);
  };

  const cycleStatus = (id) => {
    const cycle = ['idea', 'demo', 'recording', 'complete', 'released'];
    setSongs(prev => prev.map(s => {
      if (s.id !== id) return s;
      return { ...s, status: cycle[(cycle.indexOf(s.status) + 1) % cycle.length] };
    }));
  };

  const tabs = [
    { id: 'songs', label: 'Song Ideas', icon: Music },
    { id: 'schedule', label: 'Recording Schedule', icon: Calendar },
    { id: 'release', label: 'Release Plan', icon: Disc3 },
  ];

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
            <Music size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Music & Band</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Songs, lyrics, recording & release planning</p>
          </div>
          <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={() => setShowAddModal(true)}>
            <Plus size={14} /> New Song Idea
          </button>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Song Ideas', value: songs.length, emoji: '💡' },
          { label: 'In Recording', value: songs.filter(s => s.status === 'recording').length, emoji: '🎙️' },
          { label: 'Demos Ready', value: songs.filter(s => s.status === 'demo').length, emoji: '🎵' },
          { label: 'Releases Planned', value: RELEASE_PLAN.length, emoji: '🚀' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: 22, marginBottom: 4 }}>{s.emoji}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'var(--grey-50)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 16px',
              borderRadius: 9,
              border: 'none',
              background: activeTab === tab.id ? 'white' : 'transparent',
              color: activeTab === tab.id ? 'var(--purple-600)' : 'var(--grey-500)',
              cursor: 'pointer', fontSize: 12, fontWeight: activeTab === tab.id ? 600 : 400,
              fontFamily: 'var(--font-sans)',
              boxShadow: activeTab === tab.id ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s',
            }}>
              <Icon size={13} /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Song Ideas Tab */}
      {activeTab === 'songs' && (
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {songs.map(song => {
              const sc = STATUS_CONFIG[song.status] || STATUS_CONFIG.idea;
              return (
                <div key={song.id} className="card" style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 40, height: 40,
                      background: 'linear-gradient(135deg, var(--purple-100), var(--pink-100))',
                      borderRadius: 10,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 18, flexShrink: 0,
                    }}>
                      {MOOD_EMOJIS[song.mood] || '🎵'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 600, color: 'var(--grey-900)' }}>
                          {song.title}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                          {song.mood}
                        </span>
                        {song.priority === 'high' && (
                          <span className="badge badge-pink" style={{ fontSize: 10 }}>
                            <Star size={9} /> Priority
                          </span>
                        )}
                      </div>
                      {song.lyric && (
                        <p style={{
                          fontSize: 13, fontStyle: 'italic',
                          color: 'var(--grey-600)', fontFamily: 'var(--font-serif)',
                          lineHeight: 1.6, marginBottom: 8,
                        }}>
                          "{song.lyric}..."
                        </p>
                      )}
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <button
                          onClick={() => cycleStatus(song.id)}
                          style={{
                            fontSize: 11, padding: '3px 10px',
                            background: sc.bg, color: sc.color,
                            border: `1px solid ${sc.border}`, borderRadius: 99,
                            cursor: 'pointer', fontWeight: 600, fontFamily: 'var(--font-sans)',
                          }}
                        >
                          {sc.label}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* AI Lyric Suggestion */}
          <div style={{
            marginTop: 20,
            background: 'linear-gradient(135deg, var(--purple-100), var(--pink-50))',
            border: '1px solid var(--purple-200)',
            borderRadius: 12, padding: '16px 20px',
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--purple-600)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              ✨ AI Lyric Inspiration
            </div>
            <p style={{ fontSize: 13, color: 'var(--grey-700)', lineHeight: 1.7, fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
              "The signal breaks through in the spaces between silence — that's where your Ocean Static lives."
            </p>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.6 }}>
              <strong>Connection found:</strong> "Ocean Static" theme of frequencies searching for connection aligns with your personal brand message of authentic community building. Consider weaving this into a TikTok series.
            </p>
          </div>
        </div>
      )}

      {/* Recording Schedule Tab */}
      {activeTab === 'schedule' && (
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Recording Schedule</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {RECORDING_SCHEDULE.map(session => (
              <div key={session.id} style={{
                display: 'flex', gap: 12, alignItems: 'flex-start',
                padding: '12px 16px',
                background: session.status === 'confirmed' ? 'var(--purple-100)' : 'var(--grey-50)',
                borderRadius: 10,
                borderLeft: `3px solid ${session.status === 'confirmed' ? 'var(--purple-500)' : 'var(--grey-300)'}`,
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--purple-600)', minWidth: 48 }}>{session.date}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--grey-800)' }}>{session.session}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>
                    👥 {session.collaborator} · 📍 {session.studio}
                  </div>
                </div>
                <span style={{
                  fontSize: 11, padding: '2px 8px',
                  background: session.status === 'confirmed' ? '#dcfce7' : '#fef3c7',
                  color: session.status === 'confirmed' ? '#16a34a' : '#d97706',
                  borderRadius: 99, fontWeight: 600,
                }}>
                  {session.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Release Plan Tab */}
      {activeTab === 'release' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {RELEASE_PLAN.map(release => (
            <div key={release.id} className="card" style={{
              background: release.type === 'Album' ? 'linear-gradient(135deg, var(--purple-100), var(--pink-50))' : 'white',
            }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{
                  width: 48, height: 48,
                  background: 'linear-gradient(135deg, var(--purple-400), var(--pink-400))',
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Disc3 size={22} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700 }}>{release.title}</span>
                    <span className="badge badge-grey">{release.type}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {release.platforms.map(p => (
                      <span key={p} className="tag" style={{ fontSize: 10 }}>{p}</span>
                    ))}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--grey-800)' }}>{release.date}</div>
                  <span style={{
                    fontSize: 11, padding: '2px 8px',
                    background: release.status === 'on-track' ? '#dcfce7' : release.status === 'in-progress' ? 'var(--purple-100)' : 'var(--grey-100)',
                    color: release.status === 'on-track' ? '#16a34a' : release.status === 'in-progress' ? 'var(--purple-600)' : 'var(--grey-600)',
                    borderRadius: 99, fontWeight: 600, display: 'inline-block', marginTop: 3,
                  }}>
                    {release.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Song Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="New Song Idea">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Song Title *</label>
            <input className="input" placeholder="e.g. Ocean Static, Midnight Frequency..." value={newSong.title} onChange={e => setNewSong(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Opening Lyric / Hook</label>
            <textarea className="textarea" placeholder="Capture that first lyric before it escapes..." value={newSong.lyric} onChange={e => setNewSong(p => ({ ...p, lyric: e.target.value }))} />
          </div>
          <div className="grid-2">
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Mood / Vibe</label>
              <select className="input" value={newSong.mood} onChange={e => setNewSong(p => ({ ...p, mood: e.target.value }))}>
                {Object.keys(MOOD_EMOJIS).map(m => <option key={m} value={m}>{MOOD_EMOJIS[m]} {m}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>Priority</label>
              <select className="input" value={newSong.priority} onChange={e => setNewSong(p => ({ ...p, priority: e.target.value }))}>
                <option value="high">High</option>
                <option value="med">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => setShowAddModal(false)}>Cancel</button>
            <button className="btn btn-purple" onClick={addSong}><Plus size={14} /> Add Song</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
