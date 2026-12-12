import { configureStore } from "@reduxjs/toolkit";
import { api } from "@services/api";
import authReducer from "@features/auth/authSlice";
import meReducer from "@features/me/meSlice";
import paymentReducer from "@features/payment/paymentSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    me: meReducer,
    payment: paymentReducer,
    [api.reducerPath]: api.reducer,
  },

  middleware: (gDM) => gDM().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
