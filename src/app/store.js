import { configureStore } from "@reduxjs/toolkit";
import dasboardReducer from "../features/dashboard/dashboardSlice";
const store = configureStore({
  reducer: {
    dashboard: dasboardReducer,
  },
});

export default store;
