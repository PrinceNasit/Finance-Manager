import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import { createAsyncThunk } from "@reduxjs/toolkit";
import getTransactions from "./GetTransactions";
import filterTransactions from "./FilterTransactions";

const addTransaction = createAsyncThunk(
  "transaction/addTransaction",
  async (
    data: {
      from: number;
      to: Number;
      type: string;
      amount: number;
      accountId: Number;
      category: string;
      description: string;
      date: Date;
      currency: string;
    },
    { dispatch }
  ) => {
    try {
      const response = await axios.post(`${API_URL}/transaction/add`, data, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      });
      if (response.data.success) {
        dispatch(filterTransactions({userId:data.from}));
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

export default addTransaction;
