import { createSlice } from "@reduxjs/toolkit";
import getNotifications from "./Actions/GetNotifications";

interface Notification {
  id: number;
  userId: number;
  message: string;
  type:  'success' | 'error' | 'warning' | 'info';
  createdAt: string;
  isRead: Boolean;
  user: {
    id: number;
    name: string;
  };
}

interface notificationType {
  notifications: Notification[];
  unreadCounts: number;
  isLoading: boolean;
  error: string;
}

const initialState: notificationType = {
  notifications: [],
  unreadCounts: 0,
  isLoading: false,
  error: "",
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getNotifications.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notifications = action.payload.notifications;
        state.unreadCounts = action.payload.notificationsCount;
      })
      .addCase(getNotifications.rejected, (state, action) => {
        state.isLoading = false;
        if (typeof action.payload === "string") {
          state.error = action.payload;
        }
      });
  },
});

export default notificationSlice.reducer;
