(() => {
  "use strict";

  const STORAGE_KEY = "shokuhi_note_data_v1";
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const INVITE_URL = "https://shokuhi-note.example/invite/demo-2026";
  const MAX_TOASTS = 3;
  const YEN_FORMATTER = new Intl.NumberFormat("ja-JP");

  /* =========================================================
     1. マスタデータ（食品カテゴリ・サンプルレシート）
     ========================================================= */
  const CATEGORIES = [
    { id: "veg",       name: "野菜・果物",       icon: "🥬", color: "#2E7D5B", soft: "#E7F3ED" },
    { id: "meat",      name: "肉・魚",           icon: "🥩", color: "#E07A5F", soft: "#FBECE7" },
    { id: "staple",    name: "米・パン・麺",     icon: "🍚", color: "#D99B26", soft: "#FBF3E0" },
    { id: "dairy",     name: "乳製品・卵",       icon: "🥛", color: "#4A89DC", soft: "#EAF2FC" },
    { id: "seasoning", name: "調味料・加工食品", icon: "🧂", color: "#7E6BC4", soft: "#F1EEFA" },
    { id: "snack",     name: "お菓子・飲料",     icon: "☕", color: "#C86D9A", soft: "#F9ECF3" },
    { id: "bento",     name: "惣菜・弁当",       icon: "🍱", color: "#E28743", soft: "#FCF0E6" },
    { id: "dining",    name: "外食・カフェ",     icon: "🍜", color: "#528E89", soft: "#E9F3F2" },
  ];

  const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  const SAMPLE_RECEIPTS = {
    supermarket: {
      store: "スーパー「フレッシュ市場」",
      items: [
        { item: "ほうれん草・にんじん・玉ねぎ", category: "veg", amount: 520 },
        { item: "鶏むね肉・豚こま肉パック", category: "meat", amount: 790 },
        { item: "食パン6枚切り", category: "staple", amount: 180 },
        { item: "牛乳1L・たまご10個", category: "dairy", amount: 460 },
        { item: "緑茶ペットボトル2本", category: "snack", amount: 230 },
      ],
    },
    convenience: {
      store: "コンビニ「みどりマート」",
      items: [
        { item: "海苔弁当", category: "bento", amount: 530 },
        { item: "鮭おにぎり", category: "staple", amount: 170 },
        { item: "麦茶 600ml", category: "snack", amount: 130 },
        { item: "シュークリーム", category: "snack", amount: 230 },
      ],
    },
    bulk: {
      store: "業務用ストア（まとめ買い）",
      items: [
        { item: "無洗米 5kg", category: "staple", amount: 2680 },
        { item: "醤油・みりん・マヨネーズ", category: "seasoning", amount: 740 },
        { item: "冷凍ブロッコリー大袋", category: "veg", amount: 440 },
        { item: "冷凍唐揚げ 1kg", category: "bento", amount: 480 },
      ],
    },
  };

  /* =========================================================
     2. 状態管理 & ユーティリティ
     ========================================================= */
  let scanTimerId = null;

  const state = {
    selectedMonth: toYearMonth(new Date()),
    activeTab: "dashboard",
    budget: 35000,
    alertThreshold: 80,
    isPro: false,
    records: [],
    filters: { search: "", category: "all", sort: "date-desc" },
    pendingScanItems: [],
  };

  function toYearMonth(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
  }

  function toISODate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function shiftMonth(ym, delta) {
    const [y, m] = ym.split("-").map(Number);
    return toYearMonth(new Date(y, m - 1 + delta, 1));
  }

  function formatMonthJP(ym) {
    const [y, m] = ym.split("-").map(Number);
    return `${y}年${m}月`;
  }

  function formatMonthShort(ym) {
    const [, m] = ym.split("-").map(Number);
    return `${m}月`;
  }

  function formatYen(amount) {
    const rounded = Math.round(Number(amount) || 0);
    return "¥" + YEN_FORMATTER.format(rounded === 0 ? 0 : rounded);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function generateId() {
    return "rec_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function getDaysInMonth(ym) {
    const [y, m] = ym.split("-").map(Number);
    return new Date(y, m, 0).getDate();
  }

  function buildSampleData() {
    const items = [];
    const today = new Date();
    const base = new Date(today.getFullYear(), today.getMonth(), 1);
    const mkDate = (monthOffset, day) => {
      const d = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
      const maxD = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      d.setDate(Math.min(day, maxD));
      return toISODate(d);
    };
    const push = (offset, day, category, item, amount, memo = "") => {
      items.push({ id: generateId(), date: mkDate(offset, day), category, item, amount, memo });
    };

    // 過去5か月分（直近6か月推移グラフ用）
    push(-5, 3, "veg", "スーパーまとめ買い（野菜）", 4800);
    push(-5, 7, "meat", "精肉店 鶏肉・豚肉", 5600);
    push(-5, 11, "staple", "お米 5kg・食パン", 4200);
    push(-5, 15, "dairy", "牛乳・ヨーグルト・卵", 3400);
    push(-5, 18, "bento", "コンビニ弁当・惣菜", 4600);
    push(-5, 22, "dining", "友人とラーメン・カフェ", 5200);
    push(-5, 26, "snack", "コーヒー・お菓子類", 2800);
    push(-5, 28, "seasoning", "醤油・オイル等補充", 1800);

    push(-4, 2, "veg", "八百屋・スーパー野菜", 5100);
    push(-4, 6, "meat", "牛肉・魚パック", 6400);
    push(-4, 10, "dining", "外食ディナー・ランチ", 8900, "飲み会含む");
    push(-4, 14, "bento", "デパ地下惣菜・弁当", 5800);
    push(-4, 18, "staple", "パスタ・パン", 3500);
    push(-4, 21, "dairy", "チーズ・牛乳・卵", 3100);
    push(-4, 25, "snack", "炭酸水・アイス・菓子", 4000);

    push(-3, 4, "veg", "野菜セット", 4600);
    push(-3, 9, "meat", "鶏・豚・サケ切り身", 6200);
    push(-3, 13, "staple", "お米・うどん", 4500);
    push(-3, 17, "dairy", "卵・牛乳・豆腐", 3200);
    push(-3, 20, "seasoning", "味噌・めんつゆ・冷凍品", 3400);
    push(-3, 23, "bento", "スーパー惣菜", 4100);
    push(-3, 27, "dining", "カフェ・定食屋", 4800);
    push(-3, 29, "snack", "お菓子・飲料", 3100);

    push(-2, 3, "veg", "スーパー野菜・果物", 5400);
    push(-2, 7, "meat", "肉・魚まとめ買い", 6800);
    push(-2, 12, "dining", "外食・カフェ利用", 9400, "外食が多めだった月");
    push(-2, 15, "bento", "コンビニ弁当", 5900);
    push(-2, 19, "staple", "パン・ラーメン袋麺", 3600);
    push(-2, 23, "dairy", "牛乳・卵・バター", 2900);
    push(-2, 26, "snack", "スイーツ・ドリンク", 4200);

    push(-1, 2, "veg", "キャベツ・トマト・果物", 4500);
    push(-1, 6, "meat", "鶏むね肉・ひき肉・鯖", 5900);
    push(-1, 11, "staple", "無洗米・パン", 4100);
    push(-1, 14, "dairy", "卵・牛乳・ヨーグルト", 3100);
    push(-1, 18, "seasoning", "カレー・パスタソース", 2900);
    push(-1, 21, "bento", "スーパー半額惣菜", 3500);
    push(-1, 24, "dining", "ランチ定食・コーヒー", 4900);
    push(-1, 27, "snack", "お茶・お菓子", 2600);

    // 今月分（合計 ¥36,240 → デフォルト予算 ¥35,000 を ¥1,240 超過してアラートを即確認可能）
    push(0, 1, "staple", "無洗米 5kg・食パン", 3280, "月初まとめ買い");
    push(0, 2, "veg", "フレッシュ市場 野菜一式", 2140, "にんじん・玉ねぎ・小松菜");
    push(0, 3, "dairy", "牛乳2本・卵・ヨーグルト", 1480);
    push(0, 4, "meat", "鶏もも肉・豚バラ・鮭", 2960);
    push(0, 6, "bento", "コンビニ弁当・サラダ", 920, "残業の日");
    push(0, 7, "dining", "駅前のラーメン屋", 1180);
    push(0, 8, "snack", "コーヒー・チョコ・お茶", 1040);
    push(0, 9, "seasoning", "醤油・めんつゆ・オリーブ油", 1680);
    push(0, 10, "veg", "りんご・バナナ・トマト", 1560);
    push(0, 12, "meat", "牛こま・ひき肉パック", 2850);
    push(0, 13, "dining", "カフェランチ＆ラテ", 1980);
    push(0, 14, "bento", "スーパーお惣菜・唐揚げ", 1420);
    push(0, 15, "dairy", "チーズ・卵・豆乳", 1290);
    push(0, 16, "staple", "うどん・パスタ・パン", 1460);
    push(0, 17, "snack", "炭酸水箱買い・お菓子", 2240);
    push(0, 18, "dining", "友人と定食屋", 2680, "外食");
    push(0, 19, "meat", "刺身・豚ロース", 2640);
    push(0, 20, "veg", "鍋用野菜セット・きのこ", 1890);
    push(0, 21, "bento", "お弁当・おにぎり", 1550);

    return items;
  }

  function sanitizeRecord(raw) {
    if (!raw || typeof raw !== "object") return null;
    const date = typeof raw.date === "string" && DATE_RE.test(raw.date) ? raw.date : null;
    const amount = Math.round(Number(raw.amount));
    const item = typeof raw.item === "string" ? raw.item.trim() : "";
    if (!date || !item || !Number.isFinite(amount) || amount <= 0) return null;
    return {
      id: typeof raw.id === "string" && raw.id.trim() ? raw.id : generateId(),
      date,
      category: CATEGORY_MAP[raw.category] ? raw.category : "seasoning",
      item,
      amount,
      memo: typeof raw.memo === "string" ? raw.memo.trim() : "",
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.records)) {
          const budget = Math.round(Number(parsed.budget));
          state.budget = Number.isFinite(budget) && budget >= 1000 ? budget : 35000;
          state.alertThreshold = [70, 80, 90].includes(Number(parsed.alertThreshold))
            ? Number(parsed.alertThreshold)
            : 80;
          state.isPro = Boolean(parsed.isPro);
          state.records = parsed.records.map(sanitizeRecord).filter(Boolean);
          return;
        }
      }
    } catch (err) {
      console.warn("localStorageの読み込みに失敗しました:", err);
    }
    state.records = buildSampleData();
    saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          budget: state.budget,
          alertThreshold: state.alertThreshold,
          isPro: state.isPro,
          records: state.records,
        })
      );
      return true;
    } catch (err) {
      console.warn("localStorageへの保存に失敗しました:", err);
      showToast("データの保存に失敗しました（ブラウザ容量上限などの可能性があります）", "warn");
      return false;
    }
  }

  /* =========================================================
     3. 集計ヘルパー
     ========================================================= */
  function getRecordsForMonth(ym) {
    return state.records.filter((r) => typeof r.date === "string" && r.date.startsWith(ym));
  }

  function sumAmount(list) {
    return list.reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
  }

  function groupByCategory(list) {
    const totals = {};
    CATEGORIES.forEach((c) => {
      totals[c.id] = 0;
    });
    list.forEach((r) => {
      const key = CATEGORY_MAP[r.category] ? r.category : "seasoning";
      totals[key] += Number(r.amount) || 0;
    });
    return totals;
  }

  function getElapsedDaysForMonth(ym) {
    const today = new Date();
    const currentYM = toYearMonth(today);
    const daysInMonth = getDaysInMonth(ym);
    if (ym === currentYM) return Math.max(1, today.getDate());
    if (ym < currentYM) return daysInMonth;
    return 1;
  }

  /* =========================================================
     4. UIレンダリング
     ========================================================= */
  const $ = (id) => document.getElementById(id);

  function setPlan(isPro, message, variant = "default") {
    if (!isPro) cancelPendingScan();
    state.isPro = Boolean(isPro);
    saveState();
    renderAll();
    if (message) showToast(message, variant);
  }

  function populateCategorySelects() {
    const modalSelect = $("record-category");
    const filterSelect = $("filter-category");
    modalSelect.innerHTML = CATEGORIES.map(
      (c) => `<option value="${c.id}">${c.icon} ${escapeHtml(c.name)}</option>`
    ).join("");
    filterSelect.innerHTML =
      `<option value="all">すべての食品カテゴリ</option>` +
      CATEGORIES.map(
        (c) => `<option value="${c.id}">${c.icon} ${escapeHtml(c.name)}</option>`
      ).join("");
  }

  function renderAll() {
    $("current-month-label").textContent = formatMonthJP(state.selectedMonth);
    $("history-month-title").textContent = formatMonthJP(state.selectedMonth);
    renderPlanStatus();
    renderDashboard();
    renderHistory();
    renderReceiptSection();
    renderInsights();
    renderSettings();
  }

  function renderPlanStatus() {
    const pill = $("plan-status-btn");
    const text = $("plan-status-text");
    if (state.isPro) {
      pill.classList.remove("plan-free");
      pill.classList.add("plan-pro");
      text.textContent = "プラス（デモ中）";
    } else {
      pill.classList.remove("plan-pro");
      pill.classList.add("plan-free");
      text.textContent = "無料プラン";
    }
  }

  function renderDashboard() {
    const monthRecords = getRecordsForMonth(state.selectedMonth);
    const total = sumAmount(monthRecords);
    const prevMonthYM = shiftMonth(state.selectedMonth, -1);
    const prevTotal = sumAmount(getRecordsForMonth(prevMonthYM));
    const remaining = state.budget - total;
    const ratio = state.budget > 0 ? (total / state.budget) * 100 : 0;

    // Alert Banner
    const banner = $("budget-alert-banner");
    const alertIcon = $("alert-icon");
    const alertTitle = $("alert-title");
    const alertMsg = $("alert-message");
    const catTotals = groupByCategory(monthRecords);
    const topCatEntry = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];
    const topCatText =
      topCatEntry && topCatEntry[1] > 0
        ? `今月いちばん多い支出は「${CATEGORY_MAP[topCatEntry[0]].name}」（${formatYen(topCatEntry[1])}）です。`
        : "";

    banner.classList.remove("is-warn", "is-danger");
    if (ratio >= 100) {
      banner.hidden = false;
      banner.classList.add("is-danger");
      alertIcon.textContent = "⚠️";
      alertTitle.textContent = `${formatMonthJP(state.selectedMonth)}の予算を ${formatYen(Math.abs(remaining))} 超過しています`;
      alertMsg.textContent = `設定予算 ${formatYen(state.budget)} に対して ${ratio.toFixed(1)}% 使用中です。${topCatText}`;
    } else if (ratio >= state.alertThreshold) {
      banner.hidden = false;
      banner.classList.add("is-warn");
      alertIcon.textContent = "🔔";
      alertTitle.textContent = `予算の ${ratio.toFixed(0)}% に到達しています（残り ${formatYen(remaining)}）`;
      alertMsg.textContent = `事前アラートライン（${state.alertThreshold}%）を超えました。${topCatText}`;
    } else {
      banner.hidden = true;
    }

    // KPIs
    $("kpi-total").textContent = formatYen(total);
    if (prevTotal > 0) {
      const diff = total - prevTotal;
      const sign = diff > 0 ? "+" : "";
      $("kpi-mom").textContent = `先月比 ${sign}${formatYen(diff)}`;
    } else {
      $("kpi-mom").textContent = "先月の記録なし";
    }

    const budgetCard = $("kpi-budget-card");
    budgetCard.classList.remove("is-ok", "is-warn", "is-danger");
    if (remaining < 0) {
      $("kpi-remaining-label").textContent = "予算超過額";
      $("kpi-remaining").textContent = "+" + formatYen(Math.abs(remaining));
      budgetCard.classList.add("is-danger");
    } else if (ratio >= state.alertThreshold) {
      $("kpi-remaining-label").textContent = "予算の残り";
      $("kpi-remaining").textContent = formatYen(remaining);
      budgetCard.classList.add("is-warn");
    } else {
      $("kpi-remaining-label").textContent = "予算の残り";
      $("kpi-remaining").textContent = formatYen(remaining);
      budgetCard.classList.add("is-ok");
    }
    $("kpi-budget-ratio").textContent = `予算 ${formatYen(state.budget)} 中 ${ratio.toFixed(1)}%`;

    const elapsedDays = getElapsedDaysForMonth(state.selectedMonth);
    const totalDays = getDaysInMonth(state.selectedMonth);
    const dailyAvg = monthRecords.length > 0 ? total / elapsedDays : 0;
    const isCurrentMonth = state.selectedMonth === toYearMonth(new Date());
    $("kpi-daily-avg").textContent = formatYen(dailyAvg);
    $("kpi-projection").textContent = isCurrentMonth
      ? `月末着地予測 ${formatYen(dailyAvg * totalDays)}`
      : `${totalDays}日間の平均`;

    $("kpi-count").textContent = `${monthRecords.length}件`;
    $("kpi-top-cat").textContent =
      topCatEntry && topCatEntry[1] > 0
        ? `最多: ${CATEGORY_MAP[topCatEntry[0]].name}`
        : "記録なし";

    // Budget Meter
    const fill = $("budget-progress-fill");
    const track = $("budget-progress-track");
    const clampedPct = Math.min(100, Math.max(0, ratio));
    fill.style.width = `${clampedPct}%`;
    fill.classList.remove("is-warn", "is-danger");
    if (ratio >= 100) fill.classList.add("is-danger");
    else if (ratio >= state.alertThreshold) fill.classList.add("is-warn");
    track.setAttribute("aria-valuenow", String(Math.round(ratio)));

    $("budget-threshold-marker").style.left = `${state.alertThreshold}%`;
    $("progress-spent-text").textContent = `支出: ${formatYen(total)} (${ratio.toFixed(1)}%)`;
    $("progress-threshold-text").textContent = `アラート通知: ${state.alertThreshold}%`;
    $("progress-budget-text").textContent = `予算: ${formatYen(state.budget)}`;

    renderMonthlyBarChart();
    renderCategoryDonutChart(catTotals, total);
    renderRecentList(monthRecords);
  }

  function renderMonthlyBarChart() {
    const svg = $("monthly-bar-chart");
    const tooltip = $("monthly-tooltip");
    tooltip.hidden = true;

    const months = [];
    for (let i = -5; i <= 0; i++) {
      const ym = shiftMonth(state.selectedMonth, i);
      months.push({ ym, total: sumAmount(getRecordsForMonth(ym)) });
    }

    const W = 660;
    const H = 260;
    const padL = 62;
    const padR = 96;
    const padT = 26;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxVal = Math.max(state.budget, ...months.map((m) => m.total), 10000);
    const niceMax = Math.ceil((maxVal * 1.15) / 5000) * 5000;
    const yFor = (val) => padT + plotH - (val / niceMax) * plotH;

    const parts = [];
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const val = (niceMax / steps) * i;
      const y = yFor(val);
      parts.push(
        `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#EAE5DC" stroke-width="1"/>`
      );
      parts.push(
        `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#7C8780">${formatYen(val)}</text>`
      );
    }

    const slotW = plotW / months.length;
    const barW = Math.min(48, slotW * 0.56);

    months.forEach((m, idx) => {
      const cx = padL + slotW * idx + slotW / 2;
      const x = cx - barW / 2;
      const y = yFor(m.total);
      const h = Math.max(2, padT + plotH - y);
      const isOver = m.total > state.budget;
      const isSelected = m.ym === state.selectedMonth;
      const barFill = isOver ? "#E07A5F" : "#2E7D5B";

      if (isSelected) {
        parts.push(
          `<rect x="${cx - slotW * 0.42}" y="${padT - 8}" width="${slotW * 0.84}" height="${plotH + 38}" rx="8" fill="#F4F1EA" opacity="0.75"/>`
        );
      }

      parts.push(
        `<rect class="bar-hit" data-ym="${m.ym}" data-total="${m.total}" x="${x}" y="${y}" width="${barW}" height="${h}" rx="6" fill="${barFill}" tabindex="0" role="button" aria-label="${formatMonthJP(m.ym)} ${formatYen(m.total)}"/>`
      );

      if (m.total > 0) {
        parts.push(
          `<text x="${cx}" y="${Math.max(14, y - 6)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${isOver ? "#B53D24" : "#1F2924"}">${(m.total / 1000).toFixed(1)}k</text>`
        );
      }

      parts.push(
        `<text x="${cx}" y="${H - 16}" text-anchor="middle" font-size="12" font-weight="${isSelected ? "800" : "600"}" fill="${isSelected ? "#1F2924" : "#5C6861"}">${formatMonthShort(m.ym)}</text>`
      );
    });

    const budgetY = yFor(state.budget);
    parts.push(
      `<line x1="${padL}" y1="${budgetY}" x2="${W - padR}" y2="${budgetY}" stroke="#4A5550" stroke-width="1.8" stroke-dasharray="6 4"/>`
    );
    parts.push(
      `<rect x="${W - padR + 6}" y="${Math.max(4, budgetY - 10)}" width="86" height="20" rx="5" fill="#1F2924"/>`
    );
    parts.push(
      `<text x="${W - padR + 49}" y="${Math.max(18, budgetY + 4)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">予算 ${formatYen(state.budget)}</text>`
    );

    svg.innerHTML = parts.join("");

    const wrap = $("monthly-chart-wrap");
    svg.querySelectorAll(".bar-hit").forEach((el) => {
      const showTip = () => {
        const ym = el.getAttribute("data-ym");
        const val = Number(el.getAttribute("data-total"));
        const diff = val - state.budget;
        const status = diff > 0 ? `予算 +${formatYen(diff)} 超過` : `予算まで残り ${formatYen(-diff)}`;
        tooltip.innerHTML = `<strong>${formatMonthJP(ym)}</strong><br>${formatYen(val)}<br><span style="color:${diff > 0 ? "#ffb3a1" : "#a8f0cf"}">${status}</span>`;
        tooltip.hidden = false;
        const wrapRect = wrap.getBoundingClientRect();
        const barRect = el.getBoundingClientRect();
        tooltip.style.left = `${barRect.left - wrapRect.left + barRect.width / 2}px`;
        tooltip.style.top = `${barRect.top - wrapRect.top}px`;
      };
      const hideTip = () => {
        tooltip.hidden = true;
      };
      el.addEventListener("pointerenter", showTip);
      el.addEventListener("focus", showTip);
      el.addEventListener("pointerleave", hideTip);
      el.addEventListener("blur", hideTip);
      el.addEventListener("click", () => {
        state.selectedMonth = el.getAttribute("data-ym");
        tooltip.hidden = true;
        renderAll();
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      });
    });
  }

  function renderCategoryDonutChart(catTotals, total) {
    const svg = $("category-donut-chart");
    const legend = $("category-legend");
    const tooltip = $("donut-tooltip");
    tooltip.hidden = true;

    const cx = 120;
    const cy = 120;
    const r = 82;
    const strokeW = 30;
    const circumference = 2 * Math.PI * r;

    const sorted = CATEGORIES.map((c) => ({ ...c, amount: catTotals[c.id] || 0 }))
      .filter((c) => c.amount > 0)
      .sort((a, b) => b.amount - a.amount);

    if (total <= 0 || sorted.length === 0) {
      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#EAE5DC" stroke-width="${strokeW}"/>
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" font-weight="700" fill="#7C8780">記録なし</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="#7C8780">¥0</text>
      `;
      legend.innerHTML = `<li class="legend-row" style="cursor:default;color:var(--text-muted)">今月の記録を追加すると内訳が表示されます</li>`;
      return;
    }

    let offset = 0;
    const slices = sorted.map((c) => {
      const pct = c.amount / total;
      const dashLen = pct * circumference;
      const slice = `<circle class="donut-slice" data-cat="${c.id}" data-name="${escapeHtml(c.name)}" data-amount="${c.amount}" data-pct="${(pct * 100).toFixed(1)}" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c.color}" stroke-width="${strokeW}" stroke-dasharray="${dashLen} ${circumference - dashLen}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" tabindex="0" role="button" aria-label="${escapeHtml(c.name)} ${formatYen(c.amount)} ${(pct * 100).toFixed(1)}%"/>`;
      offset += dashLen;
      return slice;
    });

    svg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#F4F1EA" stroke-width="${strokeW}"/>
      ${slices.join("")}
      <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5C6861">今月の合計</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="20" font-weight="800" fill="#1F2924">${formatYen(total)}</text>
    `;

    legend.innerHTML = sorted
      .map((c) => {
        const pct = ((c.amount / total) * 100).toFixed(1);
        return `
        <li class="legend-row" data-cat="${c.id}" tabindex="0" role="button" title="${escapeHtml(c.name)}で記録を絞り込み">
          <span class="legend-color" style="background:${c.color}"></span>
          <span class="legend-name">${c.icon} ${escapeHtml(c.name)}</span>
          <span class="legend-val">${formatYen(c.amount)}<span class="legend-pct">${pct}%</span></span>
        </li>`;
      })
      .join("");

    const wrap = svg.parentElement;
    const goFilter = (catId) => {
      state.filters.category = catId;
      $("filter-category").value = catId;
      switchTab("history");
    };

    svg.querySelectorAll(".donut-slice").forEach((el) => {
      const showTip = (e) => {
        const name = el.getAttribute("data-name");
        const amt = Number(el.getAttribute("data-amount"));
        const pct = el.getAttribute("data-pct");
        tooltip.innerHTML = `<strong>${escapeHtml(name)}</strong><br>${formatYen(amt)} (${pct}%)`;
        tooltip.hidden = false;
        if (e && typeof e.clientX === "number" && e.clientX > 0) {
          const rect = wrap.getBoundingClientRect();
          tooltip.style.left = `${e.clientX - rect.left}px`;
          tooltip.style.top = `${e.clientY - rect.top}px`;
        } else {
          tooltip.style.left = "50%";
          tooltip.style.top = "18%";
        }
      };
      const hideTip = () => {
        tooltip.hidden = true;
      };
      el.addEventListener("pointermove", showTip);
      el.addEventListener("focus", () => showTip(null));
      el.addEventListener("pointerleave", hideTip);
      el.addEventListener("blur", hideTip);
      el.addEventListener("click", () => goFilter(el.getAttribute("data-cat")));
    });

    legend.querySelectorAll(".legend-row").forEach((row) => {
      const catId = row.getAttribute("data-cat");
      if (!catId) return;
      row.addEventListener("click", () => goFilter(catId));
      row.addEventListener("pointerenter", () => {
        const slice = svg.querySelector(`.donut-slice[data-cat="${catId}"]`);
        if (slice) slice.classList.add("is-hovered");
      });
      row.addEventListener("pointerleave", () => {
        const slice = svg.querySelector(`.donut-slice[data-cat="${catId}"]`);
        if (slice) slice.classList.remove("is-hovered");
      });
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goFilter(catId);
        }
      });
    });
  }

  function renderRecentList(monthRecords) {
    const listEl = $("recent-list");
    const recent = [...monthRecords].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    if (recent.length === 0) {
      listEl.innerHTML = `<li class="empty-state" style="padding:20px 8px">まだこの月の記録がありません。「記録する」から追加してみましょう。</li>`;
      return;
    }
    listEl.innerHTML = recent
      .map((r) => {
        const cat = CATEGORY_MAP[r.category] || CATEGORY_MAP.seasoning;
        const shortDate = r.date.slice(5).replace("-", "/");
        return `
        <li class="recent-item">
          <div class="recent-cat-icon" style="background:${cat.soft}">${cat.icon}</div>
          <div class="recent-info">
            <p class="recent-title">${escapeHtml(r.item)}</p>
            <p class="recent-meta">${escapeHtml(shortDate)} ・ ${escapeHtml(cat.name)}</p>
          </div>
          <span class="recent-amount">${formatYen(r.amount)}</span>
        </li>`;
      })
      .join("");
  }

  function renderHistory() {
    let list = getRecordsForMonth(state.selectedMonth);
    const { search, category, sort } = state.filters;

    if (category && category !== "all") {
      list = list.filter((r) => r.category === category);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (r) =>
          (r.item || "").toLowerCase().includes(q) ||
          (r.memo || "").toLowerCase().includes(q) ||
          (CATEGORY_MAP[r.category]?.name || "").toLowerCase().includes(q)
      );
    }

    list = [...list].sort((a, b) => {
      if (sort === "date-asc") return a.date.localeCompare(b.date);
      if (sort === "amount-desc") return Number(b.amount) - Number(a.amount);
      if (sort === "amount-asc") return Number(a.amount) - Number(b.amount);
      return b.date.localeCompare(a.date);
    });

    $("history-summary-text").textContent = `${list.length}件・合計 ${formatYen(sumAmount(list))}`;
    const tbody = $("records-table-body");
    const empty = $("records-empty-state");

    if (list.length === 0) {
      tbody.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    tbody.innerHTML = list
      .map((r) => {
        const cat = CATEGORY_MAP[r.category] || CATEGORY_MAP.seasoning;
        return `
        <tr>
          <td style="white-space:nowrap;font-variant-numeric:tabular-nums;">${escapeHtml(r.date)}</td>
          <td>
            <span class="cat-badge" style="background:${cat.soft};color:${cat.color}">
              ${cat.icon} ${escapeHtml(cat.name)}
            </span>
          </td>
          <td>
            <strong>${escapeHtml(r.item)}</strong>
            ${r.memo ? `<span class="item-memo">${escapeHtml(r.memo)}</span>` : ""}
          </td>
          <td class="text-right amount-cell">${formatYen(r.amount)}</td>
          <td class="text-right">
            <span class="row-actions">
              <button type="button" class="icon-btn" data-edit-id="${escapeHtml(r.id)}" aria-label="${escapeHtml(r.item)}を編集" title="編集">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button type="button" class="icon-btn danger" data-delete-id="${escapeHtml(r.id)}" aria-label="${escapeHtml(r.item)}を削除" title="削除">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
              </button>
            </span>
          </td>
        </tr>`;
      })
      .join("");
  }

  function renderReceiptSection() {
    $("receipt-pro-gate").hidden = state.isPro;
    $("receipt-scanner-workspace").hidden = !state.isPro;
  }

  function renderInsights() {
    const monthRecords = getRecordsForMonth(state.selectedMonth);
    const total = sumAmount(monthRecords);
    const elapsed = getElapsedDaysForMonth(state.selectedMonth);
    const daysInMonth = getDaysInMonth(state.selectedMonth);
    const remainingDays = Math.max(0, daysInMonth - elapsed);
    const idealPace = (state.budget / daysInMonth) * elapsed;
    const projected = monthRecords.length > 0 ? (total / elapsed) * daysInMonth : 0;
    const remainingBudget = state.budget - total;
    const recommendedDaily = remainingDays > 0 ? Math.max(0, remainingBudget / remainingDays) : 0;

    $("pace-metrics").innerHTML = `
      <div class="pace-row"><span>経過日数</span><strong>${elapsed} / ${daysInMonth}日</strong></div>
      <div class="pace-row"><span>本日時点の目安予算</span><strong>${formatYen(idealPace)}</strong></div>
      <div class="pace-row"><span>月末の着地見込み</span><strong style="color:${projected > state.budget ? "var(--danger)" : "var(--primary)"}">${formatYen(projected)}</strong></div>
      <div class="pace-row"><span>残りの日数で使える1日上限</span><strong>${remainingDays > 0 ? formatYen(recommendedDaily) : "今月終了"}</strong></div>
    `;

    // Coach advice (PRO)
    const coachEl = $("coach-advice-area");
    if (!state.isPro) {
      coachEl.innerHTML = `
        <div class="coach-locked">
          <p>プラスプランでは、食品別の偏りや外食・惣菜の割合から、あなたに合った具体的な節約アドバイスを自動生成します。</p>
          <button type="button" class="btn btn-pro btn-sm" id="unlock-pro-from-insights-btn">プラスプランを試す（デモ）</button>
        </div>`;
      const btn = $("unlock-pro-from-insights-btn");
      if (btn) {
        btn.addEventListener("click", () =>
          openUpgradeModal("AI食費アドバイスはプラスプランの機能です。")
        );
      }
    } else {
      const catTotals = groupByCategory(monthRecords);
      const tips = [];
      const convTotal = (catTotals.bento || 0) + (catTotals.dining || 0);
      if (total > 0) {
        if (convTotal / total >= 0.25) {
          tips.push({
            title: "外食・惣菜の割合が高めです",
            body: `合計 ${formatYen(convTotal)}（全体の ${((convTotal / total) * 100).toFixed(0)}%）を占めています。週に2回だけ自炊や作り置きに切り替えると、月あたり約 ¥3,000〜¥5,000 の節約が見込めます。`,
          });
        }
        if ((catTotals.snack || 0) >= 3000) {
          tips.push({
            title: "飲み物・お菓子のちょい買いを見直し",
            body: `${formatYen(catTotals.snack)} の支出があります。マイボトルやスーパーのまとめ買いを活用すると無理なく抑えられます。`,
          });
        }
        if (projected > state.budget) {
          tips.push({
            title: "予算オーバーの軌道です",
            body: `このペースだと予算を ${formatYen(projected - state.budget)} 上回る予測です。今月後半は冷凍庫・冷蔵庫の在庫消費デーを作ってみましょう。`,
          });
        } else {
          tips.push({
            title: "とても良いペースで管理できています",
            body: `予算 ${formatYen(state.budget)} の範囲内に収まる見込みです。余った予算を少し贅沢な食材や来月の予備費に回すのもおすすめです。`,
          });
        }
      } else {
        tips.push({
          title: "まずは1週間分を記録してみましょう",
          body: "データがたまると、支出のクセや節約ポイントが自動的に表示されます。",
        });
      }
      coachEl.innerHTML = `<ul class="coach-list">${tips
        .map((t) => `<li class="coach-tip"><strong>${escapeHtml(t.title)}</strong>${escapeHtml(t.body)}</li>`)
        .join("")}</ul>`;
    }

    // Category MoM comparison
    const currCats = groupByCategory(monthRecords);
    const prevCats = groupByCategory(getRecordsForMonth(shiftMonth(state.selectedMonth, -1)));
    const maxCatVal = Math.max(...CATEGORIES.map((c) => currCats[c.id]), 1000);

    $("category-comparison-list").innerHTML = CATEGORIES.map((c) => ({
      ...c,
      curr: currCats[c.id],
      prev: prevCats[c.id],
    }))
      .sort((a, b) => b.curr - a.curr)
      .map((c) => {
        const diff = c.curr - c.prev;
        const pctWidth = Math.min(100, (c.curr / maxCatVal) * 100);
        const cls = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
        const diffLabel = diff === 0 ? "±¥0" : `${diff > 0 ? "+" : ""}${formatYen(diff)}`;
        return `
        <div class="comp-row">
          <div><strong>${c.icon} ${escapeHtml(c.name)}</strong></div>
          <div class="comp-bar-track"><div class="comp-bar-fill" style="width:${pctWidth}%;background:${c.color}"></div></div>
          <div class="comp-values">
            <strong>${formatYen(c.curr)}</strong>
            <span class="comp-diff ${cls}">${diffLabel}</span>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderSettings() {
    $("setting-budget").value = state.budget;
    $("setting-threshold").value = String(state.alertThreshold);

    document.querySelectorAll(".preset-chip").forEach((chip) => {
      const val = Number(chip.getAttribute("data-budget"));
      chip.classList.toggle("is-selected", val === state.budget);
    });

    const freeBtn = $("select-free-plan-btn");
    const proBtn = $("select-pro-plan-btn");
    if (state.isPro) {
      freeBtn.textContent = "無料プランに切り替える";
      freeBtn.disabled = false;
      proBtn.textContent = "プラスプラン利用中（デモ）";
      proBtn.disabled = true;
    } else {
      freeBtn.textContent = "現在のプラン";
      freeBtn.disabled = true;
      proBtn.textContent = "プラスプランを試す（デモ）";
      proBtn.disabled = false;
    }

    const shareBox = $("family-share-box");
    if (state.isPro) {
      shareBox.innerHTML = `
        <p style="margin:0;font-size:0.84rem;color:var(--primary);font-weight:700;">✓ 共有リンクを発行できます（デモ表示）</p>
        <div class="invite-row">
          <input type="text" class="input input-sm" value="${INVITE_URL}" readonly aria-label="招待リンク">
          <button type="button" class="btn btn-outline btn-sm" id="copy-invite-btn">コピー</button>
        </div>`;
    } else {
      shareBox.innerHTML = `
        <div class="coach-locked" style="margin-top:0;">
          <p>プラスプランで家族やパートナーに共有リンクを送って、共同で記録できます。</p>
          <button type="button" class="btn btn-pro btn-sm" id="unlock-pro-from-share-btn">プラスプランで試す</button>
        </div>`;
    }
  }

  function copyTextWithFallback(text, inputEl) {
    const fallbackCopy = () => {
      try {
        if (inputEl) {
          inputEl.focus();
          inputEl.select();
          inputEl.setSelectionRange(0, inputEl.value.length);
        }
        const ok = typeof document.execCommand === "function" && document.execCommand("copy");
        if (ok) {
          showToast("デモ用招待リンクをコピーしました", "success");
        } else {
          showToast("リンクを選択してコピーしてください", "warn");
        }
      } catch (_) {
        showToast("リンクを選択してコピーしてください", "warn");
      }
    };

    if (
      window.isSecureContext &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("デモ用招待リンクをコピーしました", "success"))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  /* =========================================================
     5. タブ・モーダル・トースト
     ========================================================= */
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${tabName}`;
    });
    if (tabName === "history") renderHistory();
    if (tabName === "insights") renderInsights();
    if (tabName === "receipt") renderReceiptSection();
    if (tabName === "settings") renderSettings();
  }

  function showToast(message, variant = "default") {
    const container = $("toast-container");
    if (!container) return;
    while (container.children.length >= MAX_TOASTS) {
      container.firstElementChild.remove();
    }
    const toast = document.createElement("div");
    toast.className = "toast" + (variant !== "default" ? ` is-${variant}` : "");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3600);
  }

  function triggerBudgetNotificationIfNeeded(targetMonth, prevTotal, newTotal) {
    if (!(state.budget > 0)) return;
    const prevRatio = (prevTotal / state.budget) * 100;
    const newRatio = (newTotal / state.budget) * 100;

    if (prevRatio < 100 && newRatio >= 100) {
      const over = newTotal - state.budget;
      const msg = `⚠️ ${formatMonthJP(targetMonth)}の予算を ${formatYen(over)} 超過しました！`;
      showToast(msg, "danger");
      sendBrowserNotification("しょくひノート：予算超過アラート", msg);
    } else if (prevRatio < state.alertThreshold && newRatio >= state.alertThreshold) {
      const msg = `🔔 ${formatMonthJP(targetMonth)}の予算が ${newRatio.toFixed(0)}% に到達しました`;
      showToast(msg, "warn");
      sendBrowserNotification("しょくひノート：予算アラート", msg);
    }
  }

  function sendBrowserNotification(title, body) {
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(title, { body });
      } catch (_) {
        // 一部環境で new Notification が制限される場合がある
      }
    }
  }

  function openRecordModal(editId = null) {
    const modal = $("record-modal");
    const form = $("record-form");
    form.reset();

    if (editId) {
      const target = state.records.find((r) => r.id === editId);
      if (!target) return;
      $("record-modal-title").textContent = "記録を編集する";
      $("save-record-btn").textContent = "変更を保存";
      $("record-id").value = target.id;
      $("record-date").value = target.date;
      $("record-amount").value = target.amount;
      $("record-category").value = target.category;
      $("record-item").value = target.item;
      $("record-memo").value = target.memo || "";
    } else {
      $("record-modal-title").textContent = "食費を記録する";
      $("save-record-btn").textContent = "記録を保存";
      $("record-id").value = "";
      const todayYM = toYearMonth(new Date());
      $("record-date").value =
        state.selectedMonth === todayYM ? toISODate(new Date()) : `${state.selectedMonth}-01`;
      $("record-category").value = "veg";
    }
    modal.hidden = false;
    setTimeout(() => $("record-amount").focus(), 40);
  }

  function closeRecordModal() {
    $("record-modal").hidden = true;
  }

  function openUpgradeModal(reasonText) {
    $("upgrade-reason-text").textContent =
      reasonText || "レシート自動読み取りなどの便利機能がすべて使えます。";
    $("upgrade-modal").hidden = false;
  }

  function closeUpgradeModal() {
    $("upgrade-modal").hidden = true;
  }

  function deleteRecord(id) {
    const target = state.records.find((r) => r.id === id);
    if (!target) return;
    if (!confirm(`「${target.item}（${formatYen(target.amount)}）」を削除しますか？`)) return;
    state.records = state.records.filter((r) => r.id !== id);
    saveState();
    renderAll();
    showToast("記録を削除しました");
  }

  /* =========================================================
     6. CSVエクスポート（PRO）
     ========================================================= */
  function csvFormulaSafe(val) {
    const str = String(val ?? "");
    return /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
  }

  function escapeCsvCell(val, isNumeric = false) {
    const safe = isNumeric ? String(val ?? "") : csvFormulaSafe(val);
    return `"${safe.replace(/"/g, '""')}"`;
  }

  function exportCSV() {
    if (!state.isPro) {
      openUpgradeModal("CSVエクスポートはプラスプラン限定の機能です。");
      return;
    }
    const list = getRecordsForMonth(state.selectedMonth).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
    if (list.length === 0) {
      showToast("出力する記録がありません", "warn");
      return;
    }

    const header = ["日付", "食品カテゴリ", "品名・お店", "金額（円）", "メモ"];
    const rows = list.map((r) => [
      r.date,
      CATEGORY_MAP[r.category]?.name || "",
      r.item,
      r.amount,
      r.memo || "",
    ]);

    const csvLines = [
      header.map((cell) => escapeCsvCell(cell, false)).join(","),
      ...rows.map((row) =>
        row.map((cell, colIdx) => escapeCsvCell(cell, colIdx === 3)).join(",")
      ),
    ];
    const csvContent = "\uFEFF" + csvLines.join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shokuhi_note_${state.selectedMonth}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`${formatMonthJP(state.selectedMonth)}のCSVを出力しました`, "success");
  }

  /* =========================================================
     7. レシート自動読み取り（デモOCRシミュレーション）
     ========================================================= */
  function cancelPendingScan() {
    if (scanTimerId !== null) {
      clearTimeout(scanTimerId);
      scanTimerId = null;
    }
    const loading = $("scan-loading");
    if (loading) loading.hidden = true;
  }

  function startDemoReceiptScan(sourceKeyOrFile) {
    cancelPendingScan();
    $("scan-result").hidden = true;
    $("scan-loading").hidden = false;

    const isFile = typeof sourceKeyOrFile !== "string";
    $("scan-loading-text").textContent = isFile
      ? `「${sourceKeyOrFile.name}」から品目と金額を解析しています（デモ）...`
      : "レシートの品目と金額を解析しています（デモ）...";

    scanTimerId = setTimeout(() => {
      scanTimerId = null;
      $("scan-loading").hidden = true;
      const template = isFile
        ? SAMPLE_RECEIPTS.supermarket
        : SAMPLE_RECEIPTS[sourceKeyOrFile] || SAMPLE_RECEIPTS.supermarket;

      state.pendingScanItems = template.items.map((it) => ({ ...it }));
      $("scan-store-title").textContent = isFile
        ? `読み取り結果（画像デモ）: ${template.store}`
        : `読み取り結果: ${template.store}`;
      $("scan-date-input").value =
        state.selectedMonth === toYearMonth(new Date())
          ? toISODate(new Date())
          : `${state.selectedMonth}-15`;

      renderScanItems();
      $("scan-result").hidden = false;
    }, 950);
  }

  function updateScanTotal() {
    const total = state.pendingScanItems.reduce((a, b) => a + (Number(b.amount) || 0), 0);
    $("scan-total-amount").textContent = formatYen(total);
  }

  function renderScanItems() {
    const container = $("scan-items-list");
    if (state.pendingScanItems.length === 0) {
      container.innerHTML = `<p class="empty-state" style="padding:16px">品目がありません。別のサンプルまたは画像を選択してください。</p>`;
      $("scan-total-amount").textContent = formatYen(0);
      return;
    }
    container.innerHTML = state.pendingScanItems
      .map(
        (it, idx) => `
      <div class="scan-item-row" data-scan-idx="${idx}">
        <input type="text" class="input input-sm scan-name" value="${escapeHtml(it.item)}" aria-label="品名">
        <select class="select input-sm scan-cat" aria-label="カテゴリ">
          ${CATEGORIES.map(
            (c) => `<option value="${c.id}" ${c.id === it.category ? "selected" : ""}>${c.icon} ${escapeHtml(c.name)}</option>`
          ).join("")}
        </select>
        <input type="number" class="input input-sm scan-amt" value="${Number(it.amount) || 0}" min="1" aria-label="金額">
        <button type="button" class="icon-btn danger scan-remove" aria-label="行を削除">×</button>
      </div>`
      )
      .join("");

    updateScanTotal();
  }

  function commitScannedItems() {
    const rawDate = $("scan-date-input").value;
    const dateVal = DATE_RE.test(rawDate) ? rawDate : toISODate(new Date());
    const valid = state.pendingScanItems.filter(
      (it) => it.item.trim() && Number.isFinite(Number(it.amount)) && Number(it.amount) > 0
    );
    if (valid.length === 0) {
      showToast("記録できる品目がありません", "warn");
      return;
    }

    const ym = dateVal.slice(0, 7);
    const prevTotal = sumAmount(getRecordsForMonth(ym));

    valid.forEach((it) => {
      state.records.push({
        id: generateId(),
        date: dateVal,
        category: CATEGORY_MAP[it.category] ? it.category : "seasoning",
        item: it.item.trim(),
        amount: Math.round(Number(it.amount)),
        memo: "レシート読取（デモ）",
      });
    });

    state.selectedMonth = ym;
    saveState();
    $("scan-result").hidden = true;
    state.pendingScanItems = [];
    renderAll();

    const newTotal = sumAmount(getRecordsForMonth(ym));
    showToast(`${valid.length}件の品目をまとめて記録しました`, "success");
    triggerBudgetNotificationIfNeeded(ym, prevTotal, newTotal);
    switchTab("dashboard");
  }

  /* =========================================================
     8. イベントリスナー登録
     ========================================================= */
  function bindEvents() {
    // Month navigation
    $("prev-month-btn").addEventListener("click", () => {
      state.selectedMonth = shiftMonth(state.selectedMonth, -1);
      renderAll();
    });
    $("next-month-btn").addEventListener("click", () => {
      state.selectedMonth = shiftMonth(state.selectedMonth, 1);
      renderAll();
    });

    // Plan pill
    $("plan-status-btn").addEventListener("click", () => {
      if (state.isPro) switchTab("settings");
      else openUpgradeModal("プラスプラン（デモ）でレシート自動読み取りなどを試せます。");
    });

    // Nav tabs
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchTab(tab.getAttribute("data-tab")));
    });

    document.querySelectorAll("[data-goto-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-goto-tab")));
    });

    // Alert banner CTA
    $("alert-action-btn").addEventListener("click", () => switchTab("insights"));
    $("quick-edit-budget-btn").addEventListener("click", () => switchTab("settings"));
    $("dashboard-try-pro-btn").addEventListener("click", () => switchTab("receipt"));

    // Add record buttons
    $("open-add-modal-btn").addEventListener("click", () => openRecordModal(null));
    $("history-add-btn").addEventListener("click", () => openRecordModal(null));

    // Record modal
    $("close-record-modal-btn").addEventListener("click", closeRecordModal);
    $("cancel-record-modal-btn").addEventListener("click", closeRecordModal);
    $("record-modal").addEventListener("click", (e) => {
      if (e.target === $("record-modal")) closeRecordModal();
    });

    document.querySelectorAll(".quick-amt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("record-amount").value = btn.getAttribute("data-amt");
      });
    });

    $("record-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = $("record-id").value;
      const date = $("record-date").value;
      const amount = Math.round(Number($("record-amount").value));
      const category = CATEGORY_MAP[$("record-category").value]
        ? $("record-category").value
        : "seasoning";
      const item = $("record-item").value.trim();
      const memo = $("record-memo").value.trim();

      if (!DATE_RE.test(date) || !item || !Number.isFinite(amount) || amount <= 0) {
        showToast("必須項目を正しく入力してください", "warn");
        return;
      }

      const targetYM = date.slice(0, 7);
      const prevTotal = sumAmount(getRecordsForMonth(targetYM));

      if (id) {
        const idx = state.records.findIndex((r) => r.id === id);
        if (idx !== -1) {
          state.records[idx] = { id, date, category, item, amount, memo };
        }
        showToast("記録を更新しました", "success");
      } else {
        state.records.push({ id: generateId(), date, category, item, amount, memo });
        showToast(`${item}（${formatYen(amount)}）を記録しました`, "success");
      }

      state.selectedMonth = targetYM;
      saveState();
      closeRecordModal();
      renderAll();

      const newTotal = sumAmount(getRecordsForMonth(targetYM));
      if (!id) {
        triggerBudgetNotificationIfNeeded(targetYM, prevTotal, newTotal);
      }
    });

    // History table delegation（再描画ごとのリスナー再登録を回避）
    $("records-table-body").addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-id]");
      if (editBtn) {
        openRecordModal(editBtn.getAttribute("data-edit-id"));
        return;
      }
      const deleteBtn = e.target.closest("[data-delete-id]");
      if (deleteBtn) {
        deleteRecord(deleteBtn.getAttribute("data-delete-id"));
      }
    });

    // History filters
    $("filter-search").addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      renderHistory();
    });
    $("filter-category").addEventListener("change", (e) => {
      state.filters.category = e.target.value;
      renderHistory();
    });
    $("filter-sort").addEventListener("change", (e) => {
      state.filters.sort = e.target.value;
      renderHistory();
    });
    $("clear-filters-btn").addEventListener("click", () => {
      state.filters = { search: "", category: "all", sort: "date-desc" };
      $("filter-search").value = "";
      $("filter-category").value = "all";
      $("filter-sort").value = "date-desc";
      renderHistory();
    });
    $("export-csv-btn").addEventListener("click", exportCSV);

    // Upgrade Modal
    $("close-upgrade-modal-btn").addEventListener("click", closeUpgradeModal);
    $("cancel-upgrade-btn").addEventListener("click", closeUpgradeModal);
    $("upgrade-modal").addEventListener("click", (e) => {
      if (e.target === $("upgrade-modal")) closeUpgradeModal();
    });
    $("confirm-demo-pro-btn").addEventListener("click", () => {
      closeUpgradeModal();
      setPlan(true, "プラスプラン（デモ）を有効にしました！", "success");
    });

    // Receipt scanner
    $("unlock-pro-from-receipt-btn").addEventListener("click", () => {
      setPlan(true, "レシート自動読み取り（デモ）が使えます", "success");
    });
    $("revert-free-btn").addEventListener("click", () => {
      setPlan(false, "無料プランに戻しました");
    });

    $("select-receipt-file-btn").addEventListener("click", () => $("receipt-file-input").click());
    $("receipt-file-input").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        startDemoReceiptScan(e.target.files[0]);
        e.target.value = "";
      }
    });

    const dz = $("receipt-dropzone");
    ["dragenter", "dragover"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.remove("is-dragover");
      });
    });
    dz.addEventListener("drop", (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) startDemoReceiptScan(file);
    });

    document.querySelectorAll(".sample-receipt-btn").forEach((btn) => {
      btn.addEventListener("click", () => startDemoReceiptScan(btn.getAttribute("data-sample")));
    });

    // Receipt scan item list delegation
    const scanList = $("scan-items-list");
    scanList.addEventListener("input", (e) => {
      const row = e.target.closest(".scan-item-row");
      if (!row) return;
      const idx = Number(row.getAttribute("data-scan-idx"));
      if (!state.pendingScanItems[idx]) return;

      if (e.target.classList.contains("scan-name")) {
        state.pendingScanItems[idx].item = e.target.value;
      } else if (e.target.classList.contains("scan-amt")) {
        const val = Number(e.target.value);
        state.pendingScanItems[idx].amount = Number.isFinite(val) && val > 0 ? Math.round(val) : 0;
        updateScanTotal();
      }
    });
    scanList.addEventListener("change", (e) => {
      const row = e.target.closest(".scan-item-row");
      if (!row || !e.target.classList.contains("scan-cat")) return;
      const idx = Number(row.getAttribute("data-scan-idx"));
      if (state.pendingScanItems[idx]) {
        state.pendingScanItems[idx].category = CATEGORY_MAP[e.target.value]
          ? e.target.value
          : "seasoning";
      }
    });
    scanList.addEventListener("click", (e) => {
      const removeBtn = e.target.closest(".scan-remove");
      if (!removeBtn) return;
      const row = removeBtn.closest(".scan-item-row");
      if (!row) return;
      const idx = Number(row.getAttribute("data-scan-idx"));
      state.pendingScanItems.splice(idx, 1);
      renderScanItems();
    });

    $("cancel-scan-btn").addEventListener("click", () => {
      cancelPendingScan();
      $("scan-result").hidden = true;
      state.pendingScanItems = [];
    });
    $("commit-scan-btn").addEventListener("click", commitScannedItems);

    // Settings
    document.querySelectorAll(".preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $("setting-budget").value = chip.getAttribute("data-budget");
        document.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");
      });
    });

    $("settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const b = Math.round(Number($("setting-budget").value));
      const t = Number($("setting-threshold").value);
      if (!Number.isFinite(b) || b < 1000) {
        showToast("予算は1,000円以上で入力してください", "warn");
        return;
      }
      state.budget = b;
      state.alertThreshold = [70, 80, 90].includes(t) ? t : 80;
      saveState();
      renderAll();
      showToast(`予算を ${formatYen(b)} に保存しました`, "success");
    });

    $("browser-notify-btn").addEventListener("click", () => {
      if (!("Notification" in window)) {
        showToast("このブラウザはデスクトップ通知に対応していません", "warn");
        return;
      }
      Notification.requestPermission().then((perm) => {
        if (perm === "granted") showToast("予算超過時のブラウザ通知を有効にしました", "success");
        else showToast("ブラウザ通知は許可されませんでした", "warn");
      });
    });

    $("select-free-plan-btn").addEventListener("click", () => {
      setPlan(false, "無料プランに切り替えました");
    });
    $("select-pro-plan-btn").addEventListener("click", () => {
      setPlan(true, "プラスプラン（デモ）を有効にしました！", "success");
    });

    // Family share box delegation
    $("family-share-box").addEventListener("click", (e) => {
      if (e.target.closest("#copy-invite-btn")) {
        const inputEl = $("family-share-box").querySelector("input");
        copyTextWithFallback(INVITE_URL, inputEl);
      } else if (e.target.closest("#unlock-pro-from-share-btn")) {
        openUpgradeModal("家族・同居人との共有はプラスプランの機能です。");
      }
    });

    $("reset-sample-btn").addEventListener("click", () => {
      if (!confirm("現在の記録をサンプルデータで上書きしますか？")) return;
      state.records = buildSampleData();
      state.budget = 35000;
      state.selectedMonth = toYearMonth(new Date());
      saveState();
      renderAll();
      showToast("サンプルデータを再読込しました", "success");
    });
    $("clear-all-btn").addEventListener("click", () => {
      if (!confirm("すべての食費データを削除します。よろしいですか？")) return;
      state.records = [];
      saveState();
      renderAll();
      showToast("すべてのデータを削除しました");
    });

    // ESC closes modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeRecordModal();
        closeUpgradeModal();
      }
    });
  }

  /* =========================================================
     9. 初期化
     ========================================================= */
  function init() {
    loadState();
    populateCategorySelects();
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
