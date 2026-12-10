import { configureStore } from '@reduxjs/toolkit';
import { authReducer, authReducerPath } from '@app/data-access/auth';

export const store = configureStore({
  reducer: {
    [authReducerPath]: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;