import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";



const getFinanceNews = createAsyncThunk(
    "dashboard/getFinanceNews",
    async()=>{
        try{
            const response = await axios.get(`${API_URL}/dashboard/news`,{
                headers:{
                    Authorization:`${localStorage.getItem("token")}`
                }
            });
            return response.data;
        }catch(error:any){
            return (
                error.response?.data ||
                error.response?.data.message ||
                error.message ||
                "Unknown Error"
              );
        }
    }
);

export default getFinanceNews;