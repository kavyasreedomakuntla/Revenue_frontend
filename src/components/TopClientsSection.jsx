import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { TOP_10_REVENUE_CLIENTS, TOP_10_BACKLOG_CLIENTS } from '../data/mockData';

const SortTh = ({ label, sortKey, sort, onSort, right }) => {
  const active = sort.key === sortKey;
  return (
    <th onClick={() => onSort(sortKey)} style={{
      padding: '8px 12px', fontSize: 10, fontWeight: 700, color: active ? '#4f46e5' : '#94a3b8',
      textTransform: 'uppercase', letterSpacing: 0.5, cursor: 'pointer', textAlign: right ? 'right' : 'left',
      borderBottom: '2px solid #f1f5f9', userSelect: 'none', whiteSpace: 'nowrap',
    }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
        {label}
        {active ? (sort.dir === 'desc' ? <ChevronDown size={9} /> : <ChevronUp size={9} />) : <ChevronDown size={9} style={{ opacity: 0.2 }} />}
      </span>
    </th>
  );
};

const MiniBar = ({ pct, color }) => (
  <div style={{ marginTop: 3, height: 3, background: '#f1f5f9', borderRadius: 2 }}>
    <div style={{ height: '100%', width: `${Math.min(pct, 100)}%`, background: color, borderRadius: 2 }} />
  </div>
);

export function RevenueTable() {
  const [sort, setSort] = useState({ key: 'revenue', dir: 'desc' });
  const onSort = k => setSort(s => ({ key: k, dir: s.key === k && s.dir === 'desc' ? 'asc' : 'desc' }));
  const rows = [...TOP_10_REVENUE_CLIENTS].sort((a, b) => {
    const v = a[sort.key] < b[sort.key] ? -1 : 1;
    return sort.dir === 'asc' ? v : -v;
  });
  const maxRev = Math.max(...TOP_10_REVENUE_CLIENTS.map(r => r.revenue));

  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 4px rgba(15,23,42,0.05)' }}>
      <div style={{ padding: '13px 16px 10px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>Top 10 Clients by Revenue</div>
          <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 1 }}>YTD 2026 · GL basis</div>
        </div>
        <span style={{ fontSize: 12, fontWeight: 800, color: '#4f46e5', background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 6, padding: '3px 10px' }}>
          {formatCurrency(TOP_10_REVENUE_CLIENTS.reduce((s, r) => s + r.revenue, 0))}
        </span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <SortTh label="Account" sortKey="account" sort={sort} onSort={onSort} />
              <SortTh label="Revenue" sortKey="revenue" sort={sort} onSort={onSort} right />
              <SortTh label="Proj" sortKey="projects" sort={sort} onSort={onSort} right />
              <SortTh label="Avg Rev" sortKey="avgRevenue" sort={sort} onSort={onSort} right />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #f8fafc', transition: 'background 0.12s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#f8faff'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '7px 12px', fontSize: 11.5 }}>
                  <div style={{ color: '#4f46e5', fontWeight: 500, cursor: 'pointer' }}>{row.account}</div>
                  <MiniBar pct={(row.revenue / maxRev) * 100} color="#c7d2fe" />
                </td>
                <td style={{ padding: '7px 12px', fontSize: 11.5, fontWeight: 700, color: '#0f172a', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {formatCurrency(row.revenue)}
                </td>
                <td style={{ padding: '7px 12px', fontSize: 11.5, color: '#64748b', textAlign: 'right' }}>{row.projects}</td>
                <td style={{ padding: '7px 12px', fontSize: 11.5, color: '#64748b', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {formatCurrency(row.avgRevenue)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function BacklogTable() {
  const [sort, setSort] = useState({ key: 'backlog', dir: 'desc' });
  const onSort = k => setSort(s => ({ key: k, dir: s.key === k && s.dir === 'desc' ? 'asc' : 'desc' }));
  const rows = [...TOP_10_BACKLOG_CLIENTS].sort((a, b) => {
    const v = a[sort.key] < b[sort.key] ? -1 : 1;
    return sort.dir === 'asc' ? v : -v;
  });
  const maxBl = Math.max(...TOP_10_BACKLOG_CLIENTS.map(r => r.backlog));

  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 4px rgba(15,23,42,0.05)' }}>
      <div style={{ padding: '13px 16px 10px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>Top 10 by Remaining Backlog</div>
          <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 1 }}>as of Mar 2026 month-end</div>
        </div>
        <span style={{ fontSize: 12, fontWeight: 800, color: '#7c3aed', background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: 6, padding: '3px 10px' }}>
          {formatCurrency(TOP_10_BACKLOG_CLIENTS.reduce((s, r) => s + r.backlog, 0))}
        </span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <SortTh label="Account" sortKey="account" sort={sort} onSort={onSort} />
              <SortTh label="Backlog" sortKey="backlog" sort={sort} onSort={onSort} right />
              <SortTh label="Proj" sortKey="projects" sort={sort} onSort={onSort} right />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #f8fafc', transition: 'background 0.12s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#faf8ff'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '7px 12px', fontSize: 11.5 }}>
                  <div style={{ color: '#7c3aed', fontWeight: 500, cursor: 'pointer' }}>{row.account}</div>
                  <MiniBar pct={(row.backlog / maxBl) * 100} color="#ddd6fe" />
                </td>
                <td style={{ padding: '7px 12px', fontSize: 11.5, fontWeight: 700, color: '#0f172a', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {formatCurrency(row.backlog)}
                </td>
                <td style={{ padding: '7px 12px', fontSize: 11.5, color: '#64748b', textAlign: 'right' }}>{row.projects}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function TopClientsSection() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      <RevenueTable />
      <BacklogTable />
    </div>
  );
}
