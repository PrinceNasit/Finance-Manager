import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const userLogin = createAsyncThunk(
  "login",
  async (loginData: { email: string; password: string }) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, loginData);
      localStorage.setItem("token", res.data.token);
      return res.data;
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

export default userLogin;
