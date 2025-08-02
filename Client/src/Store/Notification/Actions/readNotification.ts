import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getNotifications from "./GetNotifications";

const readNotifications = createAsyncThunk(
  "dashboard/readNotifications",
  async (data: { userId: number; read: Boolean; id: number }, { dispatch }) => {
    try {
      const response = await axios.put(
        `${API_URL}/notification/read?userId=${data.userId}`,
        data,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        dispatch(getNotifications(data.userId));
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

export default readNotifications;
