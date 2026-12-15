import {
  AppContext,
  CourseContext,
  InstructorOnBoardingContext,
  NavbarContext,
} from "@context/Context";
import { useContext } from "react";

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useAppContext must be used within its provider");
  return context;
};

export const useCourseContext = () => useContext(CourseContext);

export const useInstructorOnBoardingContext = () => {
  const context = useContext(InstructorOnBoardingContext);
  if (!context) {
    throw new Error(
      "useInstructorOnBoardingContext must be used within its provider",
    );
  }
  return context;
};

export const useNavbarContext = () => {
  const context = useContext(NavbarContext);
  if (!context)
    throw new Error("useNavbarContext must be used within its provider");
  return context;
};
