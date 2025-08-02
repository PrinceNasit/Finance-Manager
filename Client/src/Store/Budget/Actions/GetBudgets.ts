import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import { RootState } from "../../store";

const getBudgets = createAsyncThunk(
  "budget/getBudget",
  async (userId: number, { getState }) => {
    const state = getState() as RootState;
    const { account, currency } = state.budget.filters;
    try {
      const response = await axios.get(
        `${API_URL}/budget/get?userId=${userId}`,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
          params: {
            account,
            currency,
          },
        }
      );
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

export default getBudgets;
