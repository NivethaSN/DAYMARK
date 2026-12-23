
import {
  configureStore,
  combineReducers,
} from "@reduxjs/toolkit";

import authReducer, {
  login,
  updateProfile,
} from "../features/auth/authSlice";

import habitReducer from "../features/habits/habitSlice";
import achievementReducer from "../features/achievements/achievementSlice";
import dailyTrackingReducer from "../features/tracking/dailyTrackingSlice";

import {
  loadUserData,
  saveUserData,
} from "./userStorage";

const appReducer = combineReducers({
  auth: authReducer,
  habits: habitReducer,
  achievements: achievementReducer,
  dailyTracking: dailyTrackingReducer,
});

const rootReducer = (state, action) => {
  if (action.type === "userData/hydrate") {
    return {
      ...state,
      habits: {
        habits: action.payload.habits,
      },
      dailyTracking: {
        completedByDate: action.payload.dailyTracking,
      },
      achievements: {
        achievements: action.payload.achievements,
        totalCompletions: action.payload.totalCompletions,
      },
    };
  }

  return appReducer(state, action);
};

const savedUser = (() => {
  try {
    return JSON.parse(
      localStorage.getItem("daymarkLoggedInUser")
    );
  } catch {
    return null;
  }
})();

const initialUserData = savedUser?.email
  ? {
      habits: loadUserData(savedUser.email, "habits", []),
      dailyTracking: loadUserData(savedUser.email, "dailyTracking", {}),
      achievements: loadUserData(savedUser.email, "achievements", []),
      totalCompletions: loadUserData(savedUser.email, "totalCompletions", 0),
    }
  : {
      habits: [],
      dailyTracking: {},
      achievements: [],
      totalCompletions: 0,
    };

export const store = configureStore({
  reducer: rootReducer,

  preloadedState: {
    auth: {
      user: savedUser,
      isAuthenticated: !!savedUser,
    },
    habits: {
      habits: initialUserData.habits,
    },
    dailyTracking: {
      completedByDate: initialUserData.dailyTracking,
    },
    achievements: {
      achievements: initialUserData.achievements,
      totalCompletions: initialUserData.totalCompletions,
    },
  },
});

let lastUserEmail =
  store.getState().auth.user?.email?.trim().toLowerCase() || null;

store.subscribe(() => {
  const state = store.getState();

  const currentUserEmail =
    state.auth.user?.email?.trim().toLowerCase() || null;

  try {
    localStorage.setItem(
      "daymarkLoggedInUser",
      JSON.stringify(state.auth.user)
    );

    if (currentUserEmail !== lastUserEmail) {
      lastUserEmail = currentUserEmail;
      return;
    }

    if (!currentUserEmail) return;

    saveUserData(currentUserEmail, "habits", state.habits.habits);

    saveUserData(
      currentUserEmail,
      "dailyTracking",
      state.dailyTracking.completedByDate
    );

    saveUserData(
      currentUserEmail,
      "achievements",
      state.achievements.achievements
    );

    saveUserData(
      currentUserEmail,
      "totalCompletions",
      state.achievements.totalCompletions
    );
  } catch (error) {
    console.error("Error saving user data:", error);
  }
});

export const loginUser = (user) => (dispatch) => {
  dispatch(login(user));

  dispatch({
    type: "userData/hydrate",
    payload: {
      habits: loadUserData(user.email, "habits", []),
      dailyTracking: loadUserData(user.email, "dailyTracking", {}),
      achievements: loadUserData(user.email, "achievements", []),
      totalCompletions: loadUserData(user.email, "totalCompletions", 0),
    },
  });
};

// Update profile and preserve the user's existing data
export const updateUserProfile = ({ name, email }) => (
  dispatch,
  getState
) => {
  try {
    const currentUser = getState().auth.user;

    if (!currentUser) {
      return {
        success: false,
        message: "No logged-in user found.",
      };
    }

    const oldEmail = currentUser.email.trim().toLowerCase();
    const newEmail = email.trim().toLowerCase();

    let users = JSON.parse(
      localStorage.getItem("daymarkUsers") || "[]"
    );

    const duplicate = users.some(
      (user) =>
        user.email.trim().toLowerCase() === newEmail &&
        user.email.trim().toLowerCase() !== oldEmail
    );

    if (duplicate) {
      return {
        success: false,
        message: "This email is already registered to another account.",
      };
    }

    const accountIndex = users.findIndex(
      (user) => user.email.trim().toLowerCase() === oldEmail
    );

    if (accountIndex === -1) {
      return {
        success: false,
        message: "Your registered account could not be found.",
      };
    }

    // Preserve the existing password
    const updatedAccount = {
      ...users[accountIndex],
      name: name.trim(),
      email: newEmail,
    };

    // Move existing user data to the new email storage keys
    const dataTypes = [
      ["habits", []],
      ["dailyTracking", {}],
      ["achievements", []],
      ["totalCompletions", 0],
    ];

    dataTypes.forEach(([dataType, fallback]) => {
      const existingData = loadUserData(
        oldEmail,
        dataType,
        fallback
      );

      saveUserData(newEmail, dataType, existingData);
    });

    users[accountIndex] = updatedAccount;

    localStorage.setItem(
      "daymarkUsers",
      JSON.stringify(users)
    );

    // Update the active Redux profile
    dispatch(
      updateProfile({
        name: name.trim(),
        email: newEmail,
      })
    );

    return {
      success: true,
      message: "Profile updated successfully!",
    };
  } catch (error) {
    console.error("Profile update error:", error);

    return {
      success: false,
      message: "Unable to update your profile. Please try again.",
    };
  }
};
