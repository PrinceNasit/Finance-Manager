import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const responseInvite = createAsyncThunk(
  "collaboration/responseInvite",
  async (data: { familyId: number; userId: number, accept:Boolean }) => {
    try {
      const response = await axios.put(
        `${API_URL}/collaboration/responseInvite`,
        data,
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

export default responseInvite;
