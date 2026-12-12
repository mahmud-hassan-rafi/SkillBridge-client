import { api } from "@services/api";
import type { ApiRequestBody, ApiResponse } from "../../types/api";

const courseApiEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    createCourse: builder.mutation<ApiResponse, ApiRequestBody>({
      query: (data) => ({
        url: "/courses/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Course"],
    }),
    instructorCourses: builder.query<ApiResponse, void>({
      query: () => "/courses/get-instructor-courses",
      providesTags: ["Course"],
    }),
    instructorEnrollmentList: builder.query<ApiResponse, void>({
      query: () => "/courses/get-enrollments",
    }),
    dashboard: builder.query<ApiResponse, void>({
      query: () => "/courses/dashboard",
      providesTags: ["Course"],
    }),
    getCourses: builder.query<ApiResponse, void>({
      query: () => "/courses/get",
    }),
  }),
});

export const {
  useCreateCourseMutation,
  useInstructorCoursesQuery,
  useInstructorEnrollmentListQuery,
  useDashboardQuery,
  useGetCoursesQuery,
} = courseApiEndpoints;
