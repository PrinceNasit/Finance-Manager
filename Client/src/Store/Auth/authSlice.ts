import { createSlice } from "@reduxjs/toolkit";
import Register from "./Actions/Register";
import Login from "./Actions/Login";
import Verify from "./Actions/Verify";
import sendLink from "./Actions/SendLink";
import getUser from "./Actions/GetUser";
import getAllUsers from "./Actions/GetAllUsers";
import getUserById from "./Actions/GetUserById";

interface authType {
  user: {
    id: number;
    name: string;
    email: string;
  } | null;
  users: { id: number; name: string }[] | null;
  token: string | null;
  isLoading: Boolean;
  error: string | null;
  isSidebarOpen: Boolean;
}

const initialState: authType = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
  users: null,
  isSidebarOpen: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSidebar: (state, action) => {
      state.isSidebarOpen = action.payload;
    },
    logout:(state,action)=>{
      state = initialState;
      localStorage.clear();
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(Register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(Register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(Register.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(Login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(Login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(Login.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(Verify.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(Verify.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(Verify.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(sendLink.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(sendLink.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(sendLink.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getAllUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload.users;
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      .addCase(getUserById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        localStorage.setItem("token", String(state.token));
        state.error = null;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      });
  },
});

export const { setSidebar, logout } = authSlice.actions;
export default authSlice.reducer;
