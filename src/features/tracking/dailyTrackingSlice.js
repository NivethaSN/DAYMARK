
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  completedByDate: {},
};

const dailyTrackingSlice = createSlice({
  name: "dailyTracking",
  initialState,
  reducers: {
    toggleHabitCompletion: (state, action) => {
      const { habitId, date } = action.payload;

      if (!state.completedByDate[date]) {
        state.completedByDate[date] = [];
      }

      const completedHabits = state.completedByDate[date];

      if (completedHabits.includes(habitId)) {
        state.completedByDate[date] =
          completedHabits.filter((id) => id !== habitId);
      } else {
        completedHabits.push(habitId);
      }
    },
  },
});

export const { toggleHabitCompletion } =
  dailyTrackingSlice.actions;

export default dailyTrackingSlice.reducer;
