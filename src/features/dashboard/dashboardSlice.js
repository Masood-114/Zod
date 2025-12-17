import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchData } from "../../api/punkApi";
export const fetchPunkApi = createAsyncThunk(
  "dashBoardSlice/fetchPunkApi",
  async () => {
    const data = await fetchData();
    return data;
  }
);
const initialState = {
  data: [],
  isLoading: false,
  error: null,
  selectedRow: [],
  searchItem: "",
};

const dashBoardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    toggleSelectedRowAll: (state, action) => {
      const currentPageIds = action.payload;
      console.log(currentPageIds);
      const allSelect = currentPageIds.every((id) =>
        state.selectedRow.includes(id)
      );

      if (allSelect) {
        state.selectedRow = state.selectedRow.filter(
          (id) => !currentPageIds.includes(id)
        );
      } else {
        state.selectedRow = Array.from(
          new Set([...state.selectedRow, ...currentPageIds])
        );
      }
    },
    toggleSelectedRow: (state, action) => {
      const id = action.payload;
      console.log(id);

      if (state.selectedRow.includes(id)) {
        state.selectedRow = state.selectedRow.filter((itemid) => itemid !== id);
      } else {
        state.selectedRow.push(id);
      }
    },
    deleteSelectedRow: (state, action) => {
      state.data = state.data.filter(
        (row) => !state.selectedRow.includes(row.id)
      );
      state.selectedRow = [];
    },
    setSearchItem: (state, action) => {
      
      state.searchItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPunkApi.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchPunkApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchPunkApi.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});
export const {
  toggleSelectedRow,
  deleteSelectedRow,
  toggleSelectedRowAll,
  setSearchItem,
} = dashBoardSlice.actions;
export default dashBoardSlice.reducer;
