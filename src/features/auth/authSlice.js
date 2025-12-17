import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchUser } from "../../api/userApi";

const loadUser = createAsyncThunk("auth/loadUser", async () => {
  const data = await fetchUser();
  return data;
});

const initialState = {
  user: [],
  isLoading: false,
  error: null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {},
});
