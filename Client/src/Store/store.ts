import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage"; // Defaults to localStorage
import { persistReducer, persistStore } from "redux-persist";

import auth from "./Auth/authSlice";
import account from "./Account/accountSlice";
import transaction from "./Transaction/transactionSlice";
import dashboard from "./Dashboard/dashboardSlice";
import budget from "./Budget/budgetSlice";
import collaboration from "./Collaboration/collaborationSlice";
import notification from "./Notification/notificationSlice";

// 🔹 Configure Persist
const persistConfig = {
  key: "root", // Root key for persisted data
  storage,
  whitelist: [
    "auth",
    "account",
    "transaction",
    "dashboard",
    "budget",
    "collaboration",
    "notification"
  ], // Reducers to persist
};

// 🔹 Combine Reducers
const rootReducer = combineReducers({
  auth,
  account,
  transaction,
  dashboard,
  budget,
  collaboration,
  notification
});

// 🔹 Persist Reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 🔹 Configure Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Required for Redux Persist
    }),
});

// 🔹 Persistor
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
