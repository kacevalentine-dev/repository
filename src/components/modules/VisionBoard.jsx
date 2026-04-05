import { useState } from 'react';
import { Plus, Upload, X, ImageIcon, Video, Quote, Link2, Sparkles, Grid3x3 } from 'lucide-react';
import Modal from '../shared/Modal';
import { VISION_BOARDS } from '../../data/initialData';

const BOARD_GRADIENTS = {
  pink: 'linear-gradient(135deg, var(--pink-50), var(--pink-100))',
  purple: 'linear-gradient(135deg, var(--purple-100), var(--purple-200))',
  grey: 'linear-gradient(135deg, var(--grey-50), var(--grey-100))',
};

const BOARD_BORDER = {
  pink: 'var(--pink-200)',
  purple: 'var(--purple-200)',
  grey: 'var(--grey-200)',
};

const BOARD_ACCENT = {
  pink: 'var(--pink-500)',
  purple: 'var(--purple-500)',
  grey: 'var(--grey-500)',
};

const ITEM_TYPES = [
  { id: 'image', label: 'Image', icon: ImageIcon },
  { id: 'video', label: 'Video', icon: Video },
  { id: 'quote', label: 'Quote', icon: Quote },
  { id: 'goal', label: 'Goal / Intention', icon: Sparkles },
  { id: 'link', label: 'Link', icon: Link2 },
];

const SAMPLE_ITEMS = {
  personal: [
    { id: 1, type: 'quote', content: 'A home that feels like a sanctuary. People I love around the table.', label: 'Dream Home Life' },
    { id: 2, type: 'goal', content: 'Travel to 3 new countries this year', label: 'Adventure' },
    { id: 3, type: 'quote', content: 'Health is my first wealth. Move, nourish, rest.', label: 'Wellness' },
  ],
  music: [
    { id: 1, type: 'goal', content: 'Release debut album Ocean Static by December 2026', label: 'Album Goal' },
    { id: 2, type: 'quote', content: 'Play a sold-out headline show. Feel the room vibrate.', label: 'Stage Dream' },
    { id: 3, type: 'goal', content: '10K Spotify monthly listeners', label: 'Streaming Goal' },
  ],
  brand: [
    { id: 1, type: 'goal', content: '100K TikTok followers by end of year', label: 'Growth Goal' },
    { id: 2, type: 'quote', content: 'A brand that is magnetic, authentic, and undeniably mine.', label: 'Brand Vision' },
    { id: 3, type: 'goal', content: 'Launch digital product or course', label: 'Revenue Stream' },
  ],
  redcoach: [
    { id: 1, type: 'quote', content: 'Leadership that leaves people better than I found them.', label: 'Leadership Vision' },
    { id: 2, type: 'goal', content: 'Promoted to senior role by Q3 2026', label: 'Career Goal' },
  ],
  clients: [
    { id: 1, type: 'goal', content: 'Sabrina Jones: 10x her personal brand reach', label: 'Client Win' },
    { id: 2, type: 'goal', content: 'Sea Glass Med Spa: fully booked every week', label: 'Client Win' },
    { id: 3, type: 'quote', content: 'My clients succeed wildly. Their results are my portfolio.', label: 'Client Vision' },
  ],
};

function VisionItem({ item, onDelete, accentColor }) {
  const icons = { quote: Quote, goal: Sparkles, image: ImageIcon, video: Video, link: Link2 };
  const Icon = icons[item.type] || Sparkles;
  const typeColors = {
    quote: { bg: 'var(--pink-50)', border: 'var(--pink-100)', color: 'var(--pink-600)' },
    goal: { bg: 'var(--purple-100)', border: 'var(--purple-200)', color: 'var(--purple-600)' },
    image: { bg: 'var(--grey-100)', border: 'var(--grey-200)', color: 'var(--grey-600)' },
    video: { bg: 'var(--grey-100)', border: 'var(--grey-200)', color: 'var(--grey-600)' },
    link: { bg: 'var(--grey-50)', border: 'var(--grey-200)', color: 'var(--grey-500)' },
  };
  const colors = typeColors[item.type] || typeColors.goal;

  return (
    <div style={{
      background: 'white',
      border: `1px solid ${colors.border}`,
      borderRadius: 12,
      padding: '14px 16px',
      position: 'relative',
      transition: 'transform 0.15s, box-shadow 0.15s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <button
        onClick={() => onDelete(item.id)}
        style={{
          position: 'absolute', top: 8, right: 8,
          width: 22, height: 22,
          border: 'none', background: 'var(--grey-100)',
          borderRadius: '50%', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: 0, transition: 'opacity 0.15s',
          color: 'var(--grey-500)',
        }}
        className="delete-btn"
      >
        <X size={11} />
      </button>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <div style={{
          width: 28, height: 28,
          background: colors.bg,
          borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={13} color={colors.color} />
        </div>
        <div>
          {item.label && (
            <div style={{ fontSize: 10, fontWeight: 600, color: colors.color, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
              {item.label}
            </div>
          )}
          <p style={{
            fontSize: 13, lineHeight: 1.6, color: 'var(--grey-700)',
            fontFamily: item.type === 'quote' ? 'var(--font-serif)' : 'var(--font-sans)',
            fontStyle: item.type === 'quote' ? 'italic' : 'normal',
          }}>
            {item.type === 'quote' ? `"${item.content}"` : item.content}
          </p>
        </div>
      </div>
      <style>{`.delete-btn { opacity: 0; } div:hover > .delete-btn { opacity: 1; }`}</style>
    </div>
  );
}

export default function VisionBoard() {
  const [activeBoard, setActiveBoard] = useState('personal');
  const [boards, setBoards] = useState(() => {
    const initial = {};
    VISION_BOARDS.forEach(b => { initial[b.id] = [...(SAMPLE_ITEMS[b.id] || [])]; });
    return initial;
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ type: 'goal', content: '', label: '' });
  const [nextId, setNextId] = useState(100);

  const currentBoard = VISION_BOARDS.find(b => b.id === activeBoard);
  const currentItems = boards[activeBoard] || [];

  const addItem = () => {
    if (!newItem.content.trim()) return;
    setBoards(prev => ({
      ...prev,
      [activeBoard]: [...(prev[activeBoard] || []), { ...newItem, id: nextId }],
    }));
    setNextId(n => n + 1);
    setNewItem({ type: 'goal', content: '', label: '' });
    setShowAddModal(false);
  };

  const deleteItem = (itemId) => {
    setBoards(prev => ({
      ...prev,
      [activeBoard]: prev[activeBoard].filter(i => i.id !== itemId),
    }));
  };

  const gradient = BOARD_GRADIENTS[currentBoard?.color || 'pink'];
  const accent = BOARD_ACCENT[currentBoard?.color || 'pink'];
  const border = BOARD_BORDER[currentBoard?.color || 'pink'];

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
            <Grid3x3 size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 700 }}>Vision Boards</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Your visual empire — inspiration, dreams & intentions</p>
          </div>
        </div>
      </div>

      {/* Board Selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {VISION_BOARDS.map(board => (
          <button
            key={board.id}
            onClick={() => setActiveBoard(board.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '8px 16px',
              borderRadius: 10,
              border: `1px solid ${activeBoard === board.id ? BOARD_BORDER[board.color] : 'var(--grey-200)'}`,
              background: activeBoard === board.id ? BOARD_GRADIENTS[board.color] : 'white',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: activeBoard === board.id ? 600 : 400,
              color: activeBoard === board.id ? BOARD_ACCENT[board.color] : 'var(--grey-600)',
              fontFamily: 'var(--font-sans)',
              transition: 'all 0.15s',
            }}
          >
            <span>{board.emoji}</span>
            <span>{board.title}</span>
            <span style={{
              fontSize: 11, padding: '1px 6px',
              background: activeBoard === board.id ? 'white' : 'var(--grey-100)',
              borderRadius: 99, color: 'var(--text-secondary)',
            }}>
              {(boards[board.id] || []).length}
            </span>
          </button>
        ))}
      </div>

      {/* Active Board */}
      <div style={{
        background: gradient,
        border: `1px solid ${border}`,
        borderRadius: 20,
        padding: 24,
        minHeight: 400,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 24 }}>{currentBoard?.emoji}</span>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 700, color: 'var(--grey-900)' }}>
                  {currentBoard?.title}
                </h2>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{currentBoard?.subtitle}</p>
              </div>
            </div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
            <Plus size={13} /> Add to Board
          </button>
        </div>

        {currentItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🌸</div>
            <p>Your vision board is empty.</p>
            <p style={{ marginTop: 4, fontSize: 12 }}>Add quotes, goals, images & intentions to paint your vision.</p>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setShowAddModal(true)}>
              <Plus size={14} /> Add First Item
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 14,
          }}>
            {currentItems.map(item => (
              <VisionItem
                key={item.id}
                item={item}
                onDelete={deleteItem}
                accentColor={accent}
              />
            ))}
            {/* Add placeholder */}
            <button
              onClick={() => setShowAddModal(true)}
              style={{
                background: 'transparent',
                border: `2px dashed ${border}`,
                borderRadius: 12,
                padding: 20,
                cursor: 'pointer',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: 8, color: 'var(--grey-400)',
                transition: 'all 0.15s', minHeight: 100,
                fontFamily: 'var(--font-sans)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent; e.currentTarget.style.background = 'rgba(255,255,255,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.color = 'var(--grey-400)'; e.currentTarget.style.background = 'transparent'; }}
            >
              <Plus size={20} />
              <span style={{ fontSize: 12 }}>Add item</span>
            </button>
          </div>
        )}
      </div>

      {/* Add Item Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title={`Add to ${currentBoard?.title}`} size="md">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 8 }}>
              Item Type
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {ITEM_TYPES.map(type => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setNewItem(prev => ({ ...prev, type: type.id }))}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '7px 13px',
                      borderRadius: 8,
                      border: `1px solid ${newItem.type === type.id ? 'var(--pink-300)' : 'var(--grey-200)'}`,
                      background: newItem.type === type.id ? 'var(--pink-50)' : 'white',
                      color: newItem.type === type.id ? 'var(--pink-600)' : 'var(--grey-600)',
                      cursor: 'pointer', fontSize: 12, fontWeight: 500,
                      fontFamily: 'var(--font-sans)',
                      transition: 'all 0.15s',
                    }}
                  >
                    <Icon size={13} /> {type.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>
              Label / Title <span style={{ fontWeight: 400, color: 'var(--grey-400)' }}>(optional)</span>
            </label>
            <input
              className="input"
              placeholder="e.g. Dream Home, Album Goal, Brand Vision..."
              value={newItem.label}
              onChange={e => setNewItem(prev => ({ ...prev, label: e.target.value }))}
            />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--grey-700)', display: 'block', marginBottom: 6 }}>
              Content / Description *
            </label>
            <textarea
              className="textarea"
              style={{ minHeight: 100 }}
              placeholder={
                newItem.type === 'quote' ? 'Enter an inspiring quote or affirmation...' :
                newItem.type === 'goal' ? 'Describe your goal or intention clearly...' :
                newItem.type === 'image' ? 'Paste an image URL or describe the visual...' :
                newItem.type === 'link' ? 'Paste a URL...' :
                'Add your inspiration item...'
              }
              value={newItem.content}
              onChange={e => setNewItem(prev => ({ ...prev, content: e.target.value }))}
            />
          </div>
          {(newItem.type === 'image' || newItem.type === 'video') && (
            <div style={{
              background: 'var(--grey-50)', border: '2px dashed var(--grey-200)',
              borderRadius: 10, padding: 20, textAlign: 'center',
            }}>
              <Upload size={20} color="var(--grey-400)" style={{ marginBottom: 8 }} />
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Upload functionality would connect to cloud storage.<br />
                For now, paste a URL above or describe your vision image.
              </p>
            </div>
          )}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
            <button className="btn btn-ghost" onClick={() => setShowAddModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={addItem}>
              <Plus size={14} /> Add to Board
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
