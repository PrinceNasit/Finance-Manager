import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";


const getUser = createAsyncThunk(
    "auth/getUser",
    async (token: string) => {
        try {
            const response = await axios.get(`${API_URL}/auth/user`, {
                headers: {
                    Authorization: `${token}`,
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
)

export default getUser;