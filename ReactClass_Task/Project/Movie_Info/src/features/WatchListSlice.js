import { createSlice } from '@reduxjs/toolkit';

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    movies: [],
  },
  reducers: {
    toggleWatchlist: (state, action) => {
      const itemExists = state.movies.find((item) => item.id === action.payload.id);
      if (itemExists) {
        state.movies = state.movies.filter((item) => item.id !== action.payload.id);
      } else {
        state.movies.push(action.payload);
      }
    },
  },
});

export const { toggleWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;