import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getUsersAvailable from "./GetUsersAvailable";

const addMembers = createAsyncThunk(
  "collaboration/addMembers",
  async (data: { familyId: number; userIds: number[] }, { dispatch }) => {
    try {
      const response = await axios.post(
        `${API_URL}/collaboration/sendInvite`,
        data,
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        dispatch(getUsersAvailable());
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

export default addMembers;
