import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const getApprovalRequests = createAsyncThunk(
  "collaboration/getApprovalRequests",
  async (userId: number) => {
    try {
      const response = await axios.get(
        `${API_URL}/collaboration/getApprovalReq?userId=${userId}`,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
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

export default getApprovalRequests;
