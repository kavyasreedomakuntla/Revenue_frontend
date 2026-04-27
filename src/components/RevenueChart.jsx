import { useState, useCallback } from 'react';
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { formatCurrency } from '../utils/formatters';
import {
  REVENUE_BU_QUARTERLY, REVENUE_BU_MONTHLY,
  REVENUE_COMPANY_QUARTERLY, REVENUE_SEGMENT_QUARTERLY,
  REVENUE_PRACTICE_QUARTERLY,
} from '../data/mockData';

const DROPDOWN_OPTIONS = ['Business Unit', 'Company', 'Segment', 'Practice'];

const COLORS = {
  'Business Unit': { publicSector: '#0ea5e9', commercial: '#4f46e5' },
  'Company':       { company: '#4f46e5' },
  'Segment': {
    foundation: '#7c3aed', earlyVelocity: '#4f46e5',
    strategic: '#2563eb', publicSector: '#0ea5e9', other: '#cbd5e1',
  },
  'Practice': {
    data: '#7c3aed', apps: '#4f46e5', aiml: '#2563eb',
    cloud: '#0ea5e9', salesforce: '#0891b2', other: '#cbd5e1',
  },
};

const LABEL_MAP = {
  publicSector: 'Public Sector', commercial: 'Commercial', company: 'Company',
  foundation: 'Foundation', earlyVelocity: 'Early Velocity', strategic: 'Strategic',
  other: 'Other', data: 'Data', apps: 'Apps', aiml: 'AI/ML', cloud: 'Cloud', salesforce: 'Salesforce',
};

const yFmt = v => v >= 1e6 ? `$${v / 1e6}M` : v >= 1e3 ? `$${v / 1e3}K` : `$${v}`;

const CustomTooltip = ({ active, payload, label, groupBy }) => {
  if (!active || !payload?.length) return null;
  const dp = payload[0]?.payload || {};
  const colors = COLORS[groupBy] || {};
  const items = payload.filter(p => p.dataKey !== 'target' && p.value > 0)
    .map(p => ({ key: p.dataKey, label: LABEL_MAP[p.dataKey] || p.dataKey, value: p.value, color: colors[p.dataKey] || p.color }));
  const total = items.reduce((s, i) => s + i.value, 0);

  return (
    <div style={{
      background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10,
      padding: '12px 16px', boxShadow: '0 8px 24px rgba(15,23,42,0.12)', minWidth: 190,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, gap: 12 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>{label}</span>
        {dp.isForecast && (
          <span style={{ fontSize: 9, background: '#fef3c7', color: '#d97706', border: '1px solid #fde68a', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>FORECAST</span>
        )}
      </div>
      {items.map(item => (
        <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', gap: 18, marginBottom: 5 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: item.color, flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: '#64748b' }}>{item.label}</span>
          </div>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#0f172a' }}>{formatCurrency(item.value)}</span>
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

export default function RevenueChart({ quarter, view, onBarClick }) {
  const [groupBy, setGroupBy] = useState('Business Unit');

  const getData = useCallback(() => {
    if (groupBy === 'Business Unit') {
      if (quarter === 'YTD') return view === 'Monthly' ? REVENUE_BU_MONTHLY.YTD : REVENUE_BU_QUARTERLY;
      return REVENUE_BU_MONTHLY[quarter] || [];
    }
    if (groupBy === 'Company') return REVENUE_COMPANY_QUARTERLY;
    if (groupBy === 'Segment') return REVENUE_SEGMENT_QUARTERLY;
    if (groupBy === 'Practice') return REVENUE_PRACTICE_QUARTERLY;
    return [];
  }, [groupBy, quarter, view]);

  const data = getData();
  const colors = COLORS[groupBy];

  const getBarKeys = () => {
    switch (groupBy) {
      case 'Business Unit': return ['publicSector', 'commercial'];
      case 'Company':       return ['company'];
      case 'Segment':       return ['other', 'publicSector', 'strategic', 'earlyVelocity', 'foundation'];
      case 'Practice':      return ['other', 'salesforce', 'cloud', 'aiml', 'apps', 'data'];
      default: return [];
    }
  };

  const barKeys = getBarKeys();
  const handleClick = d => { if (d?.activePayload?.[0]?.payload) onBarClick(d.activePayload[0].payload, groupBy); };

  return (
    <div style={{
      background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12,
      padding: '18px 20px', boxShadow: '0 1px 4px rgba(15,23,42,0.05)',
      marginBottom: 14,
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 3, height: 18, borderRadius: 2, background: 'linear-gradient(180deg,#4f46e5,#0ea5e9)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>Revenue</span>
            <span style={{ fontSize: 10, color: '#94a3b8', fontStyle: 'italic' }}>GL basis + fhr forecast — by {groupBy.toLowerCase()} — click a bar to drill down</span>
          </div>
        </div>
        <select value={groupBy} onChange={e => setGroupBy(e.target.value)} style={{
          padding: '5px 26px 5px 10px', background: '#f8fafc', border: '1px solid #e2e8f0',
          borderRadius: 7, fontSize: 11.5, color: '#0f172a', cursor: 'pointer', appearance: 'none', fontWeight: 600,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%2394a3b8'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center',
        }}>
          {DROPDOWN_OPTIONS.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      {/* SVG defs */}
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <defs>
          {barKeys.map(k => (
            <pattern key={k} id={`rp-${k}`} patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
              <rect width="8" height="8" fill={colors[k] || '#aaa'} opacity={0.45} />
              <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.55)" strokeWidth="4" />
            </pattern>
          ))}
        </defs>
      </svg>

      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={data} margin={{ top: 8, right: 10, left: 0, bottom: 0 }} onClick={handleClick} style={{ cursor: 'pointer' }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={yFmt} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={46} />
          <Tooltip content={<CustomTooltip groupBy={groupBy} />} cursor={{ fill: 'rgba(79,70,229,0.04)' }} />
          {barKeys.map((key, idx) => (
            <Bar key={key} dataKey={key} stackId="a" fill={colors[key]} maxBarSize={64}
              radius={idx === barKeys.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.isForecast ? `url(#rp-${key})` : (colors[key] || '#aaa')} />
              ))}
            </Bar>
          ))}
          <Line type="monotone" dataKey="target" stroke="#ef4444" strokeDasharray="6 3" strokeWidth={1.5} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingLeft: 46, marginTop: 4 }}>
        {barKeys.map(k => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: colors[k] }} />
            <span style={{ fontSize: 10.5, color: '#64748b' }}>{LABEL_MAP[k]}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <svg width={16} height={8}><line x1="0" y1="4" x2="16" y2="4" stroke="#ef4444" strokeDasharray="5 2" strokeWidth={1.5} /></svg>
          <span style={{ fontSize: 10.5, color: '#64748b' }}>Target</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 10, height: 10, borderRadius: 2, background: 'repeating-linear-gradient(45deg,#4f46e555 0,#4f46e555 2px,rgba(255,255,255,0.6) 2px,rgba(255,255,255,0.6) 4px)' }} />
          <span style={{ fontSize: 10.5, color: '#64748b' }}>Forecast (fhr)</span>
        </div>
      </div>
    </div>
  );
}
