import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const getUserThreshold = createAsyncThunk(
  "collaboration/getUserThreshold",
  async (data:{userId:number,familyId:number}) => {
    try {
      const response = await axios.get(
        `${API_URL}/collaboration/getThresholds?userId=${data.userId}&familyId=${data.familyId}`,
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

export default getUserThreshold;
