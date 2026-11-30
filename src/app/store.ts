import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api";
// Import feature slices here as you create them:
// import usersReducer from '../features/users/usersSlice';

export const store = configureStore({
  reducer: {
    // Base RTK Query API reducer
    [api.reducerPath]: api.reducer,

    // Add feature slices here:
    // users: usersReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
  devTools: import.meta.env.DEV,
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
