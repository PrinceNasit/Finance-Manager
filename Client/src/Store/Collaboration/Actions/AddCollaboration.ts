import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getCollaboration from "./GetCollaboration";

const addCollaboration = createAsyncThunk(
  "collaboration/addCollaboration",
  async (data: { name: string; createdBy: number }, { dispatch }) => {
    try {
      const response = await axios.post(`${API_URL}/collaboration/add`, data, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      });
      if (response.data.success) {
        dispatch(getCollaboration(data.createdBy));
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

export default addCollaboration;
