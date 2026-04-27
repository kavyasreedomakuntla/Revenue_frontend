import { useCallback } from 'react';
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../utils/formatters';
import { BACKLOG_BU_QUARTERLY, BACKLOG_BU_MONTHLY } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const dp = payload[0]?.payload || {};
  const items = [
    { key: 'publicSector', label: 'Public Sector', color: '#0ea5e9' },
    { key: 'commercial', label: 'Commercial', color: '#4f46e5' },
  ].filter(i => dp[i.key] > 0);
  const total = items.reduce((s, i) => s + (dp[i.key] || 0), 0);

  return (
    <div style={{
      background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10,
      padding: '12px 16px', boxShadow: '0 8px 24px rgba(15,23,42,0.12)', minWidth: 190,
    }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>{label}</div>
      {items.map(item => (
        <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', gap: 18, marginBottom: 5 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: item.color, flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: '#64748b' }}>{item.label}</span>
          </div>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#0f172a' }}>{formatCurrency(dp[item.key])}</span>
        </div>
      ))}
      <div style={{ borderTop: '1px solid #f1f5f9', marginTop: 8, paddingTop: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: dp.target ? 4 : 0 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#0f172a' }}>Total</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#4f46e5' }}>{formatCurrency(total)}</span>
        </div>
        {dp.target && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: '#ef4444', fontWeight: 600 }}>Target</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#ef4444' }}>{formatCurrency(dp.target)}</span>
          </div>
        )}
      </div>
    </div>
  );
};

const yFmt = v => v >= 1e6 ? `$${v / 1e6}M` : v >= 1e3 ? `$${v / 1e3}K` : `$${v}`;

export default function BacklogChart({ quarter, view }) {
  const getData = useCallback(() => {
    if (quarter === 'YTD') {
      return view === 'Monthly' ? BACKLOG_BU_MONTHLY.YTD : BACKLOG_BU_QUARTERLY;
    }
    return BACKLOG_BU_MONTHLY[quarter] || [];
  }, [quarter, view]);

  const data = getData();

  return (
    <div style={{
      background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12,
      padding: '18px 20px', boxShadow: '0 1px 4px rgba(15,23,42,0.05)',
      marginBottom: 14,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 3, height: 18, borderRadius: 2, background: 'linear-gradient(180deg,#7c3aed,#0ea5e9)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>Backlog</span>
            <span style={{ fontSize: 10, color: '#94a3b8', fontStyle: 'italic' }}>Certinia fhr — by business unit — click a bar or legend to drill down</span>
          </div>
        </div>
        <select style={{
          padding: '5px 26px 5px 10px', background: '#f8fafc', border: '1px solid #e2e8f0',
          borderRadius: 7, fontSize: 11.5, color: '#0f172a', cursor: 'pointer', appearance: 'none', fontWeight: 600,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%2394a3b8'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center',
        }}>
          <option>Business Unit</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={data} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={yFmt} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={46} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(79,70,229,0.04)' }} />
          <Bar dataKey="publicSector" stackId="a" fill="#0ea5e9" maxBarSize={64} />
          <Bar dataKey="commercial" stackId="a" fill="#4f46e5" maxBarSize={64} radius={[4, 4, 0, 0]} />
          <Line type="monotone" dataKey="target" stroke="#ef4444" strokeDasharray="6 3" strokeWidth={1.5} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingLeft: 46, marginTop: 4 }}>
        {[{ color: '#0ea5e9', label: 'Public Sector' }, { color: '#4f46e5', label: 'Commercial' }].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: item.color }} />
            <span style={{ fontSize: 10.5, color: '#64748b' }}>{item.label}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <svg width={16} height={8}><line x1="0" y1="4" x2="16" y2="4" stroke="#ef4444" strokeDasharray="5 2" strokeWidth={1.5} /></svg>
          <span style={{ fontSize: 10.5, color: '#64748b' }}>Target</span>
        </div>
      </div>
    </div>
  );
}
