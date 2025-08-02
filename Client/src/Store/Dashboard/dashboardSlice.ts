import { createSlice } from "@reduxjs/toolkit";
import getDashboardData from "./Actions/GetDashboardData";
import getFinanceNews from "./Actions/GetFinanceNews";
import getFinancialHealthScore from "./Actions/GetFinancialHealthScore";
import getNotifications from "../Notification/Actions/GetNotifications";

interface transaction {
  id: number;
  amount: number;
  type: string;
  description: string;
  category: string;
  date: string;
  accountId: number;
  from: number;
  to: number;
}

interface dashboardType {
  isLoading: boolean;
  error: string;
  balance: number;
  totalIncome: number;
  totalExpense: number;
  news: any;
  healthScore: number;
  recommendations: string[];
  incomeChange: number,
  expenseChange: number,
  filters: {
    interval: string;
    account: number;
    currency: string;
    duration: string;
    type: string;
  };
  budgetChartData: [
    {
      category: string;
      spentPercentage: number;
      fill: string;
    }
  ];
  IncomeExpenseData: [
    {
      income: number;
      expense: number;
      date: string;
    }
  ];
  incomeByCategory: [
    {
      amount: number;
      category: string;
    }
  ];
  expenseByCategory: [
    {
      amount: number;
      category: string;
    }
  ];
  recentTransactions: transaction[];
}

const initialState: dashboardType = {
  isLoading: false,
  error: "",
  balance: 0,
  news: [],
  healthScore: 0,
  recommendations: [],
  incomeChange:0,
  expenseChange:0,
  filters: {
    interval: "year",
    account: 0,
    duration: "All",
    currency: "USD",
    type: "All",
  },
  totalExpense: 0,
  totalIncome: 0,
  budgetChartData: [
    {
      category: "",
      spentPercentage: 0,
      fill: "",
    },
  ],
  IncomeExpenseData: [
    {
      income: 0,
      expense: 0,
      date: "",
    },
  ],
  incomeByCategory: [
    {
      amount: 0,
      category: "",
    },
  ],
  expenseByCategory: [
    {
      amount: 0,
      category: "",
    },
  ],
  recentTransactions: [],
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getDashboardData.pending, (state) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(getDashboardData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.balance = action.payload.balance;
        state.totalIncome = action.payload.totalIncome;
        state.totalExpense = action.payload.totalExpense;
        state.IncomeExpenseData = action.payload.incomeExpenseDataByIntervals;
        state.incomeByCategory = action.payload.incomeByCategory;
        state.expenseByCategory = action.payload.expenseByCategory;
        state.recentTransactions = action.payload.recentTransactions;
        state.budgetChartData = action.payload.budgetSpentData;
        state.incomeChange = action.payload.incomeChange;
        state.expenseChange = action.payload.expenseChange;
        state.error = "";
      })
      .addCase(getDashboardData.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getFinanceNews.fulfilled, (state, action) => {
        state.isLoading = false;
        state.news = action.payload.news;
        state.error = "";
      })
      .addCase(getFinanceNews.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getFinancialHealthScore.pending, (state) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(getFinancialHealthScore.fulfilled, (state, action) => {
        state.isLoading = false;
        state.healthScore = action.payload.score;
        state.recommendations = action.payload.recommendations;
      })
      .addCase(getFinancialHealthScore.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      
  },
});

export const { setFilters } = dashboardSlice.actions;
export default dashboardSlice.reducer;
