import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface MeState {
  enrolledCourses: unknown[];
}

const initialState: MeState = {
  enrolledCourses: [],
};

const meSlice = createSlice({
  name: "me",
  initialState,
  reducers: {
    setEnrolledCourses: (state, action: PayloadAction<unknown[]>) => {
      state.enrolledCourses = action.payload;
    },
  },
});

export const { setEnrolledCourses } = meSlice.actions;
export default meSlice.reducer;
