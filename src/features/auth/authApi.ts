// import { api } from "@services/api";
// import { clearUser, setUser } from "./authSlice";
// import { errorNotify, successNotify } from "@utils/toast-notify/toastify";
// import type { ApiRequestBody, ApiResponse } from "../../types/api";
// import type { AuthUser } from "./authSlice";

// export const authApiEndpoints = api.injectEndpoints({
//   endpoints: (builder) => ({
//     register: builder.mutation<ApiResponse, ApiRequestBody>({
//       query: (data) => ({
//         url: "/auth/register",
//         method: "POST",
//         body: data,
//       }),
//       async onQueryStarted(_, { dispatch, queryFulfilled }) {
//         try {
//           await queryFulfilled;
//           dispatch(api.util.invalidateTags(["User"]));
//         } catch {
//           //
//         }
//       },
//     }),

//     login: builder.mutation<ApiResponse, ApiRequestBody>({
//       query: (data) => ({
//         url: "/auth/login",
//         method: "POST",
//         body: data,
//       }),
//       async onQueryStarted(_, { dispatch, queryFulfilled }) {
//         try {
//           await queryFulfilled;
//           // Only invalidate on success
//           dispatch(api.util.invalidateTags(["User"]));
//         } catch {
//           // Don't invalidate on error
//         }
//       },
//     }),

//     loadUser: builder.query<ApiResponse, void>({
//       query: () => "/auth/me",
//       async onQueryStarted(_, { dispatch, queryFulfilled }) {
//         try {
//           const { data } = await queryFulfilled;
//           if (data) {
//             dispatch(setUser(data.user ?? (data as AuthUser)));
//           }
//         } catch {
//           dispatch(clearUser());
//         }
//       },
//       providesTags: ["userAuth", "User"],
//     }),

//     logout: builder.mutation<ApiResponse, void>({
//       query: () => ({ url: "/auth/logout", method: "POST" }),
//       async onQueryStarted(_, { dispatch }) {
//         try {
//           dispatch(clearUser());
//           successNotify("Signout success");
//         } catch (error) {
//           errorNotify(String(error));
//         }
//       },
//       invalidatesTags: ["userAuth", "Enrollment"],
//     }),
//   }),
// });

// export const {
//   useRegisterMutation,
//   useLoginMutation,
//   useLoadUserQuery,
//   useLogoutMutation,
// } = authApiEndpoints;
