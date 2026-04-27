import { formatCurrency } from '../utils/formatters';
import { DRILLDOWN_DATA } from '../data/mockData';

export default function DrillDownModal({ dataPoint, groupBy, onClose }) {
  if (!dataPoint) return null;

  const period = dataPoint.period || dataPoint.label || '';
  const rows = DRILLDOWN_DATA[period] || DRILLDOWN_DATA['2026-Q1'] || [];
  const total = rows.reduce((s, r) => s + (r.revenue || 0), 0);
  const totalProjects = rows.reduce((s, r) => s + (r.projects || 0), 0);
  const avgRev = totalProjects > 0 ? Math.round(total / totalProjects) : 0;
  const isMonth = !period.includes('-');
  const displayPeriod = isMonth ? `${period} 2026` : period.replace('2026-', '') + ' 2026';
  const maxRevenue = Math.max(...rows.map(r => r.revenue || 0));

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(15,23,42,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backdropFilter: 'blur(6px)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: '#fff', borderRadius: 14,
        width: 680, maxWidth: '95vw', maxHeight: '85vh',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 24px 80px rgba(15,23,42,0.25)',
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 22px', borderBottom: '1px solid #f1f5f9',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: '#fafbff',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 4, height: 20, borderRadius: 2, background: 'linear-gradient(180deg,#4f46e5,#0ea5e9)' }} />
            <span style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>{displayPeriod}</span>
            <span style={{ fontSize: 12, color: '#64748b' }}>{formatCurrency(total)} · {totalProjects} projects</span>
            <span style={{
              fontSize: 10, fontWeight: 700, color: '#4f46e5',
              background: '#eef2ff', border: '1px solid #c7d2fe',
              padding: '2px 8px', borderRadius: 5,
            }}>{groupBy}</span>
          </div>
          <button onClick={onClose} style={{
            background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 7,
            padding: '5px 14px', fontSize: 11.5, color: '#64748b', cursor: 'pointer', fontWeight: 600,
            transition: 'background 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#e2e8f0'}
            onMouseLeave={e => e.currentTarget.style.background = '#f1f5f9'}
          >
            Close
          </button>
        </div>

        {/* Table */}
        <div style={{ overflowY: 'auto', flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 1 }}>
              <tr>
                {['Account', 'Revenue ▼', 'Active Projects', 'Avg Project Revenue'].map((col, i) => (
                  <th key={col} style={{
                    padding: '10px 16px', fontSize: 10, fontWeight: 700, color: '#94a3b8',
                    textTransform: 'uppercase', letterSpacing: 0.5,
                    textAlign: i === 0 ? 'left' : 'right',
                    borderBottom: '2px solid #f1f5f9', whiteSpace: 'nowrap',
                  }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f8fafc', transition: 'background 0.12s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f8faff'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '8px 16px', fontSize: 11.5 }}>
                    <div style={{ color: row.projects ? '#4f46e5' : '#94a3b8', fontWeight: 500, cursor: row.projects ? 'pointer' : 'default' }}>
                      {row.account}
                    </div>
                    {row.revenue > 0 && (
                      <div style={{ marginTop: 3, height: 3, background: '#f1f5f9', borderRadius: 2 }}>
                        <div style={{
                          height: '100%', width: `${(row.revenue / maxRevenue) * 100}%`,
                          background: 'linear-gradient(90deg,#4f46e5,#0ea5e9)', borderRadius: 2,
                        }} />
                      </div>
                    )}
                  </td>
                  <td style={{ padding: '8px 16px', fontSize: 11.5, fontWeight: 700, color: '#0f172a', textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {formatCurrency(row.revenue)}
                  </td>
                  <td style={{ padding: '8px 16px', fontSize: 11.5, color: '#475569', textAlign: 'right' }}>
                    {row.projects ?? '—'}
                  </td>
                  <td style={{ padding: '8px 16px', fontSize: 11.5, color: '#475569', textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {row.avgRevenue ? formatCurrency(row.avgRevenue) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ borderTop: '2px solid #f1f5f9', background: '#fafbff' }}>
                <td style={{ padding: '11px 16px', fontSize: 12, fontWeight: 800, color: '#0f172a' }}>Total</td>
                <td style={{ padding: '11px 16px', fontSize: 12, fontWeight: 800, color: '#4f46e5', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {formatCurrency(total)}
                </td>
                <td style={{ padding: '11px 16px', fontSize: 12, fontWeight: 700, color: '#0f172a', textAlign: 'right' }}>
                  {totalProjects}
                </td>
                <td style={{ padding: '11px 16px', fontSize: 12, fontWeight: 700, color: '#0f172a', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {formatCurrency(avgRev)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
