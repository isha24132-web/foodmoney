/* =========================================================
   しょくひノート — style.css
   温かみのあるノート調 × 見やすいモダン家計簿デザイン
   ========================================================= */

:root {
  --bg: #faf9f6;
  --surface: #ffffff;
  --surface-subtle: #f4f1ea;
  --border: #e6e0d4;
  --border-strong: #d3cbbd;

  --text: #1f2924;
  --text-muted: #5c6861;
  --text-light: #7c8780;

  --primary: #2e7d5b;
  --primary-hover: #246549;
  --primary-soft: #e7f3ed;

  --warn: #c48414;
  --warn-bg: #fff6e5;
  --warn-border: #f2d18c;

  --danger: #d45d42;
  --danger-bg: #fdf0ec;
  --danger-border: #efc0b3;

  --pro: #6250d9;
  --pro-hover: #4e3dc2;
  --pro-soft: #f0edff;

  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-pill: 999px;

  --shadow-sm: 0 1px 2px rgba(24, 34, 28, 0.05);
  --shadow-md: 0 6px 20px rgba(24, 34, 28, 0.07);
  --shadow-lg: 0 16px 40px rgba(24, 34, 28, 0.14);

  --font-sans: "Hiragino Kaku Gothic ProN", "Hiragino Sans", "BIZ UDPGothic",
    "Yu Gothic UI", "Meiryo", -apple-system, BlinkMacSystemFont, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-sans);
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

.skip-link {
  position: absolute;
  top: -48px;
  left: 16px;
  background: var(--primary);
  color: #fff;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  z-index: 200;
  text-decoration: none;
  font-size: 0.875rem;
}
.skip-link:focus {
  top: 12px;
}

/* Header */
.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: var(--shadow-sm);
}

.header-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 14px 20px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-icon {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.brand-name {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text);
  line-height: 1.2;
}

.brand-tagline {
  margin: 0;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.month-switcher {
  display: inline-flex;
  align-items: center;
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  padding: 2px;
}

.month-label {
  font-weight: 700;
  font-size: 0.9rem;
  min-width: 96px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.plan-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: var(--radius-pill);
  padding: 6px 12px;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.plan-pill .plan-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-light);
}

.plan-pill:hover {
  border-color: var(--pro);
  color: var(--pro);
}

.plan-pill.plan-pro {
  background: var(--pro-soft);
  border-color: rgba(98, 80, 217, 0.35);
  color: var(--pro);
}

.plan-pill.plan-pro .plan-dot {
  background: var(--pro);
}

/* Main Navigation */
.main-nav {
  border-top: 1px solid var(--surface-subtle);
}

.nav-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}
.nav-inner::-webkit-scrollbar {
  display: none;
}

.nav-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 11px 14px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-muted);
  background: transparent;
  border: none;
  border-bottom: 2.5px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.nav-tab:hover {
  color: var(--primary);
}

.nav-tab.is-active {
  color: var(--primary);
  border-bottom-color: var(--primary);
}

.badge-pro {
  display: inline-flex;
  align-items: center;
  font-size: 0.625rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #fff;
  background: linear-gradient(135deg, #6250d9, #8b6cf6);
  padding: 2px 6px;
  border-radius: var(--radius-pill);
  line-height: 1.2;
}

.badge-pro-lg {
  font-size: 0.72rem;
  padding: 4px 10px;
}

/* Container & Layout */
.container {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 22px 20px 44px;
  flex: 1;
}

.tab-panel {
  display: block;
}
.tab-panel[hidden] {
  display: none;
}

.mt-card {
  margin-top: 20px;
}

/* Cards */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}

.card-header-inline {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.card-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text);
}

.card-subtitle {
  margin: 3px 0 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.subsection-title {
  margin: 0 0 10px;
  font-size: 0.95rem;
  font-weight: 700;
}

.title-with-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.header-actions-inline {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: var(--radius-sm);
  padding: 9px 16px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  text-decoration: none;
  white-space: nowrap;
}

.btn:active {
  transform: translateY(1px);
}

.btn:focus-visible,
.icon-btn:focus-visible,
.nav-tab:focus-visible,
.input:focus-visible,
.select:focus-visible,
.preset-chip:focus-visible,
.sample-receipt-btn:focus-visible {
  outline: 2.5px solid var(--primary);
  outline-offset: 2px;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.8rem;
}

.btn-block {
  width: 100%;
}

.btn-primary {
  background: var(--primary);
  color: #fff;
}
.btn-primary:hover {
  background: var(--primary-hover);
}

.btn-pro {
  background: linear-gradient(135deg, var(--pro), #7d63ee);
  color: #fff;
  box-shadow: 0 3px 10px rgba(98, 80, 217, 0.25);
}
.btn-pro:hover {
  background: linear-gradient(135deg, var(--pro-hover), #6b52de);
}

.btn-outline {
  background: var(--surface);
  color: var(--text);
  border-color: var(--border-strong);
}
.btn-outline:hover {
  background: var(--surface-subtle);
  border-color: var(--text-muted);
}

.btn-ghost {
  background: transparent;
  color: var(--text-muted);
}
.btn-ghost:hover {
  background: var(--surface-subtle);
  color: var(--text);
}

.btn-danger-outline {
  background: var(--surface);
  color: var(--danger);
  border-color: var(--danger-border);
}
.btn-danger-outline:hover {
  background: var(--danger-bg);
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.icon-btn:hover {
  background: var(--surface-subtle);
  color: var(--text);
}
.icon-btn.danger:hover {
  background: var(--danger-bg);
  color: var(--danger);
}

/* Alert Banner */
.alert-banner {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-radius: var(--radius-md);
  margin-bottom: 18px;
  border: 1px solid var(--border);
}
.alert-banner[hidden] {
  display: none;
}
.alert-banner.is-warn {
  background: var(--warn-bg);
  border-color: var(--warn-border);
  color: #6b4706;
}
.alert-banner.is-danger {
  background: var(--danger-bg);
  border-color: var(--danger-border);
  color: #822b18;
}

.alert-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  flex-shrink: 0;
  font-size: 1.15rem;
}
.alert-banner.is-warn .alert-icon {
  background: rgba(196, 132, 20, 0.16);
}
.alert-banner.is-danger .alert-icon {
  background: rgba(212, 93, 66, 0.16);
}

.alert-body {
  flex: 1;
  min-width: 0;
}
.alert-title {
  display: block;
  font-size: 0.95rem;
  font-weight: 800;
}
.alert-message {
  margin: 2px 0 0;
  font-size: 0.82rem;
}

/* KPI Grid */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 18px;
}

.kpi-card {
  padding: 18px 20px;
}

.kpi-label {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-muted);
}

.kpi-value {
  margin: 6px 0 4px;
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.kpi-sub {
  margin: 0;
  font-size: 0.76rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.kpi-card.is-warn .kpi-value {
  color: var(--warn);
}
.kpi-card.is-danger .kpi-value {
  color: var(--danger);
}
.kpi-card.is-ok .kpi-value {
  color: var(--primary);
}

/* Budget Meter */
.budget-meter-card {
  margin-bottom: 18px;
}

.progress-track {
  position: relative;
  width: 100%;
  height: 16px;
  background: var(--surface-subtle);
  border-radius: var(--radius-pill);
  overflow: visible;
  margin: 10px 0 8px;
}

.progress-fill {
  height: 100%;
  border-radius: var(--radius-pill);
  background: var(--primary);
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease;
  max-width: 100%;
}

.progress-fill.is-warn {
  background: linear-gradient(90deg, #e0a326, #c48414);
}
.progress-fill.is-danger {
  background: linear-gradient(90deg, #e07a5f, #d45d42);
}

.progress-threshold-marker {
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 2.5px;
  background: var(--text-muted);
  border-radius: 2px;
  opacity: 0.6;
}

.progress-meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.78rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
  flex-wrap: wrap;
}

/* Charts Grid */
.charts-grid {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 18px;
  margin-bottom: 18px;
}

.chart-card {
  display: flex;
  flex-direction: column;
}

.chart-legend-inline {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.74rem;
  color: var(--text-muted);
  flex-wrap: wrap;
}

.legend-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 3px;
  display: inline-block;
}
.dot-ok {
  background: var(--primary);
}
.dot-over {
  background: var(--danger);
}
.dash-line {
  width: 14px;
  height: 0;
  border-top: 2px dashed var(--text-muted);
  display: inline-block;
}

.svg-chart-wrap {
  position: relative;
  width: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-svg {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
}

.bar-hit {
  cursor: pointer;
  transition: opacity 0.15s ease;
}
.bar-hit:hover {
  opacity: 0.85;
}

.donut-slice {
  cursor: pointer;
  transition: transform 0.18s ease, opacity 0.18s ease;
  transform-origin: 120px 120px;
}
.donut-slice:hover,
.donut-slice.is-hovered {
  transform: scale(1.04);
}

.chart-tooltip {
  position: absolute;
  pointer-events: none;
  background: #1f2924;
  color: #fff;
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  font-size: 0.76rem;
  line-height: 1.4;
  box-shadow: var(--shadow-md);
  white-space: nowrap;
  z-index: 20;
  transform: translate(-50%, -115%);
  font-variant-numeric: tabular-nums;
}
.chart-tooltip[hidden] {
  display: none;
}

.donut-layout {
  display: grid;
  grid-template-columns: 210px 1fr;
  gap: 16px;
  align-items: center;
  flex: 1;
}

.donut-wrap {
  max-width: 220px;
  margin: 0 auto;
}

.category-legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.legend-row {
  display: grid;
  grid-template-columns: 12px 1fr auto;
  align-items: center;
  gap: 8px;
  padding: 5px 8px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background-color 0.15s ease;
  font-size: 0.82rem;
}
.legend-row:hover {
  background: var(--surface-subtle);
}
.legend-color {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}
.legend-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.legend-val {
  text-align: right;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.legend-pct {
  font-weight: 500;
  font-size: 0.73rem;
  color: var(--text-muted);
  margin-left: 4px;
}

/* Dashboard Bottom Grid */
.dashboard-bottom-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 18px;
}

.recent-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.recent-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--surface-subtle);
}
.recent-item:last-child {
  border-bottom: none;
}

.recent-cat-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.05rem;
  flex-shrink: 0;
}

.recent-info {
  flex: 1;
  min-width: 0;
}
.recent-title {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.recent-meta {
  margin: 2px 0 0;
  font-size: 0.75rem;
  color: var(--text-muted);
}
.recent-amount {
  font-weight: 800;
  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Promo Card */
.promo-card {
  background: linear-gradient(155deg, #f6f4ff 0%, #ffffff 55%, #eef7f2 100%);
  border-color: #dad4f7;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.promo-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.promo-price {
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--pro);
}
.promo-price small {
  font-weight: 500;
  color: var(--text-muted);
}

.promo-title {
  margin: 2px 0 0;
  font-size: 1.12rem;
  font-weight: 800;
  color: var(--text);
}

.promo-desc {
  margin: 0;
  font-size: 0.83rem;
  color: var(--text-muted);
}

.promo-features {
  margin: 0 0 4px;
  padding: 0;
  list-style: none;
  font-size: 0.82rem;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.promo-features li::before {
  content: "✓ ";
  color: var(--pro);
  font-weight: 800;
}

/* History Filters & Table */
.filter-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
  align-items: center;
}

.search-group {
  flex: 1;
  min-width: 190px;
}

.input,
.select {
  width: 100%;
  font-family: inherit;
  font-size: 0.875rem;
  padding: 9px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--text);
  transition: border-color 0.15s ease;
}
.input:hover,
.select:hover {
  border-color: var(--text-muted);
}
.input-sm {
  padding: 6px 10px;
  font-size: 0.82rem;
}

.table-responsive {
  width: 100%;
  overflow-x: auto;
}

.records-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.records-table th {
  text-align: left;
  padding: 10px 12px;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--text-muted);
  border-bottom: 2px solid var(--border);
  white-space: nowrap;
}

.records-table td {
  padding: 12px;
  border-bottom: 1px solid var(--surface-subtle);
  vertical-align: middle;
}

.records-table tbody tr:hover {
  background: var(--bg);
}

.text-right {
  text-align: right;
}

.cat-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  font-size: 0.76rem;
  font-weight: 700;
  white-space: nowrap;
}

.item-memo {
  display: block;
  font-size: 0.74rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.amount-cell {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.row-actions {
  display: inline-flex;
  gap: 2px;
}

.empty-state {
  text-align: center;
  padding: 36px 20px;
  color: var(--text-muted);
}
.empty-title {
  margin: 0 0 6px;
  font-weight: 700;
  color: var(--text);
}
.empty-desc {
  margin: 0;
  font-size: 0.85rem;
}

/* Receipt Scanner (PRO) */
.pro-gate-card {
  text-align: center;
  max-width: 640px;
  margin: 14px auto;
  padding: 36px 28px;
}

.pro-gate-visual {
  margin-bottom: 12px;
}

.pro-gate-title {
  margin: 14px 0 8px;
  font-size: 1.35rem;
  font-weight: 800;
}

.pro-gate-desc {
  margin: 0 auto 14px;
  max-width: 480px;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.demo-note {
  margin: 10px 0 18px;
  font-size: 0.76rem;
  color: var(--text-light);
  background: var(--surface-subtle);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
}

.pro-gate-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

.scanner-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.upload-area {
  border: 2px dashed var(--border-strong);
  border-radius: var(--radius-md);
  padding: 32px 20px;
  text-align: center;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.upload-area.is-dragover {
  border-color: var(--pro);
  background: var(--pro-soft);
}

.upload-icon {
  color: var(--pro);
}

.upload-title {
  margin: 0;
  font-weight: 700;
  font-size: 0.95rem;
}

.upload-sub {
  margin: 0 0 6px;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.sample-receipts-box {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 18px;
}

.sample-receipt-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sample-receipt-btn {
  text-align: left;
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
  cursor: pointer;
  font-family: inherit;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.sample-receipt-btn:hover {
  border-color: var(--pro);
  box-shadow: 0 2px 8px rgba(98, 80, 217, 0.12);
}
.sample-receipt-btn strong {
  display: block;
  font-size: 0.88rem;
  color: var(--text);
}
.sample-receipt-btn span {
  font-size: 0.76rem;
  color: var(--text-muted);
}

.scan-loading {
  margin-top: 20px;
  padding: 28px;
  border-radius: var(--radius-md);
  background: var(--pro-soft);
  color: var(--pro);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  font-weight: 700;
}
.scan-loading[hidden] {
  display: none;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3.5px solid rgba(98, 80, 217, 0.2);
  border-top-color: var(--pro);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.scan-result {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--border);
}
.scan-result[hidden] {
  display: none;
}

.inline-field {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
}

.scan-items-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0 16px;
}

.scan-item-row {
  display: grid;
  grid-template-columns: 1.4fr 1fr 120px 36px;
  gap: 8px;
  align-items: center;
  background: var(--bg);
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
}

.scan-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 10px;
  border-top: 1px dashed var(--border-strong);
}

.scan-total {
  margin: 0;
  font-size: 0.95rem;
}
.scan-total strong {
  font-size: 1.25rem;
  font-variant-numeric: tabular-nums;
  margin-left: 4px;
}

/* Insights */
.insights-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.pace-metrics {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 14px;
}

.pace-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  background: var(--bg);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  font-size: 0.88rem;
}
.pace-row strong {
  font-size: 1rem;
  font-variant-numeric: tabular-nums;
}

.coach-list {
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.coach-tip {
  background: var(--pro-soft);
  border-left: 3.5px solid var(--pro);
  padding: 11px 14px;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-size: 0.84rem;
}
.coach-tip strong {
  display: block;
  margin-bottom: 2px;
  color: var(--text);
}

.coach-locked {
  margin-top: 14px;
  background: var(--bg);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 20px;
  text-align: center;
}
.coach-locked p {
  margin: 0 0 12px;
  font-size: 0.84rem;
  color: var(--text-muted);
}

.comparison-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 14px;
}

.comp-row {
  display: grid;
  grid-template-columns: 150px 1fr 150px;
  align-items: center;
  gap: 14px;
  font-size: 0.85rem;
}

.comp-bar-track {
  height: 10px;
  background: var(--surface-subtle);
  border-radius: var(--radius-pill);
  overflow: hidden;
}
.comp-bar-fill {
  height: 100%;
  border-radius: var(--radius-pill);
}

.comp-values {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.comp-diff {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: var(--radius-pill);
  margin-left: 6px;
}
.comp-diff.up {
  background: var(--danger-bg);
  color: var(--danger);
}
.comp-diff.down {
  background: var(--primary-soft);
  color: var(--primary);
}
.comp-diff.flat {
  background: var(--surface-subtle);
  color: var(--text-muted);
}

/* Settings & Pricing */
.persona-presets {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin: 14px 0 18px;
}

.preset-chip {
  text-align: left;
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px;
  cursor: pointer;
  font-family: inherit;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.preset-chip:hover {
  border-color: var(--primary);
}
.preset-chip.is-selected {
  background: var(--primary-soft);
  border-color: var(--primary);
}
.preset-chip strong {
  display: block;
  font-size: 0.85rem;
  color: var(--text);
}
.preset-chip span {
  font-size: 0.76rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.settings-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.form-field label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text);
}
.req {
  color: var(--danger);
}

.form-actions-inline {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.demo-pill {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--text-muted);
  background: var(--surface-subtle);
  padding: 4px 10px;
  border-radius: var(--radius-pill);
}

.pricing-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-top: 16px;
}

.pricing-card {
  position: relative;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pricing-card.is-featured {
  border-color: var(--pro);
  background: linear-gradient(180deg, #faf8ff 0%, #ffffff 40%);
}

.recommended-ribbon {
  position: absolute;
  top: -11px;
  right: 16px;
  background: var(--pro);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
}

.pricing-header h3 {
  margin: 0;
  font-size: 1.08rem;
}

.pricing-price {
  margin: 6px 0 4px;
  font-size: 1.9rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
.pricing-price span {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-muted);
}

.pricing-target {
  margin: 0;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.pricing-features {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.84rem;
  flex: 1;
}

.pricing-features li.is-included::before {
  content: "✓ ";
  color: var(--primary);
  font-weight: 800;
}
.pricing-card.is-featured .pricing-features li.is-included::before {
  color: var(--pro);
}
.pricing-features li.is-excluded {
  color: var(--text-light);
  text-decoration: line-through;
}
.pricing-features li.is-excluded::before {
  content: "− ";
  font-weight: 700;
}

.compact-features {
  margin: 12px 0;
}

.family-share-box {
  margin-top: 12px;
}

.invite-row {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.data-actions {
  display: flex;
  gap: 10px;
  margin-top: 14px;
  flex-wrap: wrap;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(20, 28, 24, 0.48);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 120;
}
.modal-overlay[hidden] {
  display: none;
}

.modal-card {
  width: 100%;
  max-width: 520px;
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  max-height: 92vh;
  overflow-y: auto;
}
.modal-narrow {
  max-width: 440px;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px 12px;
  border-bottom: 1px solid var(--surface-subtle);
}

.modal-form {
  padding: 16px 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.modal-body-pad {
  padding: 16px 22px 8px;
}

.upgrade-reason {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
}

.quick-amounts {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.quick-label {
  font-size: 0.76rem;
  color: var(--text-muted);
}

.quick-amt-btn {
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font-size: 0.76rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  cursor: pointer;
  font-family: inherit;
}
.quick-amt-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 12px 22px 18px;
}
.modal-form .modal-footer {
  padding: 6px 0 0;
}

/* Toast */
.toast-container {
  position: fixed;
  right: 20px;
  bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 200;
  max-width: min(360px, calc(100vw - 32px));
}

.toast {
  background: #1f2924;
  color: #fff;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  font-size: 0.84rem;
  font-weight: 600;
  box-shadow: var(--shadow-md);
  animation: toastIn 0.2s ease-out;
}
.toast.is-warn {
  background: #8c5a08;
}
.toast.is-danger {
  background: #b53d24;
}
.toast.is-success {
  background: #236348;
}

@keyframes toastIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Footer */
.site-footer {
  text-align: center;
  padding: 18px 20px;
  font-size: 0.76rem;
  color: var(--text-light);
  border-top: 1px solid var(--border);
  background: var(--surface);
}
.site-footer p {
  margin: 0;
}

/* Responsive */
@media (max-width: 980px) {
  .kpi-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .charts-grid,
  .dashboard-bottom-grid,
  .insights-grid,
  .scanner-grid,
  .pricing-grid {
    grid-template-columns: 1fr;
  }
  .persona-presets {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .header-inner {
    padding: 12px 14px 8px;
  }
  .container {
    padding: 14px 14px 36px;
  }
  .card {
    padding: 16px;
  }
  .donut-layout {
    grid-template-columns: 1fr;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
  .scan-item-row {
    grid-template-columns: 1fr 110px 36px;
  }
  .scan-item-row .scan-name {
    grid-column: 1 / -1;
  }
  .comp-row {
    grid-template-columns: 110px 1fr;
  }
  .comp-values {
    grid-column: 1 / -1;
    text-align: left;
  }
  .wrap-mobile {
    flex-direction: column;
    align-items: stretch;
  }
  .alert-banner {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
