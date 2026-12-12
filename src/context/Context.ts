import { createContext, type Dispatch, type SetStateAction } from "react";

export interface ChapterInput {
  chapterId?: string;
  chapterTitle?: string;
  chapterOrder?: number;
  collapsed?: boolean;
  chapterContent?: Array<{
    lectureId?: string;
    lectureTitle?: string;
    lectureDuration?: number | null;
    lectureUrl?: string;
    isPreviewFree?: boolean;
    lectureOrder?: number;
  }> | null;
}

export interface CourseInput {
  _id?: string;
  courseTitle?: string;
  courseDescription?: string;
  courseRatings?: Array<{ rating?: number | null }> | null;
  courseContent?: ChapterInput[] | null;
  coursePrice?: number | string | null;
  discount?: number | null;
  enrolledStudents?: number;
  enrollments?: number;
  earnings?: number;
  createdAt?: string;
  courseThumbnail?: { url?: string; public_id?: string } | File | null;
  educator?: { fullname?: { firstname?: string; lastname?: string } } | null;
}

export interface AppContextValue {
  currency: string | undefined;
  calculateAvarageRating: (
    course: CourseInput | null | undefined,
  ) => string | number;
  calculateChapterTime: (chapter: ChapterInput | null | undefined) => string;
  calculateCourseDuration: (course: CourseInput | null | undefined) => string;
  calculateNoOfLectures: (course: CourseInput | null | undefined) => number;
  capitalize: (value: string | null | undefined) => string;
  manageAccount: boolean;
  setManageAccount: Dispatch<SetStateAction<boolean>>;
  calculateActualPrice: (course: CourseInput | null | undefined) => string;
  isCompletedLecture: boolean;
  setIsCompletedLecture: Dispatch<SetStateAction<boolean>>;
}

export interface NavbarContextValue {
  isCategoryDropdownOpen: boolean;
  setIsCategoryDropdownOpen: Dispatch<SetStateAction<boolean>>;
  isOpenSidebar: boolean;
  setIsOpenSidebar: Dispatch<SetStateAction<boolean>>;
}

export interface InstructorOnBoardingContextValue {
  handleClickOnboardingContinue: () => void;
  handleClickOnboardingPrevious: () => void;
  becomeInstructorOnboardingStep: number;
  becomeInstructorOnboardingStepPercentange: number;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  isOnBoardingSelected: boolean;
  setIsOnBoardingSelected: Dispatch<SetStateAction<boolean>>;
}

export const AppContext = createContext<AppContextValue | null>(null);
export const CourseContext = createContext<unknown>(undefined);
export const InstructorOnBoardingContext =
  createContext<InstructorOnBoardingContextValue | null>(null);
export const NavbarContext = createContext<NavbarContextValue | null>(null);
