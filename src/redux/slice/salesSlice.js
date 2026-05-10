import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// CREATE SALE
export const createSales = createAsyncThunk(
  "sales/createSales",
  async (salesData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/sales/upload-sales-data",
        salesData
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Something went wrong"
      );
    }
  }
);



export const getSales = createAsyncThunk(
  "sales/getSales",
  async ({ search = "", page = 1, limit = 5 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/sales/get",
        {
          params: { search, page, limit },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Something went wrong"
      );
    }
  }
);


export const getChart = createAsyncThunk(
  "sales/getChart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/sales/chart",
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Something went wrong"
      );
    }
  }
);


const salesSlice = createSlice({
  name: "sales",
  initialState: {
    sales: [],
    saleData:[],
    saleChart:[],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // PENDING
      .addCase(createSales.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // FULFILLED
      .addCase(createSales.fulfilled, (state, action) => {
        state.loading = false;
        state.sales.push(action.payload);
      })

      // REJECTED
      .addCase(createSales.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      
      
      
      .addCase(getSales.pending,(state)=>{
        state.loading=true;
        state.error=null
      })

      .addCase(getSales.fulfilled,(state,action)=>{
        state.loading=false;
        state.saleData=action.payload
      })

      .addCase(getSales.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload
      })



        .addCase(getChart.pending,(state)=>{
        state.loading=true;
        state.error=null
      })

      .addCase(getChart.fulfilled,(state,action)=>{
        state.loading=false;
        state.saleChart=action.payload
      })

      .addCase(getChart.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload
      })
      ;
  },
});

export default salesSlice.reducer;