import { TrendingUp, Database, Activity, BarChart2 } from 'lucide-react';

const CARDS = [
  {
    label: 'Revenue',
    value: '$24.1M',
    pct: 36,
    pctLabel: 'of annual target',
    icon: TrendingUp,
    accent: '#ef4444',
    lightBg: '#fef2f2',
    barColor: '#ef4444',
    iconBg: '#fee2e2',
  },
  {
    label: 'Backlog',
    value: '$34.0M',
    pct: 84,
    pctLabel: 'of Q1 target',
    icon: Database,
    accent: '#7c3aed',
    lightBg: '#f5f3ff',
    barColor: '#7c3aed',
    iconBg: '#ede9fe',
  },
  {
    label: 'Active Projects',
    value: '122',
    pct: null,
    pctLabel: 'With revenue in period',
    icon: Activity,
    accent: '#10b981',
    lightBg: '#f0fdf4',
    barColor: '#10b981',
    iconBg: '#d1fae5',
  },
  {
    label: 'Avg Project Revenue',
    value: '$197K',
    pct: null,
    pctLabel: '100 projects tracked',
    icon: BarChart2,
    accent: '#f59e0b',
    lightBg: '#fffbeb',
    barColor: '#f59e0b',
    iconBg: '#fef3c7',
  },
];

export default function KPICards() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 16 }}>
      {CARDS.map(card => {
        const Icon = card.icon;
        return (
          <div key={card.label} style={{
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderLeft: `4px solid ${card.accent}`,
            borderRadius: 10,
            padding: '16px 18px',
            display: 'flex', flexDirection: 'column', gap: 10,
            boxShadow: '0 1px 4px rgba(15,23,42,0.05)',
            transition: 'box-shadow 0.2s, transform 0.2s',
            cursor: 'default',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = `0 4px 16px rgba(15,23,42,0.1)`;
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = '0 1px 4px rgba(15,23,42,0.05)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.7 }}>
                {card.label}
              </span>
              <div style={{
                width: 30, height: 30, borderRadius: 8, background: card.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={14} color={card.accent} strokeWidth={2.2} />
              </div>
            </div>

            <div style={{ fontSize: 28, fontWeight: 800, color: card.accent, letterSpacing: '-1px', lineHeight: 1 }}>
              {card.value}
            </div>

            <div>
              <div style={{ fontSize: 10.5, color: '#94a3b8', marginBottom: card.pct !== null ? 6 : 0 }}>
                {card.pct !== null && (
                  <span style={{ fontWeight: 700, color: card.accent, marginRight: 4 }}>{card.pct}%</span>
                )}
                {card.pctLabel}
              </div>
              {card.pct !== null && (
                <div style={{ height: 5, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${card.pct}%`,
                    background: card.barColor, borderRadius: 4,
                    transition: 'width 0.8s cubic-bezier(.4,0,.2,1)',
                  }} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
