export const TOP_10_REVENUE_CLIENTS = [
  { account: 'Tempus AI, Inc.', revenue: 4900000, projects: 14, avgRevenue: 347000, isPublicSector: false },
  { account: 'Ahold USA Services, LLC', revenue: 3700000, projects: 6, avgRevenue: 625000, isPublicSector: false },
  { account: 'HCA - Information Technology & Services, Inc.', revenue: 3100000, projects: 13, avgRevenue: 237000, isPublicSector: false },
  { account: 'Alight Solutions, LLC.', revenue: 1400000, projects: 3, avgRevenue: 478000, isPublicSector: false },
  { account: 'Humana Inc.', revenue: 1100000, projects: 2, avgRevenue: 548000, isPublicSector: false },
  { account: 'State of New York', revenue: 1100000, projects: 8, avgRevenue: 134000, isPublicSector: true },
  { account: 'Aven Hospitality', revenue: 948000, projects: 2, avgRevenue: 474000, isPublicSector: false },
  { account: 'State of Colorado', revenue: 895000, projects: 3, avgRevenue: 232000, isPublicSector: true },
  { account: 'Providence Health & Services', revenue: 720000, projects: 4, avgRevenue: 180000, isPublicSector: false },
  { account: 'Boise Cascade', revenue: 610000, projects: 2, avgRevenue: 305000, isPublicSector: false },
];

export const TOP_10_BACKLOG_CLIENTS = [
  { account: 'Ahold USA Services, LLC', backlog: 10500000, projects: 3 },
  { account: 'Tempus AI, Inc.', backlog: 7000000, projects: 11 },
  { account: 'Alight Solutions, LLC.', backlog: 3900000, projects: 3 },
  { account: 'HCA - Information Technology & Services, Inc.', backlog: 2200000, projects: 7 },
  { account: 'Cardinal Health, Inc.', backlog: 2100000, projects: 1 },
  { account: 'Google, LLC', backlog: 1500000, projects: 1 },
  { account: 'State of Colorado', backlog: 979000, projects: 4 },
  { account: 'Prospect Rail Services Corporation', backlog: 831000, projects: 2 },
  { account: 'Humana Inc.', backlog: 760000, projects: 2 },
  { account: 'State of New York', backlog: 650000, projects: 5 },
];

// Revenue by Business Unit - quarterly
export const REVENUE_BU_QUARTERLY = [
  { period: '2026-Q1', label: 'Q1', publicSector: 3100000, commercial: 21000000, target: 25000000, isForecast: false },
  { period: '2026-Q2', label: 'Q2', publicSector: 800000, commercial: 7200000, target: 25500000, isForecast: true },
  { period: '2026-Q3', label: 'Q3', publicSector: 600000, commercial: 6700000, target: 26000000, isForecast: true },
  { period: '2026-Q4', label: 'Q4', publicSector: 700000, commercial: 7100000, target: 26500000, isForecast: true },
];

// Revenue by Business Unit - monthly
export const REVENUE_BU_MONTHLY = {
  YTD: [
    { period: 'Jan', publicSector: 500000, commercial: 3300000, target: 2083333, isForecast: false },
    { period: 'Feb', publicSector: 1000000, commercial: 7000000, target: 2083333, isForecast: false },
    { period: 'Mar', publicSector: 1600000, commercial: 10700000, target: 2083333, isForecast: false },
    { period: 'Apr', publicSector: 200000, commercial: 2100000, target: 2125000, isForecast: true },
    { period: 'May', publicSector: 300000, commercial: 2500000, target: 2125000, isForecast: true },
    { period: 'Jun', publicSector: 300000, commercial: 2600000, target: 2125000, isForecast: true },
    { period: 'Jul', publicSector: 200000, commercial: 2200000, target: 2166667, isForecast: true },
    { period: 'Aug', publicSector: 200000, commercial: 2100000, target: 2166667, isForecast: true },
    { period: 'Sep', publicSector: 200000, commercial: 2400000, target: 2166667, isForecast: true },
    { period: 'Oct', publicSector: 200000, commercial: 2300000, target: 2208333, isForecast: true },
    { period: 'Nov', publicSector: 200000, commercial: 2400000, target: 2208333, isForecast: true },
    { period: 'Dec', publicSector: 300000, commercial: 2400000, target: 2208333, isForecast: true },
  ],
  Q1: [
    { period: 'Jan', publicSector: 500000, commercial: 3300000, target: 8333333, isForecast: false },
    { period: 'Feb', publicSector: 1000000, commercial: 7000000, target: 8333333, isForecast: false },
    { period: 'Mar', publicSector: 1600000, commercial: 10700000, target: 8333333, isForecast: false },
  ],
  Q2: [
    { period: 'Apr', publicSector: 200000, commercial: 2100000, target: 8500000, isForecast: true },
    { period: 'May', publicSector: 300000, commercial: 2500000, target: 8500000, isForecast: true },
    { period: 'Jun', publicSector: 300000, commercial: 2600000, target: 8500000, isForecast: true },
  ],
  Q3: [
    { period: 'Jul', publicSector: 200000, commercial: 2200000, target: 8666667, isForecast: true },
    { period: 'Aug', publicSector: 200000, commercial: 2100000, target: 8666667, isForecast: true },
    { period: 'Sep', publicSector: 200000, commercial: 2400000, target: 8666667, isForecast: true },
  ],
  Q4: [
    { period: 'Oct', publicSector: 200000, commercial: 2300000, target: 8833333, isForecast: true },
    { period: 'Nov', publicSector: 200000, commercial: 2400000, target: 8833333, isForecast: true },
    { period: 'Dec', publicSector: 300000, commercial: 2400000, target: 8833333, isForecast: true },
  ],
};

// Revenue by Company - quarterly
export const REVENUE_COMPANY_QUARTERLY = [
  { period: '2026-Q1', label: 'Q1', company: 24100000, target: 23700000, isForecast: false },
  { period: '2026-Q2', label: 'Q2', company: 17200000, target: 24000000, isForecast: true },
  { period: '2026-Q3', label: 'Q3', company: 15900000, target: 24500000, isForecast: true },
  { period: '2026-Q4', label: 'Q4', company: 16500000, target: 25000000, isForecast: true },
];

// Revenue by Segment - quarterly
export const REVENUE_SEGMENT_QUARTERLY = [
  { period: '2026-Q1', label: 'Q1', foundation: 11100000, earlyVelocity: 1700000, strategic: 7700000, publicSector: 3100000, other: 526000, target: 23700000, isForecast: false },
  { period: '2026-Q2', label: 'Q2', foundation: 5200000, earlyVelocity: 800000, strategic: 3500000, publicSector: 900000, other: 200000, target: 24000000, isForecast: true },
  { period: '2026-Q3', label: 'Q3', foundation: 4800000, earlyVelocity: 700000, strategic: 3100000, publicSector: 800000, other: 200000, target: 24500000, isForecast: true },
  { period: '2026-Q4', label: 'Q4', foundation: 5000000, earlyVelocity: 750000, strategic: 3300000, publicSector: 850000, other: 200000, target: 25000000, isForecast: true },
];

// Revenue by Practice - quarterly
export const REVENUE_PRACTICE_QUARTERLY = [
  { period: '2026-Q1', label: 'Q1', data: 8600000, apps: 5800000, aiml: 1500000, cloud: 150000, salesforce: 505000, other: 600000, target: 23700000, forecast: 17200000, isForecast: false },
  { period: '2026-Q2', label: 'Q2', data: 4100000, apps: 2800000, aiml: 700000, cloud: 80000, salesforce: 250000, other: 290000, target: 24000000, forecast: 8220000, isForecast: true },
  { period: '2026-Q3', label: 'Q3', data: 3800000, apps: 2500000, aiml: 600000, cloud: 70000, salesforce: 230000, other: 250000, target: 24500000, forecast: 7450000, isForecast: true },
  { period: '2026-Q4', label: 'Q4', data: 4000000, apps: 2700000, aiml: 650000, cloud: 75000, salesforce: 240000, other: 260000, target: 25000000, forecast: 7925000, isForecast: true },
];

// Backlog by Business Unit - monthly
export const BACKLOG_BU_MONTHLY = {
  YTD: [
    { period: 'Jan', publicSector: 1500000, commercial: 5200000, target: 6667000 },
    { period: 'Feb', publicSector: 1500000, commercial: 4900000, target: 6667000 },
    { period: 'Mar', publicSector: 1500000, commercial: 4300000, target: 6667000 },
    { period: 'Apr', publicSector: 1400000, commercial: 4700000, target: 6333000 },
    { period: 'May', publicSector: 1400000, commercial: 4400000, target: 6333000 },
    { period: 'Jun', publicSector: 1400000, commercial: 4100000, target: 6333000 },
    { period: 'Jul', publicSector: 950000, commercial: 1850000, target: 6000000 },
    { period: 'Aug', publicSector: 900000, commercial: 1700000, target: 6000000 },
    { period: 'Sep', publicSector: 900000, commercial: 1550000, target: 6000000 },
    { period: 'Oct', publicSector: 850000, commercial: 2000000, target: 5833000 },
    { period: 'Nov', publicSector: 850000, commercial: 1900000, target: 5833000 },
    { period: 'Dec', publicSector: 800000, commercial: 1800000, target: 5833000 },
  ],
  Q1: [
    { period: 'Jan', publicSector: 1500000, commercial: 5200000, target: 6667000 },
    { period: 'Feb', publicSector: 1500000, commercial: 4900000, target: 6667000 },
    { period: 'Mar', publicSector: 1500000, commercial: 4300000, target: 6667000 },
  ],
  Q2: [
    { period: 'Apr', publicSector: 1400000, commercial: 4700000, target: 6333000 },
    { period: 'May', publicSector: 1400000, commercial: 4400000, target: 6333000 },
    { period: 'Jun', publicSector: 1400000, commercial: 4100000, target: 6333000 },
  ],
  Q3: [
    { period: 'Jul', publicSector: 950000, commercial: 1850000, target: 6000000 },
    { period: 'Aug', publicSector: 900000, commercial: 1700000, target: 6000000 },
    { period: 'Sep', publicSector: 900000, commercial: 1550000, target: 6000000 },
  ],
  Q4: [
    { period: 'Oct', publicSector: 850000, commercial: 2000000, target: 5833000 },
    { period: 'Nov', publicSector: 850000, commercial: 1900000, target: 5833000 },
    { period: 'Dec', publicSector: 800000, commercial: 1800000, target: 5833000 },
  ],
};

// Backlog by Business Unit - quarterly
export const BACKLOG_BU_QUARTERLY = [
  { period: '2026-Q1', label: 'Q1', publicSector: 4500000, commercial: 14500000, target: 20000000 },
  { period: '2026-Q2', label: 'Q2', publicSector: 4200000, commercial: 12800000, target: 19000000 },
  { period: '2026-Q3', label: 'Q3', publicSector: 2800000, commercial: 5000000, target: 18000000 },
  { period: '2026-Q4', label: 'Q4', publicSector: 2500000, commercial: 5500000, target: 17500000 },
];

// Drill-down data for bar click
export const DRILLDOWN_DATA = {
  'Jan': [
    { account: 'Tempus AI, Inc.', revenue: 1300000, projects: 9, avgRevenue: 144000 },
    { account: 'HCA - Information Technology & Services, Inc.', revenue: 1000000, projects: 10, avgRevenue: 100000 },
    { account: 'Alight Solutions, LLC.', revenue: 481000, projects: 3, avgRevenue: 160000 },
    { account: 'State of Massachusetts', revenue: 219000, projects: 1, avgRevenue: 219000 },
    { account: 'ProviderTrust, Inc.', revenue: 155000, projects: 1, avgRevenue: 155000 },
    { account: 'Genentech, Inc.', revenue: 130000, projects: 2, avgRevenue: 65000 },
    { account: 'PT Holdings, LLC d/b/a Parts Town', revenue: 115000, projects: 1, avgRevenue: 115000 },
    { account: 'InterContinental Hotels Group PLC', revenue: 111000, projects: 1, avgRevenue: 111000 },
    { account: 'United States Postal Service', revenue: 101000, projects: 1, avgRevenue: 101000 },
    { account: 'ACD Operations, LLC', revenue: 94000, projects: 1, avgRevenue: 94000 },
    { account: 'Shriners Hospitals for Children', revenue: 49000, projects: 1, avgRevenue: 49000 },
    { account: 'North Texas Tollway Authority', revenue: 32000, projects: 1, avgRevenue: 32000 },
    { account: 'Wand Newco 3, Inc.', revenue: 13000, projects: 1, avgRevenue: 13000 },
    { account: 'SailPoint Technologies, Inc.', revenue: 9000, projects: 1, avgRevenue: 9000 },
    { account: 'State of New York', revenue: 5000, projects: 1, avgRevenue: 5000 },
    { account: 'Other (GL adjustments)', revenue: 4000, projects: null, avgRevenue: null },
  ],
  'Feb': [
    { account: 'Tempus AI, Inc.', revenue: 1600000, projects: 11, avgRevenue: 145000 },
    { account: 'Ahold USA Services, LLC', revenue: 1200000, projects: 5, avgRevenue: 240000 },
    { account: 'HCA - Information Technology & Services, Inc.', revenue: 900000, projects: 10, avgRevenue: 90000 },
    { account: 'Humana Inc.', revenue: 550000, projects: 2, avgRevenue: 275000 },
    { account: 'Alight Solutions, LLC.', revenue: 430000, projects: 3, avgRevenue: 143000 },
    { account: 'State of New York', revenue: 380000, projects: 7, avgRevenue: 54000 },
  ],
  'Mar': [
    { account: 'Ahold USA Services, LLC', revenue: 2500000, projects: 6, avgRevenue: 417000 },
    { account: 'Tempus AI, Inc.', revenue: 2000000, projects: 14, avgRevenue: 143000 },
    { account: 'HCA - Information Technology & Services, Inc.', revenue: 1200000, projects: 12, avgRevenue: 100000 },
    { account: 'Alight Solutions, LLC.', revenue: 500000, projects: 3, avgRevenue: 167000 },
    { account: 'Humana Inc.', revenue: 550000, projects: 2, avgRevenue: 275000 },
    { account: 'State of New York', revenue: 720000, projects: 8, avgRevenue: 90000 },
  ],
  '2026-Q1': [
    { account: 'Tempus AI, Inc.', revenue: 4900000, projects: 14, avgRevenue: 350000 },
    { account: 'Ahold USA Services, LLC', revenue: 3700000, projects: 6, avgRevenue: 617000 },
    { account: 'HCA - Information Technology & Services, Inc.', revenue: 3100000, projects: 13, avgRevenue: 238000 },
    { account: 'Alight Solutions, LLC.', revenue: 1400000, projects: 3, avgRevenue: 467000 },
    { account: 'Humana Inc.', revenue: 1100000, projects: 2, avgRevenue: 550000 },
    { account: 'State of New York', revenue: 1100000, projects: 8, avgRevenue: 138000 },
    { account: 'Aven Hospitality', revenue: 948000, projects: 2, avgRevenue: 474000 },
    { account: 'State of Colorado', revenue: 895000, projects: 3, avgRevenue: 298000 },
  ],
  '2026-Q2': [
    { account: 'Tempus AI, Inc.', revenue: 2100000, projects: 9, avgRevenue: 233000 },
    { account: 'Ahold USA Services, LLC', revenue: 1800000, projects: 4, avgRevenue: 450000 },
    { account: 'HCA - Information Technology & Services, Inc.', revenue: 1500000, projects: 8, avgRevenue: 188000 },
  ],
};
