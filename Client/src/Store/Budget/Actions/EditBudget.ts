import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getBudgets from "./GetBudgets";

const updateBudget = createAsyncThunk(
  "budget/updateBudget",
  async (
    data: {
      userId: number;
      accountId: number;
      amount: number;
      category: number;
      currency: number;
      name: string;
    },
    { getState, dispatch }
  ) => {
    try {
      const state = getState() as RootState;
      const budgetId = state.budget.budgetId;
      console.log(data);
      const response = await axios.put(
        `${API_URL}/budget/update?budgetId=${budgetId}`,
        data,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        dispatch(getBudgets(data.userId));
      }
      return response.data;
    } catch (error: any) {
      return (
        error.response?.data ||
        error.response?.data.message ||
        error.message ||
        "Unknown Error"
      );
    }
  }
);

export default updateBudget;
