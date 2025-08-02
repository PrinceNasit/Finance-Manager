import { createSlice } from "@reduxjs/toolkit";
import addTransaction from "./Actions/AddTransaction";
import getTransactions from "./Actions/GetTransactions";
import filterTransactions from "./Actions/FilterTransactions";
import deleteTransaction from "./Actions/deleteTransaction";
import editTransaction from "./Actions/EditTransaction";

interface transaction {
  account: any;
  toUser: any;
  fromUser: any;
  id: number;
  amount: number;
  type: string;
  description: string;
  currency:string;
  category: string;
  date: string;
  accountId: number;
  from: number;
  to: number;
}

interface transactionType {
  transaction: transaction | null;
  transactions: transaction[];
  isLoading: boolean;
  error: string | null;
  filters: {
    page: number;
    limit: number;
    type: string;
    accountId: number;
    selectedColumns: string[];
    columnToSort: string;
    sortDirection: string;
    search: string;
    fromDate: string;
    toDate: string;
    interval:string
  };
}

const initialState: transactionType = {
  transaction: null,
  transactions: [],
  isLoading: false,
  error: null,
  filters: {
    page: 1,
    limit: 5,
    type: "All",
    accountId: 0,
    selectedColumns: [
      "fromTo",
      "amount",
      "currency",
      "category",
      "date",
      "description",
    ],
    columnToSort: "date",
    sortDirection: "desc",
    search:"",
    fromDate: "",
    toDate: "",
    interval:"year"
  },
};

const transactionSlice = createSlice({
  name: "transaction",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTransaction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.transaction = action.payload.newTransaction;
        state.error = null;
      })
      .addCase(addTransaction.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getTransactions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getTransactions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.transactions = action.payload.transactions;
        state.error = null;
      })
      .addCase(getTransactions.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(filterTransactions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(filterTransactions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.transactions = action.payload.transactions;
        state.error = null;
      })
      .addCase(filterTransactions.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(deleteTransaction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(deleteTransaction.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(editTransaction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(editTransaction.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(editTransaction.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      });
  },
});

export const { setFilters } = transactionSlice.actions;
export default transactionSlice.reducer;
