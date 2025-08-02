import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";


const sendLink = createAsyncThunk("sendLink",
    async(token:string)=>{
        try{
            const response = await axios.post(`${API_URL}/auth/sendLink?token=${token}`);
            return response.data;
        }
        catch(error:any){
            return (
                error.response?.data ||
                error.response?.data.message ||
                error.message ||
                "Unknown Error"
              );
        }
    }
)

export default sendLink;