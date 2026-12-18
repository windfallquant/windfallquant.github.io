export const profile = {
  name: 'Zachary Jones',
  email: 'mzacharyjones@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zachary-jones-ab920b1b7/',
  resume: '/zachary_jones_resume.pdf',
  location: 'New Jersey · NYC area',
  roles: ['pricing models', 'data pipelines', 'analytics products', 'forecasting studies', 'software with AI agents'],
};

export const heroStats = [
  { to: 5, suffix: '', label: 'products built in 2026', sub: 'one of them live with paying plans' },
  { to: 5600, suffix: '+', label: 'automated tests', sub: 'across the five codebases' },
  { to: 3.93, suffix: 'M', decimals: 2, label: 'prices analysed', sub: 'in one published study' },
  { to: 11, suffix: '', label: 'live data sources', sub: 'normalised to one schema' },
];

export const skills: { title: string; color: string; items: string[]; proof: string }[] = [
  {
    title: 'Analytics & statistics',
    color: '#4cc2ff',
    items: [
      'Hypothesis testing', 'Confidence intervals', 'Clustered standard errors', 'Multiple-testing correction',
      'Regression', 'Shrinkage estimators', 'Monte Carlo simulation', 'Bootstrap', 'Calibration', 'A/B-style holdouts',
    ],
    proof: 'OddScouter research · NodeLeak',
  },
  {
    title: 'Forecasting & modelling',
    color: '#ff7a6b',
    items: [
      'Time-series analysis', 'Walk-forward validation', 'Backtesting with costs', 'Gradient boosting (LightGBM)',
      'Random forest', 'Ridge / lasso', 'Logistic regression', 'Feature engineering', 'Leakage control', 'PCA',
    ],
    proof: 'Bitcoin Cycle Model · OddScouter',
  },
  {
    title: 'Finance & pricing',
    color: '#3ecf8e',
    items: [
      'Fair-value pricing', 'Expected value', 'Kelly sizing', 'Arbitrage detection', 'Market microstructure',
      'Risk of ruin', 'Factor models', 'Dividend discount models', 'Comparable multiples', 'Cloud cost analysis (FinOps)',
    ],
    proof: 'OddScouter · UPS · Stevens',
  },
  {
    title: 'Data engineering',
    color: '#f5b544',
    items: [
      'SQL', 'PostgreSQL', 'SQLite', 'ETL pipelines', 'Schema design', 'Data normalisation', 'Web data collection',
      'WebSocket feeds', 'Redis', 'Query tuning', 'Data quality checks',
    ],
    proof: 'OddScouter · NodeLeak · TableSync',
  },
  {
    title: 'Languages',
    color: '#a78bfa',
    items: ['Python', 'SQL', 'Rust', 'C#', 'TypeScript', 'JavaScript', 'R', 'VBA'],
    proof: 'All five projects',
  },
  {
    title: 'Python & data stack',
    color: '#4cc2ff',
    items: ['pandas', 'NumPy', 'scikit-learn', 'statsmodels', 'SciPy', 'LightGBM', 'Matplotlib', 'Plotly', 'Streamlit', 'pytest'],
    proof: 'Bitcoin Cycle Model · NodeLeak',
  },
  {
    title: 'Reporting & BI',
    color: '#ff7a6b',
    items: [
      'Dashboards', 'Excel (PivotTables, Solver)', 'Tableau', 'Cloudability', 'Azure cost reporting',
      'Automated PDF reports', 'Data visualisation', 'Presenting to leadership', 'Bloomberg Terminal',
    ],
    proof: 'UPS · Hair Luxe · Bitcoin brief',
  },
  {
    title: 'Software & delivery',
    color: '#3ecf8e',
    items: [
      'FastAPI', 'Flask', 'React', '.NET / WPF', 'REST APIs', 'Stripe billing', 'Docker', 'GitHub Actions CI',
      'Git', 'Playwright', 'Windows installers',
    ],
    proof: 'OddScouter · TopDeckSolver · TableSync',
  },
];

export const aiWork = [
  {
    title: 'Agent teams, not autocomplete',
    stat: '12',
    statLabel: 'specialist agent roles',
    body: 'On OddScouter I defined a team of Claude Code agents with separate jobs: data engineer, backend, frontend, QA, code reviewer and more. I set the direction and the standards, and I review what comes back.',
  },
  {
    title: 'Tests are the guardrail',
    stat: '5,600+',
    statLabel: 'automated tests',
    body: 'Fast output is only useful if it is correct. Every project carries its own test suite, and CI runs it on every push, so speed never comes at the cost of knowing whether the numbers are right.',
  },
  {
    title: 'Local AI pipelines',
    stat: '586',
    statLabel: 'videos rendered',
    body: 'I built a content studio that runs on my own machine: text-to-speech for narration, Whisper to check each read word by word, generated music and FFmpeg rendering. Every number on screen is computed, never invented.',
  },
];

export const experience = [
  {
    company: 'United Parcel Service',
    place: 'Parsippany, NJ',
    title: 'Technician II, Cloud Analytics & Reporting',
    dates: 'May 2025 – Present',
    bullets: [
      'Build and maintain Cloudability dashboards that track Azure spend by cost category, service and organisation.',
      'Automated cost anomaly reporting that flags overspending and unusual usage for stakeholders.',
      'Wrote a Python tool that audits 150+ machines and produces Excel pivot summaries, cutting a 2-hour audit to 3 minutes.',
      'Present recurring cost findings to leadership.',
    ],
  },
  {
    company: 'Hair Luxe',
    place: 'Cresskill, NJ',
    title: 'Financial Operations Analyst',
    dates: 'Apr 2020 – May 2025',
    bullets: [
      'Ran monthly budget tracking and variance review; cut expenses 15% through cost analysis.',
      'Built Excel and VBA models for forecasting, scenario analysis and capital planning.',
      'Automated recurring financial reports, saving 10+ hours a month.',
      'Assessed return on investment for technology upgrades and vendor services.',
    ],
  },
];

export const education = {
  school: 'Stevens Institute of Technology',
  degree: 'B.S. Quantitative Finance',
  detail: 'Concentration in Finance and Economics · Dean\'s List 2020–2024 · Class of 2024',
  courses: ['Time Series Analysis', 'Financial Engineering', 'Market Microstructure & Trading', 'Corporate Finance'],
  cert: 'Bloomberg Market Concepts',
};

export const research = [
  { title: 'Extending the Fama-French factor model', meta: 'R · OLS · GRS tests · PCA · 101 portfolios', file: '/research/factorforecast.pdf' },
  { title: 'Market crash classifier', meta: 'R · Naive Bayes · macro indicators 1985–2023', file: '/research/crashpredict.pdf' },
  { title: 'Consumer ETF volatility forecasting', meta: 'Python · regression vs random forest', file: '/research/sectorvol.pdf' },
  { title: 'Bank of America valuation', meta: 'Two-stage dividend discount model · peer multiples', file: '/research/bac.pdf' },
];

export const marquee = [
  'Python', 'SQL', 'Rust', 'C#', 'TypeScript', 'PostgreSQL', 'pandas', 'scikit-learn', 'LightGBM', 'FastAPI', 'React',
  'Streamlit', 'Docker', 'Stripe', 'Monte Carlo', 'Walk-forward validation', 'Hypothesis testing', 'Kelly sizing', 'Claude Code',
];
