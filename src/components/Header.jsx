import { RefreshCw, LogOut, Bell } from 'lucide-react';

export default function Header({ onRefresh }) {
  return (
    <header style={{
      background: '#fff',
      borderBottom: '1px solid #e2e8f0',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 56,
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 1px 3px rgba(15,23,42,0.06)',
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'linear-gradient(135deg,#4f46e5,#0ea5e9)',
          borderRadius: 8, padding: '5px 11px',
        }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }}>
            egen<sup style={{ fontSize: 8 }}>AI</sup>
          </span>
        </div>

        <div style={{ width: 1, height: 28, background: '#e2e8f0' }} />

        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>Operations Dashboard</div>
          <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 1, display: 'flex', alignItems: 'center', gap: 5 }}>
            Real-time · Salesforce, Certinia &amp; Darwinbox
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 3,
              background: '#f0fdf4', border: '1px solid #bbf7d0',
              borderRadius: 10, padding: '1px 6px', fontSize: 9, color: '#16a34a', fontWeight: 700,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
              LIVE
            </span>
          </div>
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          fontSize: 10.5, color: '#94a3b8', background: '#f8fafc',
          border: '1px solid #e2e8f0', borderRadius: 6, padding: '3px 10px',
        }}>Cached</span>
        <button onClick={onRefresh} title="" style={{
          display: 'flex', alignItems: 'center', gap: 5,
          background: '#4f46e5', border: 'none', borderRadius: 7,
          padding: '6px 14px', fontSize: 11.5, color: '#fff',
          cursor: 'pointer', fontWeight: 600, transition: 'background 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#4338ca'}
          onMouseLeave={e => e.currentTarget.style.background = '#4f46e5'}
        >
          <RefreshCw size={11} strokeWidth={2.5} /> Refresh
        </button>
        <span style={{ fontSize: 11, color: '#64748b' }}>vamsi.sannidhanam@egen.ai</span>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 5,
          background: '#f8fafc', border: '1px solid #e2e8f0',
          borderRadius: 7, padding: '5px 12px', fontSize: 11, color: '#64748b', cursor: 'pointer',
        }}>
          <LogOut size={11} /> Sign out
        </button>
      </div>
    </header>
  );
}
