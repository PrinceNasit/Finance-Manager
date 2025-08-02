import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";


const getUserById = createAsyncThunk(
    "auth/getUserById",
    async (userId: number) => {
        try {
            const response = await axios.get(`${API_URL}/auth/getUser?userId=${userId}`);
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
)

export default getUserById;