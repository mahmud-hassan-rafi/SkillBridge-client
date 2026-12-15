// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// interface AuthState {
//   user: AuthUser | null;
//   isAuthenticated: boolean;
//   authChecked: boolean;
// }

// export interface AuthUser {
//   _id?: string;
//   email?: string;
//   role?: string;
//   imageUrl?: string;
//   fullname?: {
//     firstname?: string;
//     lastname?: string;
//   };
// }

// const initialState: AuthState = {
//   user: null,
//   isAuthenticated: false,
//   authChecked: false,
// };

// export const authSlice = createSlice({
//   name: "Auth",
//   initialState,
//   reducers: {
//     setUser: (state, action: PayloadAction<AuthUser>) => {
//       state.authChecked = true;
//       state.isAuthenticated = true;
//       state.user = action.payload;
//     },
//     clearUser: (state) => {
//       state.authChecked = true;
//       state.isAuthenticated = false;
//       state.user = null;
//     },
//   },
// });

// export const { setUser, clearUser } = authSlice.actions;

// export default authSlice.reducer;
