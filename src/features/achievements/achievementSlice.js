
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  achievements: [],
  totalCompletions: 0,
};

const achievementSlice = createSlice({
  name: "achievements",
  initialState,

  reducers: {
    unlockAchievement: (state, action) => {
      const alreadyUnlocked = state.achievements.some(
        (item) => item.id === action.payload.id
      );

      if (!alreadyUnlocked) {
        state.achievements.push({
          ...action.payload,
          unlockedAt: new Date().toISOString(),
        });
      }
    },

    incrementCompletions: (state) => {
      state.totalCompletions += 1;
    },

    decrementCompletions: (state) => {
      state.totalCompletions = Math.max(
        0,
        state.totalCompletions - 1
      );
    },
  },
});

export const {
  unlockAchievement,
  incrementCompletions,
  decrementCompletions,
} = achievementSlice.actions;

export default achievementSlice.reducer;
