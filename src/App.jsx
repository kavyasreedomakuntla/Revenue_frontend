import { useState } from 'react';
import Header from './components/Header';
import TabBar from './components/TabBar';
import FilterBar from './components/FilterBar';
import KPICards from './components/KPICards';
import RevenueChart from './components/RevenueChart';
import BacklogChart from './components/BacklogChart';
import TopClientsSection from './components/TopClientsSection';
import DrillDownModal from './components/DrillDownModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('Revenue');
  const [year, setYear] = useState('2026');
  const [quarter, setQuarter] = useState('YTD');
  const [view, setView] = useState('Quarterly');
  const [target, setTarget] = useState('Quota');
  const [drillDown, setDrillDown] = useState(null);
  const [drillGroupBy, setDrillGroupBy] = useState('Business Unit');

  const handleBarClick = (dataPoint, groupBy) => {
    setDrillDown(dataPoint);
    setDrillGroupBy(groupBy);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Header onRefresh={() => {}} />
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'Revenue' ? (
        <>
          <FilterBar
            year={year} setYear={setYear}
            quarter={quarter} setQuarter={setQuarter}
            view={view} setView={setView}
            target={target} setTarget={setTarget}
          />

          <div style={{ padding: '16px 24px 28px' }}>
            {/* KPI Cards — 4 across */}
            <KPICards />

            {/* Revenue and Backlog charts — side by side */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <RevenueChart quarter={quarter} view={view} onBarClick={handleBarClick} />
              <BacklogChart quarter={quarter} view={view} />
            </div>

            {/* Bottom row: two client tables side by side */}
            <TopClientsSection />
          </div>
        </>
      ) : (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: 'calc(100vh - 110px)', color: '#94a3b8', fontSize: 14,
        }}>
          {activeTab} tab — coming soon
        </div>
      )}

      {drillDown && (
        <DrillDownModal
          dataPoint={drillDown}
          groupBy={drillGroupBy}
          onClose={() => setDrillDown(null)}
        />
      )}
    </div>
  );
}
