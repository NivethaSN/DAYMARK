
// Convert a Date into YYYY-MM-DD format using local date
const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Calculate current and longest streak for one habit
export const getHabitStreaks = (habitId, completedByDate) => {
  // Find all dates on which this habit was completed
  const completedDates = Object.entries(completedByDate)
    .filter(([date, habitIds]) => habitIds.includes(habitId))
    .map(([date]) => date)
    .sort();

  if (completedDates.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
    };
  }

  const completedSet = new Set(completedDates);

  // Calculate longest streak
  let longestStreak = 0;
  let runningStreak = 0;
  let previousDate = null;

  completedDates.forEach((date) => {
    const currentDate = new Date(`${date}T00:00:00`);
    
    if (previousDate) {
      const difference =
        (currentDate - previousDate) / (1000 * 60 * 60 * 24);

      runningStreak =
        difference === 1 ? runningStreak + 1 : 1;
    } else {
      runningStreak = 1;
    }

    longestStreak = Math.max(longestStreak, runningStreak);
    previousDate = currentDate;
  });

  // Calculate current streak
  const today = new Date();
  const todayKey = formatDate(today);

  // If not completed today, check whether yesterday was completed
  const startingDate = new Date(today);
  
  if (!completedSet.has(todayKey)) {
    startingDate.setDate(startingDate.getDate() - 1);
  }

  let currentStreak = 0;
  const checkDate = new Date(startingDate);

  while (completedSet.has(formatDate(checkDate))) {
    currentStreak += 1;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  return {
    currentStreak,
    longestStreak,
  };
};
