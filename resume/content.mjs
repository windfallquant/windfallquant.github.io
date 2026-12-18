// Résumé content. One shared set of facts, four role-targeted versions.
// Edit text here, then run:  node resume/build.mjs

const contact = [
  'New Milford, NJ',
  '(201) 956-0350',
  '<a href="mailto:mzacharyjones@gmail.com">mzacharyjones@gmail.com</a>',
  '<a href="https://www.linkedin.com/in/zachary-jones-ab920b1b7/">linkedin.com/in/zachary-jones-ab920b1b7</a>',
  '<a href="https://www.zacharyjones.me">zacharyjones.me</a>',
];

// ---------- building blocks ----------
const entry = (org, right, role, dates, bullets) => ({ org, right, role, dates, bullets });
const project = (name, desc, tech, dates, bullets) => ({ name, desc, tech, dates, bullets });

const ups = (bullets) =>
  entry('United Parcel Service (UPS)', 'Parsippany, NJ', 'Technician II, Cloud Analytics and Reporting', 'May 2025 - Present', bullets);
const hairLuxe = (bullets) =>
  entry('Hair Luxe', 'Cresskill, NJ', 'Financial Operations Analyst', 'Apr 2020 - May 2025', bullets);

const upsB = {
  dashboards:
    'Built and maintain Cloudability dashboards that track Azure cloud spend by cost category, service type and organizational ID, giving each department its own cost reporting',
  anomaly:
    'Automated cost anomaly reporting that flags overspending and unusual usage patterns for stakeholders',
  audit:
    'Developed a Python script that audits 150+ machines and generates Excel PivotTable summaries, cutting audit time from 2 hours to 3 minutes',
  present:
    'Deliver recurring cost reports and present findings to leadership to support decisions on cloud resource usage',
};
const hlB = {
  budget:
    'Tracked the monthly budget and reviewed variances, reducing expenses 15% through data-driven cost optimization',
  models: 'Designed Excel/VBA models for forecasting, scenario analysis and capital planning decisions',
  reporting: 'Automated recurring financial reporting, saving 10+ hours per month and reducing reporting errors',
};

const education = {
  org: 'Stevens Institute of Technology',
  right: 'Hoboken, NJ',
  degree: 'Bachelor of Science in Quantitative Finance, Concentration in Finance and Economics',
  dates: 'May 2024',
};
const eduLine = {
  general:
    "Dean's List (2020-2024) | Coursework: Time Series Analysis, Financial Engineering, Market Microstructure and Trading, Corporate Finance | Certification: Bloomberg Market Concepts",
  dev: "Dean's List (2020-2024) | Coursework: Time Series Analysis and Machine Learning, Financial Engineering, Market Microstructure and Trading",
};

// ---------- versions ----------
export const versions = [
  {
    id: 'Data_Analyst',
    label: 'Data analyst, business analyst, BI and reporting roles',
    summary:
      'Data analyst with a B.S. in Quantitative Finance and cloud cost reporting experience at UPS. Uses SQL, Python, Excel and Tableau to build dashboards, automate recurring reports and test forecasts with sound statistics. Designed and launched a live pricing analytics product.',
    order: ['experience', 'projects', 'skills', 'education'],
    experience: [
      ups([upsB.dashboards, upsB.anomaly, upsB.audit, upsB.present]),
      hairLuxe([hlB.budget, hlB.reporting, hlB.models]),
    ],
    projects: [
      project('OddScouter', 'Real-Time Pricing Analytics Platform', 'Python, SQL, PostgreSQL, React', 'Oct 2026 - Present', [
        'Designed and launched a subscription web app (oddscouter.com) that consolidates live sports-market prices from 11 sources into one schema and flags mispriced lines using fair-value and expected-value models',
        'Validated the model in a written study of 3.93M recorded prices from 1,695 games: flagged prices beat the closing market price 52% to 65% of the time, rising with the estimated edge',
        'Built the pipeline that refreshes about 24,000 prices in 3.6 seconds and cut daily database writes from about 19M rows to 100K, backed by 5,300+ automated tests',
      ]),
      project('Bitcoin Cycle Model', 'Forecasting Study and Dashboard', 'Python, scikit-learn, LightGBM, Streamlit', 'Dec 2026', [
        'Compared 21 forecasting models with walk-forward validation; a one-parameter model cut 24-month forecast error 47% versus a no-change baseline, while machine-learning models overfit',
        'Tested 32 candidate drivers out of sample (28 made forecasts worse) and reported the findings in a 7-tab interactive dashboard and an 8-page written brief',
      ]),
      project('NodeLeak', 'Decision Analytics Desktop App', 'Python, Flask, SQLite', 'Jun 2026 - Present', [
        'Built an app that scores decisions against an optimal baseline and ranks weaknesses with significance tests, drawing on 18.2M records in a 56 GB database',
      ]),
    ],
    skills: [
      ['Analysis', 'SQL, Python (pandas, NumPy, scikit-learn, statsmodels), R, hypothesis testing, regression, time-series forecasting, anomaly detection'],
      ['Reporting and BI', 'Excel (PivotTables, VBA, Solver), Tableau, Streamlit, Plotly, Cloudability, Azure cost reporting, Bloomberg Terminal'],
      ['Data', 'PostgreSQL, SQLite, ETL pipelines, data cleaning and normalization, Git, AI coding agents (Claude Code)'],
    ],
    edu: eduLine.general,
  },

  {
    id: 'Financial_Analyst',
    label: 'Financial analyst, FP&A, FinOps and cloud cost analyst roles',
    summary:
      'Financial analyst with a B.S. in Quantitative Finance and experience in cloud cost reporting at UPS and in budgeting, variance analysis and forecasting for a small business. Builds Excel/VBA and Python models, automates recurring reporting and presents findings to leadership.',
    order: ['experience', 'projects', 'skills', 'education'],
    experience: [
      ups([upsB.dashboards, upsB.present, upsB.anomaly, upsB.audit]),
      hairLuxe([hlB.budget, hlB.models, hlB.reporting]),
    ],
    projects: [
      project('Bitcoin Cycle Model', 'Forecasting Study and Dashboard', 'Python, scikit-learn, LightGBM, Streamlit', 'Dec 2026', [
        'Compared 21 forecasting models with walk-forward validation on point-in-time data; a one-parameter mean-reversion model cut 24-month forecast error 47% versus a no-change baseline',
        'Backtested trading rules with transaction costs, tested 32 macro and on-chain drivers out of sample (28 made forecasts worse) and reported the findings in an 8-page brief and a 7-tab dashboard',
      ]),
      project('OddScouter', 'Real-Time Pricing Analytics Platform', 'Python, SQL, PostgreSQL, React', 'Oct 2026 - Present', [
        'Designed and launched a subscription web app (oddscouter.com) that prices sports markets from 11 sources, computing fair value, expected value and Kelly position sizes against a reference line',
        'Authored a research study of 3.93M recorded prices from 1,695 games showing that flagged prices beat the closing market price 52% to 65% of the time, rising with the estimated edge',
      ]),
      project('Senior Design Capstone', 'Factor Model Forecasting Research (team of 5)', 'R', '2022 - 2023', [
        'Co-authored a 29-page study extending the Fama-French factor model to time-series forecasting across 101 portfolios using OLS, GRS tests and principal component analysis',
      ]),
    ],
    skills: [
      ['Financial analysis', 'Budgeting, variance analysis, forecasting, scenario analysis, cost optimization, valuation (dividend discount model, peer multiples)'],
      ['Tools', 'Excel (PivotTables, VBA, Solver), SQL, Python (pandas, NumPy, statsmodels), R, Tableau, Cloudability, Azure cost reporting, Bloomberg Terminal'],
      ['Data and reporting', 'PostgreSQL, dashboards, automated reporting, hypothesis testing, regression, time-series analysis, backtesting'],
    ],
    edu: eduLine.general,
  },

  {
    id: 'Quantitative_Analyst',
    label: 'Quantitative analyst, trading, risk and sports analytics roles',
    summary:
      'Quantitative analyst with a B.S. in Quantitative Finance. Builds pricing models, forecasting studies and backtests in Python and SQL, and validates them out of sample. Launched a live pricing analytics service and wrote a Rust equilibrium solver that outpaces the leading commercial tool.',
    order: ['skills', 'projects', 'experience', 'education'],
    skills: [
      ['Quantitative methods', 'Hypothesis testing, regression, time-series forecasting, walk-forward validation, backtesting, Monte Carlo simulation, clustered standard errors, multiple-testing correction, Kelly sizing'],
      ['Programming', 'Python (pandas, NumPy, scikit-learn, LightGBM, statsmodels), SQL, Rust, R, C#, TypeScript, VBA'],
      ['Data and tools', 'PostgreSQL, SQLite, Redis, ETL pipelines, Excel, Tableau, Streamlit, Bloomberg Terminal, Git, Docker'],
    ],
    projects: [
      project('OddScouter', 'Real-Time Sports Betting Pricing Analytics', 'Python, FastAPI, PostgreSQL, React', 'Oct 2026 - Present', [
        'Designed and launched a subscription platform (oddscouter.com) that normalizes prices from 11 sportsbooks and exchanges and computes no-vig fair value, expected value and Kelly stakes against a sharp reference line',
        'Authored a research study of 3.93M recorded prices and 1,695 graded games; on a forward holdout of 81,785 markets, Shin de-vigging beat the power method (Holm-adjusted p &lt; 0.001), with intervals clustered by game',
        'Showed that closing-line value rose from -0.37% to +2.15% as estimated edge increased, with 65% of flags at 10%+ expected value beating the close',
      ]),
      project('Bitcoin Cycle Model', 'Forecasting Study and Dashboard', 'Python, scikit-learn, LightGBM, Streamlit', 'Dec 2026', [
        'Compared 21 models at 3 horizons with walk-forward validation on point-in-time data; a one-parameter mean-reversion model cut 24-month RMSE 47% versus a random walk (Diebold-Mariano p = 0.046) while LightGBM overfit',
        'Tested 32 macro and on-chain drivers out of sample (28 made forecasts worse) and backtested trading rules with transaction costs and 209 placebo shifts',
      ]),
      project('TopDeckSolver', 'Game-Theory Equilibrium Solver', 'Rust, React', 'Nov 2026 - Present', [
        'Wrote a 28,000-line Rust poker solver using SIMD and multithreading that reaches a 0.30% accuracy target about 30% faster than the leading commercial solver on the same game tree and hardware (117 s vs 166 s)',
      ]),
      project('NodeLeak', 'Decision Analytics Desktop App', 'Python, Flask, SQLite', 'Jun 2026 - Present', [
        'Built an app that grades each decision against a solver baseline and ranks leaks using shrinkage estimates and binomial z-tests over 18.2M solver actions in a 56 GB database',
      ]),
    ],
    experience: [
      ups([upsB.dashboards, upsB.anomaly, upsB.audit]),
      hairLuxe([hlB.models, hlB.budget]),
    ],
    edu: eduLine.general,
  },

  {
    id: 'AI_Software_Developer',
    label: 'Software developer, AI-assisted engineering and data engineering roles',
    summary:
      'Developer who designs, builds and ships full-stack data products with AI coding agents. Launched a production SaaS in Python, PostgreSQL and React backed by 5,300+ automated tests, and wrote a 28,000-line Rust solver that outpaces the leading commercial tool. B.S. in Quantitative Finance.',
    order: ['skills', 'projects', 'experience', 'education'],
    skills: [
      ['Languages', 'Python, TypeScript/JavaScript, SQL, Rust, C#, R'],
      ['Frameworks and data', 'FastAPI, Flask, React, .NET 8/WPF, SQLAlchemy, pandas, NumPy, scikit-learn, PostgreSQL, SQLite, Redis'],
      ['Tooling', 'AI coding agents (Claude Code), Git, GitHub Actions CI, Docker, pytest, Playwright, Stripe, Azure'],
    ],
    projects: [
      project('OddScouter', 'Real-Time Pricing Analytics SaaS', 'Python, FastAPI, PostgreSQL, React, TypeScript', 'Oct 2026 - Present', [
        'Designed, built and launched a subscription web app (oddscouter.com) with Stripe billing, Docker deployment and GitHub Actions CI, normalizing live prices from 11 sources into one schema',
        'Engineered a concurrent pipeline that refreshes about 24,000 prices in 3.6 seconds (down from about 17 seconds) and cut daily database writes from about 19M rows to 100K',
        'Directed a team of 12 role-specific Claude Code agents (backend, frontend, data, QA, code review) across 870+ commits, with 5,300+ automated Python and JavaScript tests as the merge gate',
      ]),
      project('TopDeckSolver', 'Game-Theory Equilibrium Solver', 'Rust, React', 'Nov 2026 - Present', [
        'Wrote a 28,000-line Rust solver using SIMD and multithreading that reaches a 0.30% accuracy target about 30% faster than the leading commercial solver on the same game tree and hardware (117 s vs 166 s)',
        'Validated results against two reference tools to three decimals and built a React interface for browsing solutions',
      ]),
      project('NodeLeak', 'Decision Analytics Desktop App', 'Python, Flask, SQLite, PostgreSQL', 'Jun 2026 - Present', [
        'Built a 52,000-line Python desktop app with a resumable ingestion pipeline that loaded 18.2M records into a 56 GB SQLite database, covered by 218 tests',
      ]),
      project('TableSync', 'Windows Window-Management and Streaming Utility', 'C#, .NET 8, WPF', 'Nov 2026 - Present', [
        'Developed a multi-monitor layout engine, 60 fps window capture through Direct3D 11 and a from-scratch WebSocket server that streams live SQL-driven overlays',
      ]),
    ],
    experience: [
      ups([upsB.audit, upsB.dashboards, upsB.anomaly]),
      hairLuxe([hlB.reporting, hlB.models]),
    ],
    edu: eduLine.dev,
  },
];

export { contact, education };
