import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../../store";

const filterTransactions = createAsyncThunk(
  "transaction/filterTransactions",
  async (data: { userId: number }, { getState }) => {
    // const {page,limit,userId,type,accountId} = data;
    const state = getState() as RootState;
    const { userId } = data;
    const { page, limit, type, accountId, columnToSort, sortDirection, search, fromDate, toDate } =
      state.transaction.filters;
    try {
      const response = await axios.get(
        `${API_URL}/transaction/filter?userId=${userId}`,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
          params: {
            page,
            limit,
            type,
            accountId,
            columnToSort,
            sortDirection,
            search,
            fromDate,
            toDate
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

export default filterTransactions;
