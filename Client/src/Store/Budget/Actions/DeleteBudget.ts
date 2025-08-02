import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import axios from "axios";
import { API_URL } from "../../../Constant/Constant";
import getBudgets from "./GetBudgets";


const deleteBudget= createAsyncThunk(
    "budget/deleteBudget",
    async(userId:number,{getState,dispatch})=>{
        try{
            const state = getState() as RootState;
            const budgetId = state.budget.budgetId;
            const response = await axios.delete(`${API_URL}/budget/delete?budgetId=${budgetId}`,{
                headers:{
                    Authorization:`${localStorage.getItem("token")}`
                }
            })
            if(response.data.success){
                dispatch(getBudgets(userId))
            }
            return response.data;
        }
        catch (error: any) {
            return (
              error.response?.data ||
              error.response?.data.message ||
              error.message ||
              "Unknown Error"
            );
          }
    }
)

export default deleteBudget;