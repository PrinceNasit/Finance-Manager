import { createSlice } from "@reduxjs/toolkit";
import addCollaboration from "./Actions/AddCollaboration";
import getCollaboration from "./Actions/GetCollaboration";
import getUsersAvailable from "./Actions/GetUsersAvailable";
import getApprovalRequests from "./Actions/GetApprovalRequests";

interface Group {
  id: number;
  name: string;
  role:string;
  createdBy: number;
  created_by: any;
  createdAt: Date;
  familyMembers: any;
}

interface Request {
  id: number;
  userId: number;
  ApproverId: number;
  transactionId: number;
  reason: string | null;
  status: string;
  transaction: { category: string; amount: number };
  user: { id: number; name: string };
}
interface User {
  id: number;
  name: string;
  email: string;
}

interface collaborationType {
  collaborations: Group[];
  isLoading: Boolean;
  error: string;
  users: User[];
  requests: Request[];
  requestCounts : number;
}

const initialState: collaborationType = {
  collaborations: [],
  users: [],
  isLoading: false,
  error: "",
  requests:[],
  requestCounts:0
};

const collaborationSlice = createSlice({
  name: "collaboration",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addCollaboration.pending, (state) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(addCollaboration.fulfilled, (state, action) => {
        state.isLoading = false;
      })
      .addCase(addCollaboration.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getCollaboration.pending, (state) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(getCollaboration.fulfilled, (state, action) => {
        state.isLoading = false;
        state.collaborations = action.payload.collaborations;
      })
      .addCase(getCollaboration.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getUsersAvailable.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload.users;
      })
      .addCase(getApprovalRequests.pending,(state)=>{
        state.isLoading = true;
        state.error = ""
      })
      .addCase(getApprovalRequests.fulfilled,(state,action)=>{
        state.isLoading = false;
        state.requests = action.payload.requests;
        state.requestCounts = action.payload.pendingRequestCount
      })
  },
});

export default collaborationSlice.reducer;
