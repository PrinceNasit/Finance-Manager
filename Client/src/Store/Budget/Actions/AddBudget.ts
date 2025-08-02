import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getBudgets from "./GetBudgets";

const addBudget = createAsyncThunk(
  "budget/addBudget",
  async (
    data: {
      userId: number;
      accountId: number;
      amount: number;
      category: number;
      currency: number;
      name: string;
    },
    { dispatch }
  ) => {
    try {
      const response = await axios.post(`${API_URL}/budget/add`, data, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      });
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

export default addBudget;
