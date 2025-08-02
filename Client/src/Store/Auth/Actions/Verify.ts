import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const userVerify = createAsyncThunk("verify", async (token: string) => {
  try {
    const res = await axios.get(`${API_URL}/auth/verify?token=${token}`);
    return res.data;
  } catch (error: any) {
    return (
      error.response?.data ||
      error.response?.data.message ||
      error.message ||
      "Unknown Error"
    );
  }
});

export default userVerify;
