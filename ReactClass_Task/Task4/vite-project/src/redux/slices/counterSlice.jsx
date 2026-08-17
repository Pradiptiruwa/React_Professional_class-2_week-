import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",

  initialState: {
    count: 0,
  },

  reducers: {
    increment: (state) => {
      state.count += 1;
    },

    decrement: (state) => {
      state.count -= 1;
    },

    incrementByFive: (state) => {
      state.count += 5;
    },

    decrementByFive: (state) => {
      state.count -= 5;
    },
  },
});

export const {
  increment,
  decrement,
  incrementByFive,
  decrementByFive,
} = counterSlice.actions;

export default counterSlice.reducer;