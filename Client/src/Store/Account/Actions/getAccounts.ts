import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";


const getAccounts = createAsyncThunk(
    "account/getAccounts",
    async (userId: Number) => {
        try {
            const response = await axios.get(`${API_URL}/account/get?userId=${userId}`, {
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
)

export default getAccounts;