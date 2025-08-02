import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import { RootState } from "../../store";

const getDashboardData = createAsyncThunk(
  "dashboard/getDashboardData",
  async (userId: number, { getState }) => {
    const state = getState() as RootState;
    const { interval, account, currency,duration, type } = state.dashboard.filters;
    try {
      const response = await axios.get(
        `${API_URL}/dashboard/get?userId=${userId}`,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
          params: {
            interval,
            account,
            currency,
            duration,
            type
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

export default getDashboardData;
