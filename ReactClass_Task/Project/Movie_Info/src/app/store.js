import { configureStore } from '@reduxjs/toolkit';
import watchlistReducer from '../features/WatchListSlice';
import authReducer from '../features/authSlice'; // 1. Import the auth reducer

export const store = configureStore({
  reducer: {
    watchlist: watchlistReducer,
    auth: authReducer, // 2. Register 'auth' here
  },
});