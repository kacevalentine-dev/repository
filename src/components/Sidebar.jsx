import { useState } from 'react';
import {
  Sun, Moon, Star, Music, Briefcase, Heart, Lightbulb,
  BarChart2, ImageIcon, Calendar, ChevronLeft, ChevronRight,
  Sparkles, Flower2
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'morning', label: 'Morning Brief', icon: Sun, badge: 'AM' },
  { id: 'vision', label: 'Vision Boards', icon: ImageIcon, badge: null },
  { id: 'career', label: 'Career & Influence', icon: Star, badge: null },
  { id: 'music', label: 'Music & Band', icon: Music, badge: null },
  { id: 'clients', label: 'Client Work', icon: Briefcase, badge: '2' },
  { id: 'life', label: 'Life Optimization', icon: Heart, badge: null },
  { id: 'quantum', label: 'Quantum Mindset', icon: Sparkles, badge: null },
  { id: 'ideas', label: 'Idea Vault', icon: Lightbulb, badge: null },
  { id: 'analytics', label: 'Analytics', icon: BarChart2, badge: null },
  { id: 'night', label: 'Night Routine', icon: Moon, badge: 'PM' },
];

export default function Sidebar({ activeModule, setActiveModule }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside style={{
      width: collapsed ? 68 : 220,
      minWidth: collapsed ? 68 : 220,
      height: '100vh',
      background: 'white',
      borderRight: '1px solid var(--pink-100)',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      transition: 'width 0.25s ease, min-width 0.25s ease',
      zIndex: 100,
      boxShadow: '2px 0 12px rgba(244,63,126,0.06)',
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '20px 0' : '24px 20px 20px',
        borderBottom: '1px solid var(--pink-100)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'flex-start',
        gap: 10,
        minHeight: 80,
      }}>
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, var(--pink-400), var(--purple-500))',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(244,63,126,0.3)',
        }}>
          <Flower2 size={18} color="white" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 13, fontWeight: 700, color: 'var(--grey-900)', lineHeight: 1.2 }}>
              Kace Valentine
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-secondary)', letterSpacing: '0.06em', fontWeight: 500, textTransform: 'uppercase' }}>
              Life Dashboard
            </div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto', overflowX: 'hidden' }}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              title={collapsed ? item.label : undefined}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: collapsed ? '10px 0' : '9px 12px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                borderRadius: 10,
                border: 'none',
                background: isActive
                  ? 'linear-gradient(135deg, var(--pink-50), var(--purple-100))'
                  : 'transparent',
                color: isActive ? 'var(--pink-600)' : 'var(--grey-500)',
                cursor: 'pointer',
                marginBottom: 2,
                transition: 'all 0.15s ease',
                position: 'relative',
                fontFamily: 'var(--font-sans)',
                textAlign: 'left',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'var(--pink-50)';
                  e.currentTarget.style.color = 'var(--grey-700)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--grey-500)';
                }
              }}
            >
              {isActive && (
                <span style={{
                  position: 'absolute',
                  left: 0, top: '20%', bottom: '20%',
                  width: 3,
                  background: 'linear-gradient(180deg, var(--pink-500), var(--purple-500))',
                  borderRadius: '0 2px 2px 0',
                }} />
              )}
              <Icon size={16} style={{ flexShrink: 0 }} />
              {!collapsed && (
                <>
                  <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 400, flex: 1, whiteSpace: 'nowrap' }}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span style={{
                      fontSize: 10, fontWeight: 700, padding: '1px 7px',
                      background: isActive ? 'var(--pink-200)' : 'var(--grey-100)',
                      color: isActive ? 'var(--pink-700)' : 'var(--grey-500)',
                      borderRadius: 99,
                    }}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div style={{
        padding: '12px 8px',
        borderTop: '1px solid var(--pink-100)',
      }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: 8,
            padding: '8px 12px',
            border: 'none',
            background: 'transparent',
            borderRadius: 10,
            cursor: 'pointer',
            color: 'var(--grey-400)',
            fontSize: 12,
            fontFamily: 'var(--font-sans)',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--pink-500)'; e.currentTarget.style.background = 'var(--pink-50)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--grey-400)'; e.currentTarget.style.background = 'transparent'; }}
        >
          {collapsed ? <ChevronRight size={16} /> : (
            <>
              <ChevronLeft size={16} />
              <span>Collapse</span>
            </>
          )}
        </button>
        {!collapsed && (
          <div style={{ padding: '8px 12px 0', fontSize: 10, color: 'var(--grey-300)', textAlign: 'center' }}>
            Your command center ✦
          </div>
        )}
      </div>
    </aside>
  );
}
