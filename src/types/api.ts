import type { CourseInput } from "@context/Context";
import type { AuthUser } from "@features/auth/authSlice";

export interface EnrollmentResponseItem {
  _id?: string;
  course: CourseInput;
  student?: AuthUser;
  amount?: number;
  progress?: number;
  createdAt?: string;
}

export interface ApiResponse {
  success?: boolean;
  message?: string;
  user?: AuthUser;
  clientSecret?: string | null;
  AllCourses?: CourseInput[];
  courses?: CourseInput[];
  course?: CourseInput;
  enrollments?: EnrollmentResponseItem[];
  enrolledCourses?: CourseInput[];
  isEnrolled?: boolean;
  dashboard?: {
    totalCourse?: number;
    latestEnrollments?: EnrollmentResponseItem[];
  };
  [key: string]: unknown;
}

export type ApiRequestBody = Record<string, unknown> | FormData;
