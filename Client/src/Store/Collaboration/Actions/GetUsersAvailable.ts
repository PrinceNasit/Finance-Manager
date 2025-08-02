import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const getUsersAvailable = createAsyncThunk(
  "collaboration/getUsersAvailable",
  async () => {
    try {
      const response = await axios.get(
        `${API_URL}/collaboration/availableUsers`,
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

export default getUsersAvailable;
