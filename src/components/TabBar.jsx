const TABS = ['Scorecard', 'Bookings', 'Revenue', 'Margin', 'Resources'];

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <div style={{
      background: '#fff',
      borderBottom: '1px solid #e2e8f0',
      padding: '8px 24px',
      display: 'flex', gap: 4, alignItems: 'center',
    }}>
      {TABS.map(tab => {
        const active = activeTab === tab;
        return (
          <button key={tab} onClick={() => onTabChange(tab)} style={{
            padding: '6px 16px',
            border: 'none',
            borderRadius: 6,
            background: active ? '#4f46e5' : 'transparent',
            color: active ? '#fff' : '#64748b',
            fontSize: 12.5, fontWeight: active ? 600 : 400,
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
            onMouseEnter={e => { if (!active) e.currentTarget.style.background = '#f1f5f9'; }}
            onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
