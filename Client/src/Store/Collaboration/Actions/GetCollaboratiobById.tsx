import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";

const getCollaborationById = createAsyncThunk(
  "collaboration/getCollaborationById",
  async (data:{familyId: number,userId:number}) => {
    try {
      const response = await axios.get(
        `${API_URL}/collaboration/getFamily?familyId=${data.familyId}&userId=${data.userId}`,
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

export default getCollaborationById;
