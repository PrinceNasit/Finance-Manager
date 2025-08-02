import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getAccounts from "./getAccounts";


const addAccount = createAsyncThunk(
    "account/addAccount",
    async (data: { userId: number, currency: string, accountType: string },{ dispatch }) => {
        try {
            const response = await axios.post(`${API_URL}/account/add`, data,{
                headers: {
                    Authorization: `${localStorage.getItem("token")}`,
                },
            });
            if(response.data.success){
                dispatch(getAccounts(data.userId));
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
)

export default addAccount;