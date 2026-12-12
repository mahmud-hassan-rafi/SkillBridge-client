import { api } from "@services/api";
import type { ApiResponse } from "../../types/api";

const enrollmentApiEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    getEnrollments: builder.query<ApiResponse, void>({
      query: () => "/enrollment/my-enrollments",
      providesTags: ["Enrollment"],
    }),
    isEnrolled: builder.query<ApiResponse, string>({
      query: (courseId) => `/enrollment/is-enrolled/${courseId}`,
      providesTags: ["Enrollment"],
    }),
  }),
});

export const { useGetEnrollmentsQuery, useIsEnrolledQuery } =
  enrollmentApiEndpoints;
