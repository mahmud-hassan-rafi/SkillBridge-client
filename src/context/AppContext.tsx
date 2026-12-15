import { useMemo, useState, type ReactNode } from "react";
import humanizeDuration from "humanize-duration";
import {
  AppContext,
  type AppContextValue,
  type ChapterInput,
  type CourseInput,
} from "./Context";

export const AppContextProvider = ({ children }: { children: ReactNode }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const [manageAccount, setManageAccount] = useState(false);
  const [isCompletedLecture, setIsCompletedLecture] = useState(false);

  // calculate avarage rating of a course
  function calculateAvarageRating(course: CourseInput | null | undefined) {
    const ratings = course?.courseRatings ?? [];
    if (ratings.length === 0) {
      return 0;
    }
    const totalRating = ratings.reduce(
      (total, rating) => total + (rating.rating ?? 0),
      0,
    );
    return (totalRating / ratings.length).toFixed(1);
  }

  const calculateChapterTime = (chapter: ChapterInput | null | undefined) => {
    const totalTime =
      chapter?.chapterContent?.reduce(
        (total, lecture) => total + (lecture.lectureDuration ?? 0),
        0,
      ) ?? 0;
    return humanizeDuration(totalTime * 60 * 1000, { units: ["h", "m"] });
  };

  const calculateCourseDuration = (course: CourseInput | null | undefined) => {
    const totalTime =
      course?.courseContent?.reduce(
        (total, chapter) =>
          total +
          (chapter.chapterContent?.reduce(
            (chapterTotal, lecture) =>
              chapterTotal + (lecture.lectureDuration ?? 0),
            0,
          ) ?? 0),
        0,
      ) ?? 0;

    return humanizeDuration(totalTime * 60 * 1000, {
      units: ["h", "m"],
    });
  };

  const calculateNoOfLectures = (course: CourseInput | null | undefined) => {
    return (
      course?.courseContent?.reduce(
        (total, chapter) => total + (chapter.chapterContent?.length ?? 0),
        0,
      ) ?? 0
    );
  };

  const capitalize = (value: string | null | undefined) =>
    value ? value[0].toUpperCase() + value.slice(1) : "";

  const calculateActualPrice = useMemo(() => {
    return (course: CourseInput | null | undefined) => {
      const coursePrice = Number(course?.coursePrice ?? 0);
      const discount = course?.discount ?? 0;
      return Number(coursePrice - (discount * coursePrice) / 100).toFixed(2);
    };
  }, []);

  const value: AppContextValue = {
    currency,
    calculateAvarageRating,
    calculateChapterTime,
    calculateCourseDuration,
    calculateNoOfLectures,
    capitalize,
    manageAccount,
    setManageAccount,
    calculateActualPrice,
    isCompletedLecture,
    setIsCompletedLecture,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
