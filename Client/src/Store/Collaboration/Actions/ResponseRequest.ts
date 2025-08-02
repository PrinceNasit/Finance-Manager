import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getApprovalRequests from "./GetApprovalRequests";

const responseRequest = createAsyncThunk(
  "collaboration/responseRequest",
  async (
    data: {
      requestId: number;
      approverId: number,
      userId: number;
      accept: Boolean;
      reason: string;
      category: string;
      amount: number;
    },
    { dispatch }
  ) => {
    try {
      const response = await axios.put(
        `${API_URL}/collaboration/responseRequest`,
        data,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        dispatch(getApprovalRequests(data.userId));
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

export default responseRequest;
