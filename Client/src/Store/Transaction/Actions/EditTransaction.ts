import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "../../../Constant/Constant";
import axios from "axios";
import getTransactions from "./GetTransactions";

const editTransaction = createAsyncThunk(
  "transaction/editTransaction",
  async (
    {
      data,
      id,
      userId,
    }: {
      data: {
        to: Number;
        type: string;
        amount: number;
        category: string;
        description: string;
        date: Date;
      };
      id: Number;
      userId: Number;
    },
    { dispatch }
  ) => {
    try {
        console.log(data)
      const response = await axios.put(
        `${API_URL}/transaction/edit?transactionId=${id}`,
        data,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        dispatch(getTransactions(Number(userId)));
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

export default editTransaction;
