import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getTransactions from "./GetTransactions";

const deleteTransaction = createAsyncThunk(
  "transaction/deleteTransaction",
  async ({ids,userId}:{ids: Number[],userId:Number},  { dispatch }) => {
    try {
      const response = await axios.delete(`${API_URL}/transaction/delete`, {
        data: { ids },
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      });
      if(response.data.success){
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

export default deleteTransaction;