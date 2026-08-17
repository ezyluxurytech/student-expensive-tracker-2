/**
 * SET - Student Expense Tracker
 * Pure Vanilla JavaScript Core Application Engine
 * No external frameworks, 100% localStorage persistence.
 */

// ==========================================
// 1. CONSTANTS & CATEGORY CONFIGURATIONS
// ==========================================

const CATEGORIES = {
  Food: {
    name: 'Food',
    label: 'Food & Dining',
    color: '#8b5cf6', // Purple
    bgLight: 'rgba(139, 92, 246, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`
  },
  Transportation: {
    name: 'Transportation',
    label: 'Transportation',
    color: '#2dd4bf', // Teal/Cyan
    bgLight: 'rgba(45, 212, 191, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`
  },
  'Data/Internet': {
    name: 'Data/Internet',
    label: 'Data & Internet',
    color: '#38bdf8', // Sky blue
    bgLight: 'rgba(56, 189, 248, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`
  },
  Education: {
    name: 'Education',
    label: 'Education & Books',
    color: '#fb7185', // Rose/Peach
    bgLight: 'rgba(251, 113, 133, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>`
  },
  Accommodation: {
    name: 'Accommodation',
    label: 'Accommodation',
    color: '#f59e0b', // Amber/Yellow
    bgLight: 'rgba(245, 158, 11, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
  },
  Entertainment: {
    name: 'Entertainment',
    label: 'Entertainment',
    color: '#c084fc', // Purple Light
    bgLight: 'rgba(192, 132, 252, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`
  },
  Shopping: {
    name: 'Shopping',
    label: 'Shopping',
    color: '#ec4899', // Pink
    bgLight: 'rgba(236, 72, 153, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`
  },
  Other: {
    name: 'Other',
    label: 'Other & Miscellaneous',
    color: '#94a3b8', // Slate
    bgLight: 'rgba(148, 163, 184, 0.15)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`
  }
};

/**
 * Dynamically generate realistic student sample expenses
 * aligned with the current calendar date.
 */
function generateDefaultSampleExpenses() {
  const now = new Date();
  const formatIsoDate = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const d0 = new Date(now);
  const d1 = new Date(now); d1.setDate(d1.getDate() - 1);
  const d2 = new Date(now); d2.setDate(d2.getDate() - 2);
  const d3 = new Date(now); d3.setDate(d3.getDate() - 3);
  const d5 = new Date(now); d5.setDate(d5.getDate() - 5);
  const d7 = new Date(now); d7.setDate(d7.getDate() - 7);
  const d10 = new Date(now); d10.setDate(d10.getDate() - 10);
  const d14 = new Date(now); d14.setDate(d14.getDate() - 13);
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 15);
  const lastMonth2 = new Date(now.getFullYear(), now.getMonth() - 1, 24);

  return [
    {
      id: 'exp_init_1',
      title: 'Cafeteria Lunch & Drinks',
      amount: 2500,
      category: 'Food',
      date: formatIsoDate(d0),
      description: 'Jollof rice and fried chicken with study group'
    },
    {
      id: 'exp_init_2',
      title: 'Bolt ride to hostel',
      amount: 1200,
      category: 'Transportation',
      date: formatIsoDate(d1),
      description: 'Campus gate to Hall 4 hostel'
    },
    {
      id: 'exp_init_3',
      title: 'MTN Data 15GB Bundle',
      amount: 2000,
      category: 'Data/Internet',
      date: formatIsoDate(d2),
      description: 'Monthly study & online lecture bundle'
    },
    {
      id: 'exp_init_4',
      title: 'Course Materials & Textbooks',
      amount: 15000,
      category: 'Education',
      date: formatIsoDate(d3),
      description: 'Computer Architecture & Algorithms textbooks'
    },
    {
      id: 'exp_init_5',
      title: 'Coffee & Snacks at Library',
      amount: 850,
      category: 'Food',
      date: formatIsoDate(d5),
      description: 'Afternoon study session refreshments'
    },
    {
      id: 'exp_init_6',
      title: 'Campus Shuttle Transit Pass',
      amount: 1500,
      category: 'Transportation',
      date: formatIsoDate(d7),
      description: 'Weekly campus shuttle pass card'
    },
    {
      id: 'exp_init_7',
      title: 'Departmental Faculty Dues',
      amount: 3500,
      category: 'Education',
      date: formatIsoDate(d10),
      description: 'Semester departmental dues registration'
    },
    {
      id: 'exp_init_8',
      title: 'Hostel Electricity Token',
      amount: 6000,
      category: 'Accommodation',
      date: formatIsoDate(d14),
      description: 'Shared prepaid meter utility token'
    },
    {
      id: 'exp_init_9',
      title: 'Weekend Cinema & Pizza',
      amount: 4500,
      category: 'Entertainment',
      date: formatIsoDate(lastMonth),
      description: 'Movie night with roommates'
    },
    {
      id: 'exp_init_10',
      title: 'Supermarket Groceries & Provisions',
      amount: 8200,
      category: 'Food',
      date: formatIsoDate(lastMonth2),
      description: 'Cereal, milk, noodles and cooking essentials'
    }
  ];
}

// ==========================================
// 2. APPLICATION STATE MANAGEMENT
// ==========================================

const AppState = {
  expenses: [],
  budget: 100000, // ₦100,000 default monthly budget
  user: {
    name: 'Vivian',
    subtitle: 'Undergraduate • Computer Science',
    currency: 'NGN',
    currencySymbol: '₦'
  },
  theme: 'dark',
  currentView: 'dashboard',
  tableFilter: {
    search: '',
    category: 'all',
    month: 'all',
    sort: 'newest',
    page: 1,
    pageSize: 8
  },
  deleteTargetId: null
};

// ==========================================
// 3. STORAGE & INITIALIZATION
// ==========================================

function loadStateFromStorage() {
  try {
    const storedExpenses = localStorage.getItem('set_expenses');
    if (storedExpenses) {
      const parsed = JSON.parse(storedExpenses);
      if (Array.isArray(parsed)) {
        AppState.expenses = parsed
          .filter(item => item && typeof item === 'object')
          .map(item => ({
            id: String(item.id || ('exp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6))),
            title: String(item.title || 'Untitled Expense').trim(),
            amount: Math.max(0, Number(item.amount) || 0),
            category: CATEGORIES[item.category] ? item.category : 'Other',
            date: item.date && !isNaN(new Date(item.date).getTime()) 
              ? String(item.date).substring(0, 10) 
              : new Date().toISOString().split('T')[0],
            description: String(item.description || '').trim()
          }));
      } else {
        AppState.expenses = generateDefaultSampleExpenses();
        saveExpensesToStorage();
      }
    } else {
      AppState.expenses = generateDefaultSampleExpenses();
      saveExpensesToStorage();
    }

    const storedBudget = localStorage.getItem('set_budget');
    if (storedBudget) {
      const parsedBudget = parseFloat(storedBudget);
      if (!isNaN(parsedBudget) && parsedBudget > 0) {
        AppState.budget = parsedBudget;
      }
    }

    const storedUser = localStorage.getItem('set_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser && typeof parsedUser === 'object') {
        AppState.user = {
          name: typeof parsedUser.name === 'string' && parsedUser.name.trim() ? parsedUser.name.trim() : 'Vivian',
          subtitle: typeof parsedUser.subtitle === 'string' && parsedUser.subtitle.trim() ? parsedUser.subtitle.trim() : 'Undergraduate • Computer Science',
          currency: 'NGN',
          currencySymbol: '₦'
        };
      }
    }

    const storedTheme = localStorage.getItem('set_theme');
    if (storedTheme === 'light' || storedTheme === 'dark') {
      AppState.theme = storedTheme;
    }
  } catch (err) {
    console.warn('Error loading state from localStorage, resetting to defaults:', err);
    AppState.expenses = generateDefaultSampleExpenses();
  }
}

function saveExpensesToStorage() {
  try {
    localStorage.setItem('set_expenses', JSON.stringify(AppState.expenses));
  } catch (err) {
    console.error('Error saving expenses to localStorage:', err);
  }
}

function saveBudgetToStorage() {
  try {
    localStorage.setItem('set_budget', AppState.budget.toString());
  } catch (err) {
    console.error('Error saving budget to localStorage:', err);
  }
}

function saveUserToStorage() {
  try {
    localStorage.setItem('set_user', JSON.stringify(AppState.user));
  } catch (err) {
    console.error('Error saving user profile to localStorage:', err);
  }
}

function saveThemeToStorage() {
  try {
    localStorage.setItem('set_theme', AppState.theme);
  } catch (err) {
    console.error('Error saving theme to localStorage:', err);
  }
}

// ==========================================
// 4. FORMATTING HELPERS
// ==========================================

function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return `${AppState.user.currencySymbol}${num.toLocaleString('en-NG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })}`;
}

function formatCompactCurrency(amount) {
  const num = Number(amount) || 0;
  if (num >= 1000000) {
    return `${AppState.user.currencySymbol}${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${AppState.user.currencySymbol}${(num / 1000).toFixed(1)}k`;
  }
  return formatCurrency(num);
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  
  const date = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  if (isNaN(date.getTime())) return dateStr;
  
  const today = new Date();
  const isToday = 
    today.getFullYear() === date.getFullYear() &&
    today.getMonth() === date.getMonth() &&
    today.getDate() === date.getDate();
  
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday = 
    yesterday.getFullYear() === date.getFullYear() &&
    yesterday.getMonth() === date.getMonth() &&
    yesterday.getDate() === date.getDate();

  if (isToday) return 'Today';
  if (isYesterday) return 'Yesterday';

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
  });
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return `Good morning, ${AppState.user.name}!`;
  if (hour < 17) return `Good afternoon, ${AppState.user.name}!`;
  return `Good evening, ${AppState.user.name}!`;
}

// Security HTML Escaper
function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==========================================
// 5. STATS & ANALYTICS CALCULATIONS
// ==========================================

function calculateStats() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0-11

  let totalExpenses = 0;
  let currentMonthExpenses = 0;
  let lastMonthExpenses = 0;
  const categoryTotals = {};

  // Initialize category totals
  Object.keys(CATEGORIES).forEach(cat => {
    categoryTotals[cat] = 0;
  });

  AppState.expenses.forEach(exp => {
    const amt = Math.max(0, Number(exp.amount) || 0);
    totalExpenses += amt;

    if (exp.date) {
      const parts = exp.date.split('-');
      if (parts.length === 3) {
        const expYear = parseInt(parts[0], 10);
        const expMonth = parseInt(parts[1], 10) - 1;

        if (expYear === currentYear && expMonth === currentMonth) {
          currentMonthExpenses += amt;
          if (categoryTotals[exp.category] !== undefined) {
            categoryTotals[exp.category] += amt;
          } else {
            categoryTotals['Other'] += amt;
          }
        } else if (
          (expYear === currentYear && expMonth === currentMonth - 1) ||
          (currentMonth === 0 && expYear === currentYear - 1 && expMonth === 11)
        ) {
          lastMonthExpenses += amt;
        }
      }
    }
  });

  // Find Top Category for this month (fallback to all-time if current month is empty)
  let topCategoryName = 'None';
  let topCategoryAmount = 0;

  Object.entries(categoryTotals).forEach(([cat, amt]) => {
    if (amt > topCategoryAmount) {
      topCategoryAmount = amt;
      topCategoryName = cat;
    }
  });

  if (topCategoryAmount === 0 && AppState.expenses.length > 0) {
    const allTimeCat = {};
    AppState.expenses.forEach(e => {
      const amt = Math.max(0, Number(e.amount) || 0);
      allTimeCat[e.category] = (allTimeCat[e.category] || 0) + amt;
    });
    Object.entries(allTimeCat).forEach(([cat, amt]) => {
      if (amt > topCategoryAmount) {
        topCategoryAmount = amt;
        topCategoryName = cat;
      }
    });
  }

  // Month-over-month percentage change
  let momChange = 0;
  if (lastMonthExpenses > 0) {
    momChange = Math.round(((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100);
  }

  // Budget calculations
  const budget = AppState.budget;
  const spentThisMonth = currentMonthExpenses;
  const remainingBudget = budget - spentThisMonth;
  const budgetPercentUsed = budget > 0 ? Math.min(Math.round((spentThisMonth / budget) * 100), 999) : 0;

  return {
    totalExpenses,
    currentMonthExpenses,
    lastMonthExpenses,
    momChange,
    transactionCount: AppState.expenses.length,
    topCategoryName,
    topCategoryAmount,
    categoryTotals,
    budget,
    spentThisMonth,
    remainingBudget,
    budgetPercentUsed
  };
}

// ==========================================
// 6. VIEW RENDERING FUNCTIONS
// ==========================================

function updateHeaderAndUserUI() {
  document.querySelectorAll('.student-name-display').forEach(el => {
    el.textContent = AppState.user.name;
  });
  document.querySelectorAll('.student-role-display').forEach(el => {
    el.textContent = AppState.user.subtitle;
  });
  document.querySelectorAll('.greeting-text').forEach(el => {
    el.textContent = getGreeting();
  });
  
  // Set theme attribute
  document.documentElement.setAttribute('data-theme', AppState.theme);
  
  // Update theme buttons in settings
  document.querySelectorAll('.theme-card-option').forEach(btn => {
    if (btn.dataset.themeVal === AppState.theme) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Update theme toggle icon in header
  const themeToggleBtn = document.getElementById('btnThemeToggle');
  if (themeToggleBtn) {
    themeToggleBtn.innerHTML = AppState.theme === 'dark' 
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  // Update badge counter in sidebar
  const countBadge = document.getElementById('navExpenseCount');
  if (countBadge) {
    countBadge.textContent = AppState.expenses.length;
  }
}

function renderDashboard() {
  const stats = calculateStats();

  // 1. Metric Cards
  const elTotal = document.getElementById('metricTotalExpenses');
  const elThisMonth = document.getElementById('metricThisMonth');
  const elTxCount = document.getElementById('metricTransactions');
  const elTopCat = document.getElementById('metricTopCategory');
  const elTopCatAmt = document.getElementById('metricTopCatAmount');
  const elMomTrend = document.getElementById('metricMomTrend');
  const elTopCatIcon = document.getElementById('metricTopCatIcon');

  if (elTotal) elTotal.textContent = formatCurrency(stats.totalExpenses);
  if (elThisMonth) elThisMonth.textContent = formatCurrency(stats.currentMonthExpenses);
  if (elTxCount) elTxCount.textContent = stats.transactionCount;
  if (elTopCat) elTopCat.textContent = stats.topCategoryName;
  if (elTopCatAmt) elTopCatAmt.textContent = stats.topCategoryAmount > 0 ? `${formatCurrency(stats.topCategoryAmount)} spent` : 'No expenses yet';

  if (elTopCatIcon) {
    const catConf = CATEGORIES[stats.topCategoryName] || CATEGORIES.Food;
    elTopCatIcon.innerHTML = catConf.icon;
  }

  if (elMomTrend) {
    if (stats.momChange > 0) {
      elMomTrend.className = 'metric-trend trend-down';
      elMomTrend.innerHTML = `↗ +${stats.momChange}% vs last month`;
    } else if (stats.momChange < 0) {
      elMomTrend.className = 'metric-trend trend-up';
      elMomTrend.innerHTML = `↘ ${stats.momChange}% vs last month`;
    } else {
      elMomTrend.className = 'metric-trend trend-neutral';
      elMomTrend.innerHTML = `→ 0% vs last month`;
    }
  }

  // 2. Budget Card (Dashboard)
  const elBudgetSpent = document.getElementById('dashBudgetSpent');
  const elBudgetLimit = document.getElementById('dashBudgetLimit');
  const elBudgetPercent = document.getElementById('dashBudgetPercent');
  const elBudgetBar = document.getElementById('dashBudgetProgressBar');
  const elBudgetRemaining = document.getElementById('dashBudgetRemaining');

  if (elBudgetSpent) elBudgetSpent.textContent = formatCurrency(stats.spentThisMonth);
  if (elBudgetLimit) elBudgetLimit.textContent = `of ${formatCurrency(stats.budget)}`;
  
  if (elBudgetPercent) {
    elBudgetPercent.textContent = `${stats.budgetPercentUsed}% Used`;
    elBudgetPercent.className = 'budget-percent-badge';
    if (stats.budgetPercentUsed >= 100) {
      elBudgetPercent.classList.add('danger');
      elBudgetPercent.textContent = `EXCEEDED (${stats.budgetPercentUsed}%)`;
    } else if (stats.budgetPercentUsed >= 80) {
      elBudgetPercent.classList.add('warning');
    }
  }

  if (elBudgetBar) {
    const barWidth = Math.min(stats.budgetPercentUsed, 100);
    elBudgetBar.style.width = `${barWidth}%`;
    elBudgetBar.className = 'budget-progress-fill';
    if (stats.budgetPercentUsed >= 100) {
      elBudgetBar.classList.add('exceeded');
    } else if (stats.budgetPercentUsed >= 80) {
      elBudgetBar.classList.add('warning');
    }
  }

  if (elBudgetRemaining) {
    if (stats.remainingBudget >= 0) {
      elBudgetRemaining.innerHTML = `Remaining to spend: <strong>${formatCurrency(stats.remainingBudget)}</strong>`;
    } else {
      elBudgetRemaining.innerHTML = `<span style="color:var(--danger)">Over budget by <strong>${formatCurrency(Math.abs(stats.remainingBudget))}</strong></span>`;
    }
  }

  // 3. Render Spending Overview Donut Chart
  renderDonutChart(stats);

  // 4. Render Recent Expenses List
  renderRecentExpenses();
}

function renderDonutChart(stats) {
  const container = document.getElementById('donutChartContainer');
  const legendContainer = document.getElementById('donutLegendContainer');
  const centerAmount = document.getElementById('donutCenterAmount');

  if (!container || !legendContainer) return;

  const totalToDisplay = stats.currentMonthExpenses > 0 ? stats.currentMonthExpenses : stats.totalExpenses;

  if (centerAmount) {
    centerAmount.textContent = formatCompactCurrency(totalToDisplay);
  }

  // Calculate active categories with spent > 0
  const activeCategories = [];
  Object.entries(stats.categoryTotals).forEach(([catKey, amount]) => {
    if (amount > 0) {
      const conf = CATEGORIES[catKey] || CATEGORIES.Other;
      const percentage = totalToDisplay > 0 ? Math.round((amount / totalToDisplay) * 100) : 0;
      activeCategories.push({
        name: catKey,
        amount,
        percentage: Math.max(1, percentage),
        color: conf.color
      });
    }
  });

  // Fallback to all-time active categories if current month is empty but all-time exists
  if (activeCategories.length === 0 && stats.totalExpenses > 0) {
    const allTimeTotals = {};
    AppState.expenses.forEach(e => {
      const amt = Math.max(0, Number(e.amount) || 0);
      allTimeTotals[e.category] = (allTimeTotals[e.category] || 0) + amt;
    });
    Object.entries(allTimeTotals).forEach(([catKey, amount]) => {
      if (amount > 0) {
        const conf = CATEGORIES[catKey] || CATEGORIES.Other;
        const percentage = Math.round((amount / stats.totalExpenses) * 100);
        activeCategories.push({
          name: catKey,
          amount,
          percentage: Math.max(1, percentage),
          color: conf.color
        });
      }
    });
  }

  // If no expenses at all, show empty state ring
  if (activeCategories.length === 0) {
    container.innerHTML = `
      <svg class="donut-chart-svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="38" fill="transparent" stroke="var(--border-color)" stroke-width="12" />
      </svg>
    `;
    legendContainer.innerHTML = `<div style="text-align:center;color:var(--text-muted);font-size:0.85rem;padding:12px 0;">No spending recorded yet</div>`;
    return;
  }

  // SVG Circle calculations (Circumference of r=38 is ~238.76)
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;
  const sumAmount = activeCategories.reduce((acc, c) => acc + c.amount, 0);

  let svgCircles = '';
  activeCategories.forEach((cat) => {
    const fraction = sumAmount > 0 ? (cat.amount / sumAmount) : 0;
    const strokeDash = fraction * circumference;
    const strokeOffset = -currentOffset;
    currentOffset += strokeDash;

    svgCircles += `
      <circle 
        cx="50" 
        cy="50" 
        r="${radius}" 
        fill="transparent" 
        stroke="${cat.color}" 
        stroke-width="12" 
        stroke-dasharray="${strokeDash} ${circumference}" 
        stroke-dashoffset="${strokeOffset}"
        stroke-linecap="round"
        style="transition: stroke-dasharray 0.8s ease;"
      />
    `;
  });

  container.innerHTML = `
    <svg class="donut-chart-svg" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="${radius}" fill="transparent" stroke="var(--bg-card-secondary)" stroke-width="12" />
      ${svgCircles}
    </svg>
  `;

  // Render Legend
  legendContainer.innerHTML = activeCategories.map(cat => `
    <div class="legend-item">
      <div class="legend-left">
        <span class="legend-dot" style="background-color: ${cat.color};"></span>
        <span>${cat.name}</span>
      </div>
      <span class="legend-percentage">${cat.percentage}%</span>
    </div>
  `).join('');
}

function renderRecentExpenses() {
  const container = document.getElementById('recentExpensesList');
  if (!container) return;

  const recent = [...AppState.expenses]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  if (recent.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <div class="empty-state-title">No transactions yet</div>
        <p class="empty-state-desc">Start by clicking the "Add Expense" button to record your spending.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = recent.map(exp => {
    const catConf = CATEGORIES[exp.category] || CATEGORIES.Other;
    return `
      <div class="expense-item" id="rec_${exp.id}">
        <div class="expense-item-left">
          <div class="category-icon-bubble" style="background: ${catConf.bgLight}; color: ${catConf.color};">
            ${catConf.icon}
          </div>
          <div class="expense-info">
            <div class="expense-title">${escapeHTML(exp.title)}</div>
            <div class="expense-meta">
              <span>${exp.category}</span>
              <span class="dot-separator">•</span>
              <span>${formatDate(exp.date)}</span>
            </div>
          </div>
        </div>
        <div class="expense-item-right">
          <div class="expense-amount-negative">- ${formatCurrency(exp.amount)}</div>
          <button class="action-icon-btn btn-delete-single" data-id="${exp.id}" title="Delete expense">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Attach delete handlers
  container.querySelectorAll('.btn-delete-single').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDeleteModal(btn.dataset.id);
    });
  });
}

function renderAllExpensesTable() {
  const container = document.getElementById('expensesTableBody');
  const paginationInfo = document.getElementById('paginationInfo');
  const btnPrev = document.getElementById('btnPrevPage');
  const btnNext = document.getElementById('btnNextPage');
  const emptyState = document.getElementById('tableEmptyState');
  const tableWrapper = document.getElementById('expensesTableWrapper');

  if (!container) return;

  // Filter & Search Logic
  let filtered = [...AppState.expenses];

  // 1. Search Filter
  if (AppState.tableFilter.search.trim()) {
    const q = AppState.tableFilter.search.toLowerCase().trim();
    filtered = filtered.filter(exp => 
      exp.title.toLowerCase().includes(q) || 
      (exp.description && exp.description.toLowerCase().includes(q)) ||
      exp.category.toLowerCase().includes(q)
    );
  }

  // 2. Category Filter
  if (AppState.tableFilter.category !== 'all') {
    filtered = filtered.filter(exp => exp.category === AppState.tableFilter.category);
  }

  // 3. Month Filter
  if (AppState.tableFilter.month !== 'all') {
    filtered = filtered.filter(exp => {
      if (!exp.date) return false;
      const expMonth = exp.date.substring(0, 7); // YYYY-MM
      return expMonth === AppState.tableFilter.month;
    });
  }

  // 4. Sort
  filtered.sort((a, b) => {
    if (AppState.tableFilter.sort === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    if (AppState.tableFilter.sort === 'oldest') {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    }
    if (AppState.tableFilter.sort === 'highest') {
      return (Number(b.amount) || 0) - (Number(a.amount) || 0);
    }
    if (AppState.tableFilter.sort === 'lowest') {
      return (Number(a.amount) || 0) - (Number(b.amount) || 0);
    }
    return 0;
  });

  const totalFiltered = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / AppState.tableFilter.pageSize));

  if (AppState.tableFilter.page > totalPages) {
    AppState.tableFilter.page = totalPages;
  }
  if (AppState.tableFilter.page < 1) {
    AppState.tableFilter.page = 1;
  }

  const startIndex = (AppState.tableFilter.page - 1) * AppState.tableFilter.pageSize;
  const paginatedItems = filtered.slice(startIndex, startIndex + AppState.tableFilter.pageSize);

  if (paginatedItems.length === 0) {
    if (tableWrapper) tableWrapper.style.display = 'none';
    if (emptyState) emptyState.style.display = 'flex';
    if (paginationInfo) paginationInfo.textContent = 'Showing 0-0 of 0';
    if (btnPrev) btnPrev.disabled = true;
    if (btnNext) btnNext.disabled = true;
    return;
  }

  if (tableWrapper) tableWrapper.style.display = 'block';
  if (emptyState) emptyState.style.display = 'none';

  container.innerHTML = paginatedItems.map(exp => {
    const catConf = CATEGORIES[exp.category] || CATEGORIES.Other;
    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="category-icon-bubble" style="width:36px;height:36px;background:${catConf.bgLight};color:${catConf.color};">
              ${catConf.icon}
            </div>
            <div>
              <div style="font-weight:700;color:var(--text-primary);">${escapeHTML(exp.title)}</div>
              ${exp.description ? `<div style="font-size:0.75rem;color:var(--text-muted);">${escapeHTML(exp.description)}</div>` : ''}
            </div>
          </div>
        </td>
        <td>
          <span class="category-pill" style="background:${catConf.bgLight};color:${catConf.color};">
            ${exp.category}
          </span>
        </td>
        <td style="font-weight:800;color:var(--text-primary);">
          ${formatCurrency(exp.amount)}
        </td>
        <td style="color:var(--text-secondary);font-size:0.88rem;">
          ${formatDate(exp.date)}
        </td>
        <td>
          <button class="action-icon-btn btn-delete-single" data-id="${exp.id}" title="Delete record">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  // Pagination texts & buttons
  const endDisplay = Math.min(startIndex + AppState.tableFilter.pageSize, totalFiltered);
  if (paginationInfo) {
    paginationInfo.textContent = `Showing ${totalFiltered > 0 ? startIndex + 1 : 0}-${endDisplay} of ${totalFiltered}`;
  }
  if (btnPrev) btnPrev.disabled = AppState.tableFilter.page <= 1;
  if (btnNext) btnNext.disabled = AppState.tableFilter.page >= totalPages;

  // Attach delete handlers
  container.querySelectorAll('.btn-delete-single').forEach(btn => {
    btn.addEventListener('click', () => {
      openDeleteModal(btn.dataset.id);
    });
  });
}

function populateMonthFilterDropdown() {
  const select = document.getElementById('filterMonth');
  if (!select) return;

  const currentVal = select.value;
  const monthSet = new Set();

  AppState.expenses.forEach(exp => {
    if (exp.date) {
      monthSet.add(exp.date.substring(0, 7)); // YYYY-MM
    }
  });

  const sortedMonths = Array.from(monthSet).sort().reverse();

  let optionsHTML = `<option value="all">All Months</option>`;
  sortedMonths.forEach(m => {
    const parts = m.split('-');
    if (parts.length === 2) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const dateObj = new Date(year, month, 1);
      const monthName = dateObj.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      optionsHTML += `<option value="${m}">${monthName}</option>`;
    }
  });

  select.innerHTML = optionsHTML;
  select.value = sortedMonths.includes(currentVal) || currentVal === 'all' ? currentVal : 'all';
}

function renderBudgetView() {
  const stats = calculateStats();

  const elBudgetTop = document.getElementById('budgetViewTotal');
  const elSpentTop = document.getElementById('budgetViewSpent');
  const elRemainTop = document.getElementById('budgetViewRemaining');
  const elRemainSub = document.getElementById('budgetViewRemainSub');
  const elGaugePercent = document.getElementById('budgetGaugePercent');
  const elGaugeCircle = document.getElementById('budgetGaugeCircle');
  const elBudgetTip = document.getElementById('budgetInsightMessage');

  if (elBudgetTop) elBudgetTop.textContent = formatCurrency(stats.budget);
  if (elSpentTop) elSpentTop.textContent = formatCurrency(stats.spentThisMonth);
  if (elRemainTop) elRemainTop.textContent = formatCurrency(Math.max(0, stats.remainingBudget));
  
  if (elRemainSub) {
    if (stats.remainingBudget >= 0) {
      const availPercent = Math.max(0, 100 - stats.budgetPercentUsed);
      elRemainSub.textContent = `${availPercent}% of budget available`;
    } else {
      elRemainSub.innerHTML = `<span style="color:var(--danger)">Exceeded by ${formatCurrency(Math.abs(stats.remainingBudget))}</span>`;
    }
  }

  if (elGaugePercent) {
    elGaugePercent.textContent = `${stats.budgetPercentUsed}%`;
  }

  if (elGaugeCircle) {
    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    const percentClamped = Math.min(stats.budgetPercentUsed, 100);
    const offset = circumference - (percentClamped / 100) * circumference;
    elGaugeCircle.style.strokeDasharray = `${circumference}`;
    elGaugeCircle.style.strokeDashoffset = `${offset}`;
    
    if (stats.budgetPercentUsed >= 100) {
      elGaugeCircle.style.stroke = 'var(--danger)';
    } else if (stats.budgetPercentUsed >= 80) {
      elGaugeCircle.style.stroke = 'var(--warning)';
    } else {
      elGaugeCircle.style.stroke = 'var(--primary)';
    }
  }

  // Budget Category Target Cards
  const catGrid = document.getElementById('categoryBudgetGrid');
  if (catGrid) {
    const categoryWeights = {
      Food: 0.35,
      Transportation: 0.15,
      'Data/Internet': 0.10,
      Education: 0.20,
      Accommodation: 0.10,
      Entertainment: 0.05,
      Shopping: 0.03,
      Other: 0.02
    };

    catGrid.innerHTML = Object.entries(CATEGORIES).map(([catKey, conf]) => {
      const spent = stats.categoryTotals[catKey] || 0;
      const weight = categoryWeights[catKey] || 0.05;
      const allocated = Math.round(stats.budget * weight);
      const percentUsed = allocated > 0 ? Math.min(Math.round((spent / allocated) * 100), 999) : 0;
      const barWidth = Math.min(percentUsed, 100);

      return `
        <div class="cat-budget-card">
          <div class="cat-budget-header">
            <div class="category-icon-bubble" style="width:32px;height:32px;background:${conf.bgLight};color:${conf.color};">
              ${conf.icon}
            </div>
            <div class="cat-budget-title">${catKey}</div>
          </div>
          <div class="cat-budget-amounts">
            <div>
              <div class="cat-budget-spent">${formatCurrency(spent)}</div>
              <div class="cat-budget-limit">Target: ${formatCurrency(allocated)}</div>
            </div>
            <div style="font-weight:700;font-size:0.85rem;color:${percentUsed >= 100 ? 'var(--danger)' : conf.color};">
              ${percentUsed}%
            </div>
          </div>
          <div class="cat-progress-bar">
            <div class="cat-progress-fill" style="width:${barWidth}%;background:${percentUsed >= 100 ? 'var(--danger)' : conf.color};"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Dynamic Student Budget Insight
  if (elBudgetTip) {
    if (stats.spentThisMonth === 0) {
      elBudgetTip.textContent = `You haven't recorded any expenses for this month yet. Your full budget of ${formatCurrency(stats.budget)} is ready for your semester planning!`;
    } else if (stats.budgetPercentUsed > 100) {
      elBudgetTip.textContent = `Alert: You have surpassed your monthly budget limit by ${formatCurrency(Math.abs(stats.remainingBudget))}. Consider cutting back on non-essential entertainment and dining expenses for the rest of the month.`;
    } else if (stats.budgetPercentUsed >= 80) {
      elBudgetTip.textContent = `Careful! You have used ${stats.budgetPercentUsed}% of your budget. You only have ${formatCurrency(stats.remainingBudget)} remaining for the rest of the month.`;
    } else {
      elBudgetTip.textContent = `You are doing great! You are ${formatCurrency(stats.remainingBudget)} under your monthly limit. Keep up the good spending habits to reach your semester savings goals!`;
    }
  }
}

function renderAnalyticsView() {
  const stats = calculateStats();

  const elHeroAmount = document.getElementById('analyticsHeroAmount');
  const elHeroTx = document.getElementById('analyticsHeroTransactions');
  const elAvgDaily = document.getElementById('analyticsAvgDaily');
  const elHighestExp = document.getElementById('analyticsHighestExpense');
  const elHighestTitle = document.getElementById('analyticsHighestTitle');

  if (elHeroAmount) elHeroAmount.textContent = formatCurrency(stats.currentMonthExpenses);
  if (elHeroTx) elHeroTx.textContent = `${stats.transactionCount} Total Recorded`;

  // Calculate Avg Daily this month
  const now = new Date();
  const dayOfMonth = Math.max(1, now.getDate());
  const avgDaily = Math.round(stats.currentMonthExpenses / dayOfMonth);
  if (elAvgDaily) elAvgDaily.textContent = formatCurrency(avgDaily);

  // Highest Single Expense
  let maxExp = { amount: 0, title: 'None', date: '' };
  AppState.expenses.forEach(exp => {
    const amt = Math.max(0, Number(exp.amount) || 0);
    if (amt > maxExp.amount) {
      maxExp = { amount: amt, title: exp.title, date: exp.date };
    }
  });
  if (elHighestExp) elHighestExp.textContent = formatCurrency(maxExp.amount);
  if (elHighestTitle) elHighestTitle.textContent = maxExp.amount > 0 ? `${maxExp.title} • ${formatDate(maxExp.date)}` : 'No expenses recorded';

  // Render Spending Trend Bar Chart (Daily distribution)
  renderDailyBarChart();
}

function renderDailyBarChart() {
  const barWrapper = document.getElementById('analyticsBarWrapper');
  if (!barWrapper) return;

  const buckets = [
    { label: 'Day 1-4', minDay: 1, maxDay: 4, spent: 0 },
    { label: 'Day 5-8', minDay: 5, maxDay: 8, spent: 0 },
    { label: 'Day 9-13', minDay: 9, maxDay: 13, spent: 0 },
    { label: 'Day 14-18', minDay: 14, maxDay: 18, spent: 0 },
    { label: 'Day 19-23', minDay: 19, maxDay: 23, spent: 0 },
    { label: 'Day 24-27', minDay: 24, maxDay: 27, spent: 0 },
    { label: 'Day 28-31', minDay: 28, maxDay: 31, spent: 0 }
  ];

  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth();

  AppState.expenses.forEach(exp => {
    if (exp.date) {
      const parts = exp.date.split('-');
      if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);

        if (y === curYear && m === curMonth) {
          const b = buckets.find(item => day >= item.minDay && day <= item.maxDay);
          if (b) {
            b.spent += Math.max(0, Number(exp.amount) || 0);
          }
        }
      }
    }
  });

  const maxBucketSpent = Math.max(...buckets.map(b => b.spent), 5000);

  barWrapper.innerHTML = buckets.map(b => {
    const heightPercent = Math.max(8, Math.round((b.spent / maxBucketSpent) * 100));
    return `
      <div class="bar-col">
        <div class="bar-pill" style="height: ${heightPercent}%;" title="${b.label}: ${formatCurrency(b.spent)}"></div>
        <div class="bar-label">${b.label}</div>
      </div>
    `;
  }).join('');
}

function renderCategoriesView() {
  const container = document.getElementById('categoriesCardsGrid');
  if (!container) return;

  const stats = calculateStats();
  const total = stats.totalExpenses || 1;

  container.innerHTML = Object.entries(CATEGORIES).map(([catKey, conf]) => {
    const catExpenses = AppState.expenses.filter(e => e.category === catKey);
    const spent = catExpenses.reduce((acc, curr) => acc + (Math.max(0, Number(curr.amount)) || 0), 0);
    const count = catExpenses.length;
    const percentOfTotal = stats.totalExpenses > 0 ? Math.round((spent / total) * 100) : 0;

    return `
      <div class="category-full-card">
        <div class="cat-card-top">
          <div class="cat-card-title-group">
            <div class="category-icon-bubble" style="width:44px;height:44px;background:${conf.bgLight};color:${conf.color};">
              ${conf.icon}
            </div>
            <div>
              <div class="cat-card-title">${catKey}</div>
              <div class="cat-count-badge">${count} transaction${count === 1 ? '' : 's'}</div>
            </div>
          </div>
          <span class="category-pill" style="background:${conf.bgLight};color:${conf.color};">
            ${percentOfTotal}% of total
          </span>
        </div>

        <div class="cat-spent-big">${formatCurrency(spent)}</div>

        <div class="cat-progress-bar" style="height:8px;">
          <div class="cat-progress-fill" style="width:${percentOfTotal}%;background:${conf.color};"></div>
        </div>

        <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);margin-top:2px;">
          <span>Avg per tx: ${count > 0 ? formatCurrency(Math.round(spent / count)) : '₦0'}</span>
          <span>Status: ${spent > 0 ? 'Active' : 'No spend'}</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderAllViews() {
  updateHeaderAndUserUI();
  populateMonthFilterDropdown();

  if (AppState.currentView === 'dashboard') {
    renderDashboard();
  } else if (AppState.currentView === 'expenses') {
    renderAllExpensesTable();
  } else if (AppState.currentView === 'budget') {
    renderBudgetView();
  } else if (AppState.currentView === 'analytics') {
    renderAnalyticsView();
  } else if (AppState.currentView === 'categories') {
    renderCategoriesView();
  }
}

// ==========================================
// 7. MODALS & FORMS
// ==========================================

function openAddExpenseModal() {
  const modal = document.getElementById('modalAddExpense');
  const form = document.getElementById('formAddExpense');
  if (!modal || !form) return;

  form.reset();
  
  // Set default date to today
  const dateInput = document.getElementById('inputExpenseDate');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  modal.classList.add('active');
  setTimeout(() => {
    document.getElementById('inputExpenseTitle')?.focus();
  }, 50);
}

function closeAddExpenseModal() {
  const modal = document.getElementById('modalAddExpense');
  if (modal) modal.classList.remove('active');
}

function handleAddExpenseSubmit(e) {
  e.preventDefault();

  const titleInput = document.getElementById('inputExpenseTitle');
  const amountInput = document.getElementById('inputExpenseAmount');
  const categoryInput = document.getElementById('inputExpenseCategory');
  const dateInput = document.getElementById('inputExpenseDate');
  const descInput = document.getElementById('inputExpenseDesc');

  const title = titleInput ? titleInput.value.trim() : '';
  const amount = amountInput ? parseFloat(amountInput.value) : 0;
  const category = categoryInput ? categoryInput.value : 'Food';
  const date = dateInput && dateInput.value ? dateInput.value : new Date().toISOString().split('T')[0];
  const description = descInput ? descInput.value.trim() : '';

  // Validation
  if (!title) {
    showToast('Please enter an expense title', 'error');
    titleInput?.focus();
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    showToast('Please enter a valid amount greater than ₦0', 'error');
    amountInput?.focus();
    return;
  }

  if (!date) {
    showToast('Please select a valid date', 'error');
    dateInput?.focus();
    return;
  }

  // Create new expense item
  const newExpense = {
    id: 'exp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    title,
    amount,
    category: CATEGORIES[category] ? category : 'Other',
    date,
    description
  };

  AppState.expenses.unshift(newExpense);
  saveExpensesToStorage();

  closeAddExpenseModal();
  renderAllViews();
  showToast(`Added "${title}" (${formatCurrency(amount)})`, 'success');
}

function openBudgetModal() {
  const modal = document.getElementById('modalSetBudget');
  const input = document.getElementById('inputMonthlyBudget');
  if (!modal || !input) return;

  input.value = AppState.budget;
  modal.classList.add('active');
  setTimeout(() => {
    input.focus();
  }, 50);
}

function closeBudgetModal() {
  const modal = document.getElementById('modalSetBudget');
  if (modal) modal.classList.remove('active');
}

function handleSetBudgetSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('inputMonthlyBudget');
  const amount = input ? parseFloat(input.value) : 0;

  if (isNaN(amount) || amount <= 0) {
    showToast('Please enter a valid monthly budget amount', 'error');
    return;
  }

  AppState.budget = amount;
  saveBudgetToStorage();
  closeBudgetModal();
  renderAllViews();
  showToast(`Monthly budget updated to ${formatCurrency(amount)}`, 'success');
}

function openDeleteModal(id) {
  AppState.deleteTargetId = id;
  const modal = document.getElementById('modalConfirmDelete');
  if (modal) modal.classList.add('active');
}

function closeDeleteModal() {
  AppState.deleteTargetId = null;
  const modal = document.getElementById('modalConfirmDelete');
  if (modal) modal.classList.remove('active');
}

function confirmDeleteExpense() {
  if (!AppState.deleteTargetId) return;

  const target = AppState.expenses.find(e => e.id === AppState.deleteTargetId);
  const targetTitle = target ? target.title : 'Expense';

  AppState.expenses = AppState.expenses.filter(e => e.id !== AppState.deleteTargetId);
  saveExpensesToStorage();

  closeDeleteModal();
  renderAllViews();
  showToast(`Deleted "${targetTitle}"`, 'info');
}

function openResetModal() {
  const modal = document.getElementById('modalConfirmReset');
  if (modal) modal.classList.add('active');
}

function closeResetModal() {
  const modal = document.getElementById('modalConfirmReset');
  if (modal) modal.classList.remove('active');
}

function confirmResetData() {
  AppState.expenses = generateDefaultSampleExpenses();
  AppState.budget = 100000;
  saveExpensesToStorage();
  saveBudgetToStorage();
  closeResetModal();
  renderAllViews();
  showToast('Reset to university sample data successfully', 'success');
}

function openClearModal() {
  const modal = document.getElementById('modalConfirmClear');
  if (modal) modal.classList.add('active');
}

function closeClearModal() {
  const modal = document.getElementById('modalConfirmClear');
  if (modal) modal.classList.remove('active');
}

function confirmClearData() {
  AppState.expenses = [];
  saveExpensesToStorage();
  closeClearModal();
  renderAllViews();
  showToast('All expense records cleared', 'info');
}

// ==========================================
// 8. TOAST NOTIFICATIONS SYSTEM
// ==========================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let iconSVG = '';
  if (type === 'success') {
    iconSVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else if (type === 'error') {
    iconSVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else {
    iconSVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `
    <div class="toast-icon">${iconSVG}</div>
    <div class="toast-message">${escapeHTML(message)}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3200);
}

// ==========================================
// 9. DATA EXPORT & IMPORT
// ==========================================

function exportExpensesCSV() {
  if (AppState.expenses.length === 0) {
    showToast('No expenses to export', 'error');
    return;
  }

  const headers = ['ID', 'Title', 'Amount (NGN)', 'Category', 'Date', 'Description'];
  const rows = AppState.expenses.map(e => [
    e.id,
    `"${(e.title || '').replace(/"/g, '""')}"`,
    e.amount,
    `"${e.category}"`,
    e.date,
    `"${(e.description || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `SET_Student_Expenses_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Expenses exported to CSV successfully', 'success');
}

function exportExpensesJSON() {
  const data = {
    appName: 'SET - Student Expense Tracker',
    version: '1.0',
    exportDate: new Date().toISOString(),
    user: AppState.user,
    budget: AppState.budget,
    expenses: AppState.expenses
  };

  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `SET_Backup_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup JSON downloaded successfully', 'success');
}

function importBackupJSON(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data.expenses)) {
        AppState.expenses = data.expenses
          .filter(item => item && typeof item === 'object')
          .map(item => ({
            id: String(item.id || ('exp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6))),
            title: String(item.title || 'Untitled Expense').trim(),
            amount: Math.max(0, Number(item.amount) || 0),
            category: CATEGORIES[item.category] ? item.category : 'Other',
            date: item.date && !isNaN(new Date(item.date).getTime()) 
              ? String(item.date).substring(0, 10) 
              : new Date().toISOString().split('T')[0],
            description: String(item.description || '').trim()
          }));

        if (data.budget && !isNaN(parseFloat(data.budget)) && parseFloat(data.budget) > 0) {
          AppState.budget = parseFloat(data.budget);
        }
        if (data.user && typeof data.user === 'object') {
          AppState.user = {
            name: typeof data.user.name === 'string' && data.user.name.trim() ? data.user.name.trim() : AppState.user.name,
            subtitle: typeof data.user.subtitle === 'string' && data.user.subtitle.trim() ? data.user.subtitle.trim() : AppState.user.subtitle,
            currency: 'NGN',
            currencySymbol: '₦'
          };
        }

        saveExpensesToStorage();
        saveBudgetToStorage();
        saveUserToStorage();
        renderAllViews();
        showToast(`Imported ${AppState.expenses.length} expenses successfully!`, 'success');
      } else {
        showToast('Invalid backup file structure: missing expenses array', 'error');
      }
    } catch (err) {
      showToast('Failed to parse JSON file', 'error');
    }
  };
  reader.readAsText(file);
}

// ==========================================
// 10. EVENT LISTENERS & ROUTING
// ==========================================

function switchView(viewName) {
  AppState.currentView = viewName;

  // Update nav tabs
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.dataset.view === viewName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Update view containers
  document.querySelectorAll('.view-section').forEach(sec => {
    if (sec.id === `view-${viewName}`) {
      sec.classList.add('active');
    } else {
      sec.classList.remove('active');
    }
  });

  // Close mobile sidebar if open
  const sidebar = document.getElementById('appSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar) sidebar.classList.remove('mobile-open');
  if (backdrop) backdrop.classList.remove('active');

  renderAllViews();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupEventListeners() {
  // Navigation tabs
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const view = btn.dataset.view;
      if (view) switchView(view);
    });
  });

  // View All Expenses button on dashboard
  document.getElementById('linkViewAllExpenses')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('expenses');
  });

  // Mobile menu button toggle
  const mobileBtn = document.getElementById('btnMobileMenu');
  const sidebar = document.getElementById('appSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');

  mobileBtn?.addEventListener('click', () => {
    sidebar?.classList.toggle('mobile-open');
    backdrop?.classList.toggle('active');
  });

  backdrop?.addEventListener('click', () => {
    sidebar?.classList.remove('mobile-open');
    backdrop?.classList.remove('active');
  });

  // Modal Backdrop Click to Close
  document.querySelectorAll('.modal-backdrop').forEach(modalBackdrop => {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeAddExpenseModal();
        closeBudgetModal();
        closeDeleteModal();
        closeResetModal();
        closeClearModal();
      }
    });
  });

  // Add Expense button
  document.querySelectorAll('.btn-trigger-add-expense').forEach(btn => {
    btn.addEventListener('click', openAddExpenseModal);
  });

  document.getElementById('btnCloseAddExpenseModal')?.addEventListener('click', closeAddExpenseModal);
  document.getElementById('btnCancelAddExpense')?.addEventListener('click', closeAddExpenseModal);
  document.getElementById('formAddExpense')?.addEventListener('submit', handleAddExpenseSubmit);

  // Quick suggestion pills inside Add Expense modal
  document.querySelectorAll('.suggest-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const titleInput = document.getElementById('inputExpenseTitle');
      const catSelect = document.getElementById('inputExpenseCategory');
      const amtInput = document.getElementById('inputExpenseAmount');

      if (titleInput && pill.dataset.title) titleInput.value = pill.dataset.title;
      if (catSelect && pill.dataset.cat) catSelect.value = pill.dataset.cat;
      if (amtInput && pill.dataset.amt) amtInput.value = pill.dataset.amt;
    });
  });

  // Budget Modal
  document.querySelectorAll('.btn-trigger-set-budget').forEach(btn => {
    btn.addEventListener('click', openBudgetModal);
  });
  document.getElementById('btnCloseBudgetModal')?.addEventListener('click', closeBudgetModal);
  document.getElementById('btnCancelBudget')?.addEventListener('click', closeBudgetModal);
  document.getElementById('formSetBudget')?.addEventListener('submit', handleSetBudgetSubmit);

  // Confirm Delete Modal
  document.getElementById('btnCloseDeleteModal')?.addEventListener('click', closeDeleteModal);
  document.getElementById('btnCancelDelete')?.addEventListener('click', closeDeleteModal);
  document.getElementById('btnConfirmDelete')?.addEventListener('click', confirmDeleteExpense);

  // Confirm Reset Modal
  document.getElementById('btnTriggerResetData')?.addEventListener('click', openResetModal);
  document.getElementById('btnCloseResetModal')?.addEventListener('click', closeResetModal);
  document.getElementById('btnCancelReset')?.addEventListener('click', closeResetModal);
  document.getElementById('btnConfirmReset')?.addEventListener('click', confirmResetData);

  // Confirm Clear Modal
  document.getElementById('btnTriggerClearData')?.addEventListener('click', openClearModal);
  document.getElementById('btnCloseClearModal')?.addEventListener('click', closeClearModal);
  document.getElementById('btnCancelClear')?.addEventListener('click', closeClearModal);
  document.getElementById('btnConfirmClear')?.addEventListener('click', confirmClearData);

  // Theme Toggle in Header & Settings
  document.getElementById('btnThemeToggle')?.addEventListener('click', () => {
    AppState.theme = AppState.theme === 'dark' ? 'light' : 'dark';
    saveThemeToStorage();
    renderAllViews();
    showToast(`Switched to ${AppState.theme} mode`, 'info');
  });

  document.querySelectorAll('.theme-card-option').forEach(btn => {
    btn.addEventListener('click', () => {
      AppState.theme = btn.dataset.themeVal || 'dark';
      saveThemeToStorage();
      renderAllViews();
      showToast(`Switched to ${AppState.theme} mode`, 'info');
    });
  });

  // Search & Filters on Expenses Table
  const filterSearch = document.getElementById('filterSearch');
  const globalSearch = document.getElementById('globalSearchInput');

  function handleSearchUpdate(val) {
    AppState.tableFilter.search = val;
    AppState.tableFilter.page = 1;
    if (AppState.currentView !== 'expenses') {
      switchView('expenses');
    } else {
      renderAllExpensesTable();
    }
  }

  filterSearch?.addEventListener('input', (e) => handleSearchUpdate(e.target.value));
  globalSearch?.addEventListener('input', (e) => handleSearchUpdate(e.target.value));

  document.getElementById('filterCategory')?.addEventListener('change', (e) => {
    AppState.tableFilter.category = e.target.value;
    AppState.tableFilter.page = 1;
    renderAllExpensesTable();
  });

  document.getElementById('filterMonth')?.addEventListener('change', (e) => {
    AppState.tableFilter.month = e.target.value;
    AppState.tableFilter.page = 1;
    renderAllExpensesTable();
  });

  document.getElementById('filterSort')?.addEventListener('change', (e) => {
    AppState.tableFilter.sort = e.target.value;
    renderAllExpensesTable();
  });

  // Table Pagination
  document.getElementById('btnPrevPage')?.addEventListener('click', () => {
    if (AppState.tableFilter.page > 1) {
      AppState.tableFilter.page--;
      renderAllExpensesTable();
    }
  });

  document.getElementById('btnNextPage')?.addEventListener('click', () => {
    AppState.tableFilter.page++;
    renderAllExpensesTable();
  });

  // Settings: Profile Form
  document.getElementById('formStudentProfile')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inputStudentName')?.value.trim();
    const subtitle = document.getElementById('inputStudentRole')?.value.trim();

    if (name) AppState.user.name = name;
    if (subtitle) AppState.user.subtitle = subtitle;

    saveUserToStorage();
    renderAllViews();
    showToast('Profile updated successfully', 'success');
  });

  // Export / Import
  document.getElementById('btnExportCSV')?.addEventListener('click', exportExpensesCSV);
  document.getElementById('btnExportJSON')?.addEventListener('click', exportExpensesJSON);
  
  const importInput = document.getElementById('inputImportJSON');
  document.getElementById('btnTriggerImportJSON')?.addEventListener('click', () => {
    importInput?.click();
  });
  importInput?.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      importBackupJSON(e.target.files[0]);
    }
  });

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    // Press '/' to search
    if (e.key === '/' && document.activeElement !== globalSearch && document.activeElement !== filterSearch) {
      e.preventDefault();
      globalSearch?.focus();
    }
    // Press 'Escape' to close any active modal
    if (e.key === 'Escape') {
      closeAddExpenseModal();
      closeBudgetModal();
      closeDeleteModal();
      closeResetModal();
      closeClearModal();
    }
  });
}

// ==========================================
// 11. BOOTSTRAP INITIALIZATION & SAFE GUARDS
// ==========================================

function isExternalExtensionError(err) {
  if (!err) return false;
  let text = '';
  if (typeof err === 'string') {
    text = err;
  } else if (err.message || err.reason) {
    text = String(err.message || '') + ' ' + String(err.reason || '');
  } else {
    try { text = JSON.stringify(err); } catch(e) { text = String(err); }
  }
  if (err.stack) text += ' ' + String(err.stack);
  const lower = text.toLowerCase();
  return (
    lower.includes('metamask') ||
    lower.includes('ethereum') ||
    lower.includes('web3') ||
    lower.includes('failed to connect to metamask') ||
    lower.includes('restoring session') ||
    lower.includes('error restoring session') ||
    lower.includes('chrome-extension://') ||
    lower.includes('moz-extension://') ||
    lower.includes('safari-extension://') ||
    lower.includes('inpage.js') ||
    lower.includes('contentscript') ||
    lower.includes('wallet')
  );
}

// Filter console.warn and console.error messages from external extension scripts
const origWarn = console.warn;
console.warn = function(...args) {
  const combined = args.map(a => {
    try {
      return typeof a === 'object' ? JSON.stringify(a) : String(a);
    } catch(e) {
      return String(a);
    }
  }).join(' ');
  if (isExternalExtensionError(combined)) {
    return;
  }
  return origWarn.apply(console, args);
};

const origError = console.error;
console.error = function(...args) {
  const combined = args.map(a => {
    try {
      return typeof a === 'object' ? JSON.stringify(a) : String(a);
    } catch(e) {
      return String(a);
    }
  }).join(' ');
  if (isExternalExtensionError(combined)) {
    return;
  }
  return origError.apply(console, args);
};

// Guard against third-party browser extension errors (e.g. MetaMask / web3 injection)
window.addEventListener('unhandledrejection', (event) => {
  if (isExternalExtensionError(event.reason) || isExternalExtensionError(event)) {
    event.preventDefault();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
  }
}, true);

window.addEventListener('error', (event) => {
  if (isExternalExtensionError(event.error) || isExternalExtensionError(event.message) || isExternalExtensionError(event)) {
    event.preventDefault();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
  }
}, true);

function initApp() {
  loadStateFromStorage();

  // Populate form fields with current values
  const nameInput = document.getElementById('inputStudentName');
  const roleInput = document.getElementById('inputStudentRole');
  if (nameInput) nameInput.value = AppState.user.name;
  if (roleInput) roleInput.value = AppState.user.subtitle;

  setupEventListeners();
  renderAllViews();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
