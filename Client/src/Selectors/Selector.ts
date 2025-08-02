import { RootState } from "../Store/store";

export const getLoading = (state: RootState) => state.auth.isLoading;

export const getUser = (state: RootState) => state.auth.user;

export const getToken = (state: RootState) => state.auth.token;

export const getAccountsFromStore = (state: RootState) =>
  state.account.accounts;

export const getTransactionsFromStore = (state: RootState) =>
  state.transaction.transactions;

export const getFilters = (state: RootState) => state.transaction.filters;

export const getBalance = (state: RootState) => state.dashboard.balance;

export const getDashboardFilters = (state: RootState) =>
  state.dashboard.filters;

export const getTotalIncome = (state: RootState) => state.dashboard.totalIncome;

export const getTotalExpense = (state: RootState) =>
  state.dashboard.totalExpense;

export const getIncomeExpenseData = (state: RootState) =>
  state.dashboard.IncomeExpenseData;

export const getIncomeByCategory = (state: RootState) =>
  state.dashboard.incomeByCategory;

export const getExpenseByCategory = (state: RootState) =>
  state.dashboard.expenseByCategory;

export const getRecentTransactions = (state: RootState) =>
  state.dashboard.recentTransactions;

export const getNews = (state: RootState) => state.dashboard.news;

export const getBudgetsFromStore = (state: RootState) => state.budget.budgets;

export const getBudgetFilters = (state: RootState) => state.budget.filters;

export const getSelectedBudgetId = (state: RootState) => state.budget.budgetId;

export const getHealthScore = (state: RootState) => state.dashboard.healthScore;

export const getRecommendations = (state: RootState) =>
  state.dashboard.recommendations;


export const getBudgetChartData = (state:RootState)=> state.dashboard.budgetChartData;


export const getIncomeChange = (state:RootState) => state.dashboard.incomeChange;

export const getExpenseChange = (state:RootState) => state.dashboard.expenseChange;

export const getSidebarOpen = (state:RootState) => state.auth.isSidebarOpen;

export const getCollaborationFromStore = (state:RootState) => state.collaboration.collaborations;

export const getUsersNotInGroups = (state:RootState) => state.collaboration.users;

export const getApprovalRequestsFromStore = (state:RootState) => state.collaboration.requests;

export const getPendingRequestCounts = (state:RootState) => state.collaboration.requestCounts;

export const getNotificationsFromStore = (state: RootState) => state.notification.notifications;

export const getUnreadNotificationsCounts = (state:RootState) => state.notification.unreadCounts;