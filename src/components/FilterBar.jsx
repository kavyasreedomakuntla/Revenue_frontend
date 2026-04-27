const QUARTERS = ['YTD', 'Q1', 'Q2', 'Q3', 'Q4'];
const VIEWS = ['Monthly', 'Quarterly'];
const TARGETS = ['Quota', 'Board', 'Forecast'];
const YEARS = ['2024', '2025', '2026'];

const ACCENT = { YTD: '#4f46e5', Q1: '#4f46e5', Q2: '#4f46e5', Q3: '#4f46e5', Q4: '#4f46e5', Monthly: '#0ea5e9', Quarterly: '#0ea5e9', Quota: '#4f46e5', Board: '#7c3aed', Forecast: '#f59e0b' };

const PillGroup = ({ options, value, onChange }) => (
  <div style={{ display: 'flex', gap: 3, background: '#f1f5f9', borderRadius: 8, padding: 3 }}>
    {options.map(opt => {
      const active = value === opt;
      const color = ACCENT[opt] || '#4f46e5';
      return (
        <button key={opt} onClick={() => onChange(opt)} style={{
          padding: '5px 13px', border: 'none', borderRadius: 6,
          background: active ? '#fff' : 'transparent',
          color: active ? color : '#64748b',
          fontSize: 11.5, fontWeight: active ? 700 : 400,
          cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap',
          boxShadow: active ? '0 1px 4px rgba(15,23,42,0.1)' : 'none',
        }}>
          {opt}
        </button>
      );
    })}
  </div>
);

const Divider = () => <div style={{ width: 1, height: 24, background: '#e2e8f0' }} />;
const Label = ({ c }) => <span style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.7 }}>{c}</span>;

export default function FilterBar({ year, setYear, quarter, setQuarter, view, setView, target, setTarget }) {
  return (
    <div style={{
      background: '#fff', borderBottom: '1px solid #e2e8f0',
      padding: '8px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Label c="Year" />
        <select value={year} onChange={e => setYear(e.target.value)} style={{
          padding: '5px 24px 5px 10px', background: '#f1f5f9',
          border: '1px solid #e2e8f0', borderRadius: 7, color: '#0f172a',
          fontSize: 12, cursor: 'pointer', fontWeight: 600, appearance: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%2394a3b8'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat', backgroundPosition: 'right 7px center',
        }}>
          {YEARS.map(y => <option key={y}>{y}</option>)}
        </select>
      </div>

      <Divider />

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Label c="Quarter" />
        <PillGroup options={QUARTERS} value={quarter} onChange={setQuarter} />
      </div>

      {quarter === 'YTD' && (
        <>
          <Divider />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Label c="View" />
            <PillGroup options={VIEWS} value={view} onChange={setView} />
          </div>
        </>
      )}

      <Divider />

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Label c="Target" />
        <PillGroup options={TARGETS} value={target} onChange={setTarget} />
      </div>
    </div>
  );
}
