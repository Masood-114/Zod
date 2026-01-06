import { configureStore } from "@reduxjs/toolkit";
import dasboardReducer from "../app/dashboardSlice";
const store = configureStore({
  reducer: {
    dashboard: dasboardReducer,
  },
});

export default store;
