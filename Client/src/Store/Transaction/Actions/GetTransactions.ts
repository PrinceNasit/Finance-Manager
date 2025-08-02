import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";



const getTransactions = createAsyncThunk(
    "transaction/getTransactions",
    async (userId: number) => {
        try {
            const response = await axios.get(`${API_URL}/transaction/get?userId=${userId}`, {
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

export default getTransactions;