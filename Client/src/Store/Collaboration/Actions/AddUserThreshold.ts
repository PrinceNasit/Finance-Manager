import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getUserThreshold from "./GetUsersThreshold";

const addUserThreshold = createAsyncThunk(
  "collaboration/addUserThreshold",
  async (data: { familyId: number; userId: number,currency:string, amount:number, category:string }, { dispatch }) => {
    try {
      const response = await axios.post(
        `${API_URL}/collaboration/addThreshold`,
        data,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        dispatch(getUserThreshold({userId:data.userId,familyId:data.familyId}));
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

export default addUserThreshold;
