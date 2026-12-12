import { api } from "@services/api";
import { setEnrolledCourses } from "./meSlice";
import { errorNotify } from "@utils/toast-notify/toastify";
import type { ApiResponse } from "../../types/api";

const meApiEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    enrolledCourses: builder.query<ApiResponse, void>({
      query: () => "/me/enrollments",
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data) {
            dispatch(setEnrolledCourses(data.enrolledCourses ?? []));
          }
        } catch (error) {
          errorNotify(error instanceof Error ? error.message : String(error));
        }
      },
    }),
    updateProfile: builder.mutation<ApiResponse, Record<string, unknown>>({
      query: (updates) => ({
        url: "/me/profile",
        method: "PATCH",
        body: updates,
      }),
      invalidatesTags: ["User"],
    }),
    deleteProfile: builder.mutation<ApiResponse, void>({
      query: () => ({
        url: "/me/profile",
        method: "DELETE",
      }),
      invalidatesTags: ["userAuth"],
    }),
  }),
});

export const {
  useEnrolledCoursesQuery,
  useUpdateProfileMutation,
  useDeleteProfileMutation,
} = meApiEndpoints;
