import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const getAllUsers = createAsyncThunk(
  "auth/getAllUsers",
  async () => {
    try {
      const response = await axios.get(`${API_URL}/auth/users`, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      });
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


export default getAllUsers;