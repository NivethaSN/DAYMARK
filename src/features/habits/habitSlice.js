
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  habits: [],
};

const habitSlice = createSlice({
  name: "habits",

  initialState,

  reducers: {
    addHabit: (state, action) => {
      state.habits.push(action.payload);
    },

    deleteHabit: (state, action) => {
      state.habits = state.habits.filter(
        (habit) => habit.id !== action.payload
      );
    },

    editHabit: (state, action) => {
      const { id, updatedData } = action.payload;

      const habit = state.habits.find(
        (habit) => habit.id === id
      );

      if (habit) {
        Object.assign(habit, updatedData);
      }
    },
  },
});

export const { addHabit, deleteHabit, editHabit } =
  habitSlice.actions;

export default habitSlice.reducer;
