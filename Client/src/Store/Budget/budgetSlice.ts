import { createSlice } from "@reduxjs/toolkit";
import addBudget from "./Actions/AddBudget";
import getBudgets from "./Actions/GetBudgets";
import deleteBudget from "./Actions/DeleteBudget";
import updateBudget from "./Actions/EditBudget";

interface Budget {
  id: number;
  userId: number;
  name: string;
  accountId: number;
  account: any;
  user: any;
  amount: number;
  category: string;
  currency: string;
  spent: number;
}
interface budgetType {
  budget: Budget | null;
  budgets: Budget[];
  isLoading: Boolean;
  error: string;
  filters: {
    account: number;
    currency: string;
    interval: string;
  };
  budgetId: number;
}

const initialState: budgetType = {
  budget: null,
  budgets: [],
  isLoading: false,
  error: "",
  budgetId: 0,
  filters: {
    account: 0,
    currency: "default",
    interval: "year",
  },
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setBudgetId: (state, action) => {
      console.log(action.payload);
      state.budgetId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addBudget.pending, (state, action) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(addBudget.fulfilled, (state, action) => {
        state.isLoading = false;
        state.budget = action.payload.budget;
      })
      .addCase(addBudget.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getBudgets.pending, (state, action) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(getBudgets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.budgets = action.payload.budgets;
      })
      .addCase(getBudgets.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(deleteBudget.pending, (state, action) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(deleteBudget.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(deleteBudget.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(updateBudget.pending,(state,action)=>{
        state.isLoading = true;
        state.error = ""
      })
      .addCase(updateBudget.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(updateBudget.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
  },
});

export const { setFilters, setBudgetId } = budgetSlice.actions;
export default budgetSlice.reducer;
