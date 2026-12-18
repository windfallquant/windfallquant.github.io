export type Shot = { file: string; caption: string; tall?: boolean };
export type Stat = { value: string; label: string; note?: string };
export type Link = { label: string; href: string; kind: 'live' | 'paper' | 'pdf' };

export type Project = {
  slug: string;
  name: string;
  kind: string; // short type label
  year: string;
  status: string;
  accent: string;
  tagline: string;
  summary: string;
  hero: string; // main screenshot (no extension)
  logo: string;
  stats: Stat[]; // first three are shown on the home page
  stack: string[];
  problem: string;
  built: string[];
  analytics: { title: string; body: string }[];
  engineering: string[];
  notes?: string[]; // honest caveats
  links: Link[];
  shots: Shot[];
};

const img = (slug: string, file: string) => `/projects/${slug}/${file}`;
export const shotSrc = (p: Project, file: string, thumb = false) =>
  img(p.slug, `${file}${thumb ? '.thumb' : ''}.webp`);

export const projects: Project[] = [
  {
    slug: 'oddscouter',
    name: 'OddScouter',
    kind: 'Live SaaS · Pricing analytics',
    year: '2026',
    status: 'Live at oddscouter.com',
    accent: '#3ecf8e',
    tagline:
      'A real-time pricing analytics platform that compares 11 markets against a sharp reference line and flags mispriced odds.',
    summary:
      'I designed, built and launched a subscription analytics product end to end: a concurrent data pipeline, a fair-price engine, a FastAPI web app with billing, and a published research study on 3.9 million recorded prices.',
    hero: 'board',
    logo: 'logo',
    stats: [
      { value: '3.93M', label: 'prices analysed', note: 'in the published research study' },
      { value: '11', label: 'markets normalised', note: 'sportsbooks, exchanges and prediction markets' },
      { value: '5,300+', label: 'automated tests', note: 'about 4,500 Python and 840 JavaScript' },
      { value: '3.6 s', label: 'full-slate sweep', note: 'down from about 17 s single-threaded' },
      { value: '879', label: 'commits in 9 weeks', note: 'October to December 2026' },
      { value: '190×', label: 'fewer database writes', note: 'about 19M rows/day cut to about 100k by storing only moved prices' },
    ],
    stack: [
      'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'SQLite', 'Redis', 'React', 'TypeScript', 'Vite',
      'WebSockets', 'Stripe', 'Playwright', 'Docker', 'GitHub Actions', 'Render', 'Neon',
    ],
    problem:
      'The same bet is priced differently everywhere, and each source names it differently. To compare prices fairly you have to map every source onto one definition of a bet, remove each book\'s built-in margin, and do it fast enough that the comparison is still true when someone reads it.',
    built: [
      'A concurrent ingestion pipeline that sweeps a full slate (about 285 requests, 24,000 prices) in 3.6 seconds and stores only prices that moved.',
      'A normalisation layer that reduces every market from every source to one canonical key, with unverified mappings flagged instead of guessed.',
      'A fair-price engine: margin removal, expected value, Kelly stake sizing, arbitrage and stale-line detection in one pass.',
      'A hosted web app with accounts, Stripe subscriptions and trials, bet tracking with automatic settlement, P&L, closing-line value and a variance simulator.',
      'A nightly research archive that records prices at fixed times before each game and grades every outcome against official results.',
    ],
    analytics: [
      {
        title: 'Fair prices and margin removal',
        body: 'Implemented multiplicative, power and Shin de-vigging. A forward-holdout study on 81,785 markets showed Shin beat the power method by 2.7 × 10⁻³ log loss (Holm-adjusted p = 1.2 × 10⁻⁵), so I changed the product default to match the evidence.',
      },
      {
        title: 'Expected value and stake sizing',
        body: 'Every price gets an EV against the fair line and a full and quarter-Kelly stake. Arbitrage is matched on every coordinate of the bet except the side, so mismatched lines can never pair.',
      },
      {
        title: 'Does the signal hold up?',
        body: 'Measured closing-line value on 91,054 flagged prices. Mean CLV rose from −0.37% across all flags to +2.15% at a 10% EV threshold, and the share beating the close rose from 52% to 65%.',
      },
      {
        title: 'Statistics that respect the data',
        body: 'All intervals are clustered by game, because bets on one game are not independent. Multiple comparisons are corrected with Holm and Benjamini-Hochberg. Models are frozen before they are tested on new games.',
      },
      {
        title: 'Variance and risk',
        body: 'A Monte Carlo simulator bootstraps a user\'s own settled bets to show risk of ruin and 70% and 95% outcome bands, so a losing month can be told apart from a losing strategy.',
      },
    ],
    engineering: [
      'Cut database writes from about 19 million rows a day to about 100,000 by writing a row only when a price moves.',
      'Diagnosed and fixed a production capacity crash: thread count fell from over 300 to about 170 and socket pools from 4,096 to 52 per host, verified with a 600-sweep soak test.',
      'Parallel and sequential sweeps were verified to produce identical output: 21,347 outcomes, zero dropped requests.',
      'Stripe checkout, webhooks with idempotency, trials and a referral programme with fraud checks.',
      'CI on GitHub Actions runs the test suite against PostgreSQL and builds the Docker image on every push.',
    ],
    notes: [
      'The research report states its own limits: over 19 days, most profit intervals still include zero. It reports closing-line value because that is measurable sooner than profit.',
      'An early machine-learning model failed to beat the simpler baseline on new games, so it was not shipped. The report says so.',
    ],
    links: [
      { label: 'Visit oddscouter.com', href: 'https://oddscouter.com', kind: 'live' },
      { label: 'Read the research report', href: '/projects/oddscouter/OddScouter_Research_2026-12.pdf', kind: 'paper' },
    ],
    shots: [
      { file: 'board', caption: 'The main board: fair price, best available price, EV and a confidence signal for every bet. Demo data.' },
      { file: 'detail', caption: 'One bet across five books: margin, EV and Kelly stake per book against the fair line.' },
      { file: 'pnl', caption: 'Results tracking: actual profit against expected profit, ROI and closing-line value. Example data.' },
      { file: 'arbs', caption: 'Arbitrage view with stake splits for each leg.' },
      { file: 'stale-lines', caption: 'Stale lines: prices that have not caught up with a move in the reference market.' },
      { file: 'live', caption: 'In-play board.' },
      { file: 'sweat', caption: 'Live game tracker with progress toward each tracked bet.', tall: true },
      { file: 'm-board', caption: 'The board on a phone.', tall: true },
      { file: 'm-detail', caption: 'Bet detail on a phone.', tall: true },
      { file: 'm-pnl', caption: 'Results on a phone.', tall: true },
    ],
  },
  {
    slug: 'nodeleak',
    name: 'NodeLeak',
    kind: 'Desktop app · Decision analytics',
    year: '2026',
    status: 'Packaged for Windows',
    accent: '#4cc2ff',
    tagline:
      'A training and analytics app that grades every poker decision against a game-theory solver and turns thousands of results into ranked, statistically tested weaknesses.',
    summary:
      'NodeLeak is a performance-analytics product: it measures each decision against an optimal baseline, aggregates the gaps across many dimensions, and reports only the ones that survive significance tests.',
    hero: 'feedback',
    logo: 'logo',
    stats: [
      { value: '18.2M', label: 'solver actions indexed', note: '5.25M decision nodes from 2,436 solved game trees' },
      { value: '56 GB', label: 'analytics database', note: 'SQLite with resumable, memory-aware ingestion' },
      { value: '12', label: 'analysis lenses', note: 'ways each decision is grouped to find weaknesses' },
      { value: '52.8k', label: 'lines of Python' },
      { value: '218', label: 'automated tests' },
      { value: '9', label: 'skills scored', note: 'on the player profile' },
    ],
    stack: [
      'Python', 'Flask', 'SQLite', 'PostgreSQL', 'NumPy', 'JavaScript', 'pywebview', 'PyInstaller', 'Inno Setup',
      'Stripe', 'Ed25519', 'AES-GCM', 'FFmpeg', 'Whisper',
    ],
    problem:
      'Solver output is millions of numbers. Players can look up one spot at a time, but they cannot see patterns in their own mistakes, and a handful of bad results is usually noise, not a weakness.',
    built: [
      'A grading engine that scores every decision by expected value lost against the solver, in big blinds and as a share of the pot.',
      'A weakness finder that groups decisions through 12 lenses and ranks the groups by how much they cost.',
      'A player profile with nine skill ratings, a coaching plan and drills generated from the evidence.',
      'A rule-based coach that explains each result in plain English, with every sentence derived from the numbers.',
      'Import of real hands from a PostgreSQL tracking database for review against the same baseline.',
      'A licensing and sales backend with Stripe, signed machine-bound licences and signed auto-updates.',
    ],
    analytics: [
      {
        title: 'Shrinkage before ranking',
        body: 'Each group\'s average loss is shrunk toward the player\'s overall average with pseudo-counts, so a small unlucky sample cannot top the list. A group is flagged only when the shrunk loss is at least 1.3 times the player\'s own baseline.',
      },
      {
        title: 'Significance tests against the baseline',
        body: 'Action frequencies are compared with the solver using binomial z-tests. A focus area needs |z| ≥ 2 and a gap of at least five points, on a minimum sample, with hands filtered so the comparison is like for like.',
      },
      {
        title: 'Luck versus skill',
        body: 'Actual results are compared with all-in-adjusted expected value, with standard deviation per 100 hands and 70% and 95% confidence intervals, so a player can see how much of a result was variance.',
      },
      {
        title: 'Explaining strategy with correlation',
        body: 'Across thousands of solved boards, the app correlates range features with strategy choices and checks each strategic claim against the data before showing it.',
      },
      {
        title: 'Ratings and trends',
        body: 'An Elo-style rating with a provisional period, confidence labels by sample size, and trend detection that compares the newest third of a group with the rest.',
      },
    ],
    engineering: [
      'Built a resumable extractor that loaded 5.25 million nodes and 18.2 million actions into a 56 GB SQLite database, using surrogate keys, write-ahead logging and batched commits.',
      'Wrote an adapter so a second solver with an HTTP API answers the first solver\'s text protocol, letting every feature work on both without changes.',
      'End-to-end encrypted relay for two-person study sessions: AES-GCM with a key derived by scrypt, plus replay counters.',
      'Signed, silent auto-updates verified by signature and SHA-256, packaged with PyInstaller and Inno Setup.',
      'A content pipeline that turns a solver spot into a narrated short video: local text-to-speech, Whisper to verify each read, headless-browser frames and FFmpeg.',
    ],
    links: [],
    shots: [
      { file: 'feedback', caption: 'A graded decision: 3.5 big blinds lost, the solver\'s preferred play, and why.' },
      { file: 'skills', caption: 'Skill map: nine skills scored by decisions, accuracy and value lost.' },
      { file: 'profile', caption: 'Player profile with an overall score and an evidence-based coaching plan.' },
      { file: 'coach', caption: 'The coach panel explains the spot in plain English.' },
      { file: 'summary', caption: 'Session summary with the costliest mistakes and suggested drills.' },
    ],
  },
  {
    slug: 'topdeck',
    name: 'TopDeckSolver',
    kind: 'Rust engine · Game theory',
    year: '2026',
    status: 'Installer built · v0.1',
    accent: '#a78bfa',
    tagline:
      'A game-theory solver written from scratch in Rust that reaches a standard accuracy target about 30% faster than the commercial market leader on the same hardware.',
    summary:
      'A numerical optimisation engine and an 11-page desktop app. I validated every result against two commercial reference tools. The algorithms are proprietary, so this page shows results and the product, not the method.',
    hero: 'browse',
    logo: 'logo',
    stats: [
      { value: '117 s', label: 'vs 166 s for the market leader', note: 'same game tree, same 16-core machine, to 0.30% exploitability' },
      { value: '360M', label: 'deals per second', note: 'equity calculator on all threads' },
      { value: '26 / 26', label: 'trees match the reference', note: 'node for node; values agree to three decimals' },
      { value: '27.9k', label: 'lines of Rust' },
      { value: '2,436', label: 'solutions in the library', note: 'generated by the batch queue' },
      { value: '3', label: 'CPU-specific builds', note: 'the installer picks AVX-512, AVX2 or baseline' },
    ],
    stack: [
      'Rust', 'Rayon', 'SIMD (AVX2 / AVX-512)', 'React', 'Vite', 'WebView2', 'LZ4', 'Python', 'NumPy', 'Inno Setup',
    ],
    problem:
      'Finding an equilibrium strategy for a large imperfect-information game means optimising over a tree that can need many gigabytes of memory and billions of calculations. Commercial solvers set the bar for speed and accuracy.',
    built: [
      'A solver engine for heads-up, multiway, preflop and tournament spots, using the counterfactual-regret family of algorithms.',
      'An 11-page desktop app: set up a spot, build the tree, solve with a live accuracy chart, then browse strategy, expected value and equity.',
      'A batch queue and a searchable library of saved solutions.',
      'Import from and export to the market-leading solver\'s file format.',
      'A Monte Carlo equity calculator and tournament prize-equity (ICM) modelling.',
      'A headless command-line mode for scripting.',
    ],
    analytics: [
      {
        title: 'Validated against two references',
        body: 'Python harnesses compare results with two commercial tools automatically. Expected values match the reference to three decimals (151.13 and 108.87 against 151.127 and 108.873), and 26 of 26 trees are identical node for node.',
      },
      {
        title: 'Convergence measured, not assumed',
        body: 'Accuracy is tracked as exploitability: how much a perfect opponent could win against the current strategy. Every benchmark quotes the target it was solved to.',
      },
      {
        title: 'Tournament risk modelling',
        body: 'Prize equity uses the Malmuth-Harville model, with a risk-premium matrix showing how much extra equity each player needs to justify a confrontation.',
      },
      {
        title: 'Reading the output',
        body: 'Strategy grids, equity distribution curves, hand-class breakdowns and side-by-side comparisons against opponent profiles turn millions of numbers into something a person can study.',
      },
    ],
    engineering: [
      'Fixed a multi-core scaling bottleneck where 16 cores ran no faster than 8.',
      'Cut memory use with mixed-precision storage while holding accuracy.',
      'Every job is sized and checked against free memory in under a millisecond, before anything is allocated.',
      'One installer detects the CPU and installs the fastest of three builds.',
      'Ran structured experiments with AI coding agents and kept a written report for each one.',
    ],
    notes: [
      'The speed advantage is at a standard accuracy target (0.30%). At a much tighter target (0.092%) the two are at parity: 333 s against 321 s.',
      'Algorithms, parameters and the technical paper are not published.',
    ],
    links: [],
    shots: [
      { file: 'browse', caption: 'Browsing a solution: strategy grid, equity curves for both players and a stats table.' },
      { file: 'compare', caption: 'Comparing equilibrium play with an opponent profile: where the strategy changes and what it is worth.' },
      { file: 'browse-akx', caption: 'A solved spot with strategy broken down by hand class and equity bucket.' },
      { file: 'icm', caption: 'Tournament setup with prize equity and the risk-premium matrix.' },
      { file: 'library', caption: 'The solution library: filter thousands of saved solutions by board texture.' },
      { file: 'preflop', caption: 'A preflop solution with expected value per hand.' },
      { file: 'equity', caption: 'Equity calculator: 130 million deals for a range-against-range result.' },
      { file: 'postflop-setup', caption: 'Setting up a spot: board, stacks and both ranges.' },
      { file: 'preflop-setup', caption: 'Table setup for a six-player preflop solve.' },
      { file: 'browse-panel', caption: 'Strategy by equity, with a hover breakdown.', tall: true },
      { file: 'compare-panel', caption: 'Side-by-side equity charts.', tall: true },
      { file: 'combo-strategy', caption: 'Per-combination strategy cards.', tall: true },
      { file: 'combo-compare', caption: 'Per-combination change in strategy and value.' },
    ],
  },
  {
    slug: 'tablesync',
    name: 'TableSync',
    kind: 'Windows app · C# / .NET',
    year: '2026',
    status: 'Built · pre-release',
    accent: '#f5b544',
    tagline:
      'A Windows utility that arranges application windows across monitors and serves live results overlays to streaming software from a PostgreSQL database.',
    summary:
      'A native desktop tool with a layout engine, low-level Windows integration, a hand-written web server and SQL analytics. It grew from a 66-line Python script into a multi-monitor C# application.',
    hero: 'layout',
    logo: 'logo',
    stats: [
      { value: '60 fps', label: 'window capture', note: 'Windows Graphics Capture through Direct3D 11' },
      { value: '8', label: 'live overlay widgets', note: 'plus a complete stream scene' },
      { value: '9.6k', label: 'lines of code', note: 'C#, XAML and JavaScript' },
      { value: '0', label: 'extra packages for capture', note: 'COM interfaces called directly' },
      { value: '7', label: 'settings tabs' },
      { value: '17', label: 'themes' },
    ],
    stack: ['C#', '.NET 8', 'WPF', 'Win32 API', 'Direct3D 11', 'PostgreSQL', 'Npgsql', 'WebSockets', 'JavaScript', 'WebView2'],
    problem:
      'People who work across many windows at once lose time arranging them, and streamers want live results on screen without exposing or hand-updating anything. Some applications also refuse the size they are told to take.',
    built: [
      'A layout engine that fits any number of windows on one or more monitors while keeping their shape.',
      'Rule-based window detection with a readable reason for every decision.',
      'A local web server that serves eight overlay widgets and a full stream scene.',
      'Live profit-and-loss and expected-value charts read straight from a PostgreSQL database, with read-only access enforced.',
      'A unified chat feed that merges three streaming platforms.',
    ],
    analytics: [
      {
        title: 'Layout as an optimisation',
        body: 'The grid search tries every column count and keeps the one that gives the largest window while preserving aspect ratio, with per-monitor caps and a fallback when windows cannot fit.',
      },
      {
        title: 'Learning how each app resizes',
        body: 'Some applications ignore the size they are given. TableSync measures what each window actually did, fits a line from two measurements, and stores the result per application and display scaling.',
      },
      {
        title: 'Results analytics in SQL',
        body: 'Cumulative net and expected-value series, win rate per 100 hands and tournament net by event, written as SQL against a third-party schema.',
      },
    ],
    engineering: [
      'Implemented Windows Graphics Capture by calling COM interfaces directly, with a fallback path if capture fails three times.',
      'Wrote an HTTP and WebSocket server from scratch, with one socket per window to stay under the browser\'s connection limit.',
      'Secured the local server against DNS rebinding and cross-site requests.',
      'Back-pressure on video: at most two frames in flight per viewer, so a slow viewer skips frames instead of falling behind.',
      'Designed to respect third-party rules: it never reads window contents and never sends input.',
    ],
    links: [],
    shots: [
      { file: 'layout', caption: 'The layout tab: two monitors, safe areas and where four windows will go.' },
      { file: 'detection', caption: 'Detection rules: regular expressions on process, window class and title, with a blacklist.' },
      { file: 'scene-felt', caption: 'A stream scene with four framed slots and an animated background.' },
      { file: 'rng', caption: 'Overlay and input settings.' },
      { file: 'scene-galaxy', caption: 'The same scene engine with six slots and a different theme.' },
      { file: 'scene-aurora', caption: 'A two-slot scene.' },
    ],
  },
  {
    slug: 'btc',
    name: 'Bitcoin Cycle Model',
    kind: 'Research · Time-series forecasting',
    year: '2026',
    status: 'Study, dashboard and 8-page brief',
    accent: '#ff7a6b',
    tagline:
      'A walk-forward forecasting study where a one-parameter model beat LightGBM, random forest, ridge and lasso out of sample, and the write-up says why.',
    summary:
      'I tested 21 models and 32 candidate drivers on point-in-time data. The machine-learning models looked best in development and worst on new data. The study, an interactive dashboard and an investor brief all report that plainly.',
    hero: 'app-accuracy',
    logo: 'history',
    stats: [
      { value: '21', label: 'models compared', note: 'across 6, 12 and 24-month horizons' },
      { value: '28 of 32', label: 'extra drivers made it worse', note: 'when added to the final model, out of sample' },
      { value: '47%', label: 'lower error at 24 months', note: 'against a no-change forecast; p = 0.046' },
      { value: '20%', label: 'lower error at 12 months', note: 'not statistically significant; p = 0.14' },
      { value: '209', label: 'placebo schedules tested', note: 'shifted event dates to check the trading rule' },
      { value: '3.1k', label: 'lines of Python' },
    ],
    stack: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'LightGBM', 'statsmodels', 'SciPy', 'Streamlit', 'Plotly', 'Matplotlib', 'ReportLab'],
    problem:
      'Where will the price be in 6, 12 and 24 months, and does any macro, on-chain or cross-asset driver actually improve the forecast on data the model has not seen?',
    built: [
      'A point-in-time monthly feature pipeline from three public data sources, with publication lags applied to macro data.',
      'A walk-forward comparison of 21 models against naive baselines.',
      'Prediction intervals with their coverage checked on past forecasts.',
      'A Monte Carlo path simulator using a block bootstrap, with its own backtest.',
      'A trading-rule backtest with costs, a placebo test and leave-one-cycle-out validation.',
      'A seven-tab Streamlit dashboard and an automatically generated PDF brief.',
    ],
    analytics: [
      {
        title: 'Complex models overfit',
        body: 'On development data LightGBM scored 0.66 against a no-change forecast. On new data it scored 1.59, worse than not forecasting at all. The one-parameter model scored 0.80.',
      },
      {
        title: 'Explaining is not predicting',
        body: 'Each of 32 candidate drivers was added to the final model and scored out of sample. 28 made it worse and the other four improved it by less than 1%.',
      },
      {
        title: 'No look-ahead',
        body: 'Training rows are used only when their outcome was already known at the forecast date. Trend fits and scalers are re-estimated inside each window. Nothing is shuffled.',
      },
      {
        title: 'Tested properly',
        body: 'Forecasts are compared with the baseline using Diebold-Mariano tests with autocorrelation-robust errors. Simulated paths are scored with CRPS and interval coverage.',
      },
      {
        title: 'Backtests that can fail',
        body: 'The trading rule pays 0.2% per side, trades the day after the signal, and is checked against 209 shifted event calendars and by leaving out one cycle at a time.',
      },
    ],
    engineering: [
      'One command refreshes the data, re-runs every model and rebuilds the dashboard and the brief.',
      'The brief is generated in code, so every figure in it traces to an output file.',
    ],
    notes: [
      'The prediction bands are too narrow at long horizons: a nominal 90% band covered 75% at 12 months and 66% at 24 months. The dashboard and the brief both say so.',
      'The final model was added after a first look at the test period, so its test results are not a clean holdout.',
      'The calendar rule\'s months were chosen from the same cycles it was tested on. It beat buy-and-hold in three of four cycles when one cycle was held out.',
      'The simulator forecasts market lows better than a no-drift baseline but does not forecast highs.',
    ],
    links: [{ label: 'Read the 8-page brief', href: '/projects/btc/BTC_cycle_brief.pdf', kind: 'paper' }],
    shots: [
      { file: 'app-accuracy', caption: 'Model accuracy: development against test error for every model. The gap is the overfitting.' },
      { file: 'model-comparison', caption: 'Out-of-sample error against a no-change forecast at three horizons.' },
      { file: 'app-forecast', caption: 'The dashboard\'s forecast tab with ranges at 6, 12 and 24 months.' },
      { file: 'feature-power', caption: 'In-sample fit against out-of-sample change for candidate drivers.' },
      { file: 'history', caption: 'Price history on a log scale with cycle highs, lows and drawdowns.' },
      { file: 'paths', caption: 'Monte Carlo fan with 50% and 90% bands.' },
      { file: 'track-record', caption: 'Walk-forward 12-month forecasts against what happened, misses included.' },
      { file: 'equity', caption: 'Growth of $1 under three rules, after costs.' },
      { file: 'cycle-overlay', caption: 'Four cycles overlaid from a common starting point.' },
      { file: 'app-paths', caption: 'The paths tab.' },
      { file: 'app-cycles', caption: 'Cycles and strategy tab.' },
      { file: 'app-track', caption: 'Track record tab.' },
      { file: 'fan', caption: 'Forecast fan with a weaker-trend scenario.' },
      { file: 'entries', caption: 'Every buy and sell the calendar rule made.' },
      { file: 'forecast', caption: 'Price against the long-run trend with forecast bands.' },
    ],
  },
];

export const bySlug = (slug: string) => projects.find(p => p.slug === slug);
