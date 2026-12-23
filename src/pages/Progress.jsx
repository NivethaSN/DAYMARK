
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { getHabitStreaks } from "../utils/streakUtils";

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Progress() {
  const habits = useSelector((state) => state.habits.habits);

  const completedByDate = useSelector(
    (state) => state.dailyTracking.completedByDate
  );

  const totalCompletions = useSelector(
    (state) => state.achievements.totalCompletions
  );

  // Calculate today's date
  const today = new Date();
  const todayKey = formatDate(today);

  const todayCompleted = completedByDate[todayKey] || [];

  // Calculate today's completion percentage
  const todayPercentage =
    habits.length > 0
      ? Math.round((todayCompleted.length / habits.length) * 100)
      : 0;

  // Calculate streak information for every habit
  const streakData = habits.map((habit) => {
    const streaks = getHabitStreaks(
      habit.id,
      completedByDate
    );

    return {
      ...habit,
      ...streaks,
    };
  });

  const bestCurrentStreak = Math.max(
    0,
    ...streakData.map((habit) => habit.currentStreak)
  );

  const bestLongestStreak = Math.max(
    0,
    ...streakData.map((habit) => habit.longestStreak)
  );

  // Prepare the last seven days
  const weeklyData = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const dateKey = formatDate(date);
    const completedCount =
      (completedByDate[dateKey] || []).length;

    weeklyData.push({
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      date: dateKey,
      completed: completedCount,
    });
  }

  const weeklyTotal = weeklyData.reduce(
    (total, item) => total + item.completed,
    0
  );

  const weeklyPossible = habits.length * 7;

  const weeklyPercentage =
    weeklyPossible > 0
      ? Math.round((weeklyTotal / weeklyPossible) * 100)
      : 0;

  const maxWeeklyValue = Math.max(
    1,
    ...weeklyData.map((item) => item.completed)
  );

  return (
    <div className="max-w-6xl mx-auto">

      {/* Page Heading */}
      <div className="mb-8">
        <p className="text-day-muted text-sm font-semibold tracking-widest">
          YOUR JOURNEY
        </p>

        <h1 className="text-3xl font-bold mt-2">
          Progress Overview 📊
        </h1>

        <p className="text-day-muted mt-2">
          Every day is another opportunity to grow.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-day-mint rounded-3xl p-6"
        >
          <p className="text-day-text text-sm font-semibold">
            Total Habits
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {habits.length}
          </h2>

          <p className="text-day-muted text-sm mt-2">
            Habits created
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-day-yellow rounded-3xl p-6"
        >
          <p className="text-day-text text-sm font-semibold">
            Today's Completed
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {todayCompleted.length}
          </h2>

          <p className="text-day-muted text-sm mt-2">
            Out of {habits.length} habits
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-day-lavender rounded-3xl p-6"
        >
          <p className="text-day-text text-sm font-semibold">
            Current Streak
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {bestCurrentStreak} 🔥
          </h2>

          <p className="text-day-muted text-sm mt-2">
            Best active habit streak
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-6 border border-gray-100"
        >
          <p className="text-day-text text-sm font-semibold">
            Total Completions
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {totalCompletions}
          </h2>

          <p className="text-day-muted text-sm mt-2">
            All-time completed habits
          </p>
        </motion.div>

      </div>

      {/* Today's Progress */}
      <div className="bg-white rounded-3xl p-7 shadow-sm mb-8">

        <h2 className="text-xl font-bold">
          Today's Progress
        </h2>

        <p className="text-day-muted text-sm mt-2">
          Keep moving towards your daily goals.
        </p>

        <div className="w-full bg-gray-100 rounded-full h-4 mt-6">
          <div
            className="bg-day-coral h-4 rounded-full transition-all duration-500"
            style={{ width: `${todayPercentage}%` }}
          />
        </div>

        <div className="flex justify-between mt-3 text-sm">
          <span className="text-day-muted">
            {todayCompleted.length} of {habits.length} completed
          </span>

          <span className="font-bold text-day-coral">
            {todayPercentage}%
          </span>
        </div>

      </div>

      {/* Weekly Activity */}
      <div className="bg-white rounded-3xl p-7 shadow-sm mb-8">

        <h2 className="text-xl font-bold">
          Weekly Activity 📅
        </h2>

        <p className="text-day-muted text-sm mt-2">
          Your completed habits over the last seven days.
        </p>

        <div className="grid grid-cols-7 gap-3 mt-8 items-end">

          {weeklyData.map((item) => (
            <div
              key={item.date}
              className="flex flex-col items-center gap-3"
            >
              <span className="text-xs font-semibold text-day-text">
                {item.completed}
              </span>

              <div className="h-32 w-full flex items-end justify-center">
                <div
                  className="w-full max-w-10 bg-day-coral rounded-t-xl transition-all duration-500"
                  style={{
                    height: `${Math.max(
                      item.completed > 0 ? 12 : 4,
                      (item.completed / maxWeeklyValue) * 100
                    )}%`,
                  }}
                />
              </div>

              <span className="text-xs text-day-muted">
                {item.day}
              </span>
            </div>
          ))}

        </div>

        <p className="text-sm text-day-muted mt-6">
          Total completions this week:{" "}
          <strong className="text-day-text">
            {weeklyTotal}
          </strong>
        </p>

        <div className="mt-5">

          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-day-text">
              Weekly Completion
            </span>

            <span className="text-sm font-bold text-day-coral">
              {weeklyPercentage}%
            </span>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className="bg-day-coral h-3 rounded-full transition-all duration-500"
              style={{ width: `${weeklyPercentage}%` }}
            />
          </div>

        </div>

      </div>

      {/* Streak Details */}
      <div className="bg-day-navy text-white rounded-3xl p-7">

        <h2 className="text-xl font-bold">
          Your Streak Overview 🔥
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">

          <div className="bg-white/10 rounded-2xl p-5">
            <p className="text-white/70 text-sm">
              Best Current Streak
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {bestCurrentStreak} days
            </h3>
          </div>

          <div className="bg-white/10 rounded-2xl p-5">
            <p className="text-white/70 text-sm">
              Best Longest Streak
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {bestLongestStreak} days
            </h3>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Progress;
