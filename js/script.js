// ===== 設定・定数 =====
const STORAGE_KEYS = {
  RECORDS: "shokuhi_note_records_v1",
  BUDGET: "shokuhi_note_budget_v1"
};

const CATEGORY_COLORS = {
  "野菜・果物": "#22c55e",
  "肉・魚": "#ef4444",
  "主食・パン": "#f59e0b",
  "乳製品・卵": "#3b82f6",
  "お菓子・飲料": "#a855f7",
  "外食・総菜": "#ec4899",
  "その他食品": "#64748b"
};

// ===== 状態 =====
let records = [];
let monthlyBudget = 30000;
let selectedMonth = getTodayMonthStr();

// ===== DOM要素 =====
const monthPicker = document.getElementById("monthPicker");
const summaryMonthTitle = document.getElementById("summaryMonthTitle");
const categoryChartNote = document.getElementById("categoryChartNote");

const totalSpentEl = document.getElementById("totalSpent");
const budgetAmountEl = document.getElementById("budgetAmount");
const remainingLabelEl = document.getElementById("remainingLabel");
const remainingAmountEl = document.getElementById("remainingAmount");
const usagePercentEl = document.getElementById("usagePercent");
const progressFillEl = document.getElementById("progressFill");

const budgetAlertEl = document.getElementById("budgetAlert");
const budgetAlertIconEl = document.getElementById("budgetAlertIcon");
const budgetAlertTitleEl = document.getElementById("budgetAlertTitle");
const budgetAlertMessageEl = document.getElementById("budgetAlertMessage");

const editBudgetBtn = document.getElementById("editBudgetBtn");
const budgetForm = document.getElementById("budgetForm");
const budgetInput = document.getElementById("budgetInput");
const cancelBudgetBtn = document.getElementById("cancelBudgetBtn");

const expenseForm = document.getElementById("expenseForm");
const dateInput = document.getElementById("dateInput");
const categoryInput = document.getElementById("categoryInput");
const itemInput = document.getElementById("itemInput");
const amountInput = document.getElementById("amountInput");

const donutChartContainer = document.getElementById("donutChartContainer");
const categoryLegend = document.getElementById("categoryLegend");
const monthlyChartContainer = document.getElementById("monthlyChartContainer");

const historyBody = document.getElementById("historyBody");
const emptyHistoryMsg = document.getElementById("emptyHistoryMsg");

const exportCsvBtn = document.getElementById("exportCsvBtn");
const loadSampleBtn = document.getElementById("loadSampleBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

const openPremiumBtn = document.getElementById("openPremiumBtn");
const premiumModal = document.getElementById("premiumModal");
const closePremiumBtn = document.getElementById("closePremiumBtn");
const demoScanBtn = document.getElementById("demoScanBtn");

const toastEl = document.getElementById("toast");

// ===== 初期化 =====
init();

function init() {
  loadData();
