import { createSlice } from "@reduxjs/toolkit";
import addAccount from "./Actions/AddAccount";
import getAccounts from "./Actions/getAccounts";

interface ac{
    id: number,
    userId: number,
    currency: string,
    accountType: string,
    balance: number,
}
interface accountType{
    account: ac | null,
    accounts: ac[],
    isLoading: boolean,
    error: string | null,
}

const initialState: accountType = {
    account: null,
    accounts: [],
    isLoading: false,
    error: null,
  };

const accountSlice = createSlice({
    name: "account",
    initialState,
    reducers: {},
    extraReducers:(builder) => {
        builder
        .addCase(addAccount.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        }
        )
        .addCase(addAccount.fulfilled, (state, action) => {
            state.isLoading = false;
            state.account = action.payload;
            state.error = null;
        }
        )
        .addCase(addAccount.rejected, (state, action) => {
            state.isLoading = false;
            if (typeof action.payload === "string") {
                state.error = action.payload;
            }
        }
        ).addCase(getAccounts.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        }
        )
        .addCase(getAccounts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.accounts = action.payload.accounts;
            state.error = null;
        }
        )
        .addCase(getAccounts.rejected, (state, action) => {
            state.isLoading = false;
            if (typeof action.payload === "string") {
                state.error = action.payload;
            }
        }
        )
    }
})

export default accountSlice.reducer;