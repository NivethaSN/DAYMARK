
import { CalendarDays, Target, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Dashboard() {
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);
  const habits = useSelector((state) => state.habits.habits);
  const completedByDate = useSelector(
    (state) => state.dailyTracking.completedByDate
  );

  const initials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("")
    : "U";

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
        ? "Good afternoon"
        : "Good evening";

  const firstName = user?.name?.trim().split(/\s+/)[0];

  const today = formatDate(new Date());

  const completedHabitIds = completedByDate?.[today] || [];

  const totalHabits = habits.length;

  const completedHabits = completedHabitIds.filter((id) =>
    habits.some((habit) => habit.id === id)
  ).length;

  const progress =
    totalHabits === 0
      ? 0
      : Math.round((completedHabits / totalHabits) * 100);

  const circumference = 2 * Math.PI * 48;

  const remainingOffset =
    circumference - (progress / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <p className="text-day-muted text-sm mb-2">
            YOUR PERSONAL SPACE
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            {greeting}{firstName ? `, ${firstName}` : ""}! 🌿
          </h2>

          <p className="text-day-muted mt-2">
            Let's make today productive.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-3 rounded-xl">
            <CalendarDays size={19} />

            <span className="text-sm">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <button
            onClick={() => navigate("/settings")}
            className="w-12 h-12 rounded-full bg-day-lavender text-day-navy font-bold text-lg shadow-sm hover:bg-day-coral hover:text-white transition"
            title="View Profile"
          >
            {initials}
          </button>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Welcome Card */}
        <div className="bg-day-navy text-white rounded-3xl p-8 flex flex-col justify-center min-h-[280px]">
          <p className="text-slate-300 text-sm">
            YOUR DAY STARTS HERE
          </p>

          <h3 className="text-3xl font-bold mt-3">
            Make small things happen.
          </h3>

          <p className="text-slate-300 mt-3">
            Build consistency, one habit at a time.
          </p>

          <button
            onClick={() => navigate("/habits")}
            className="mt-7 bg-white text-day-navy px-6 py-3 rounded-xl font-semibold hover:bg-day-lavender transition w-fit"
          >
            View My Habits →
          </button>
        </div>

        {/* Daily Goal Progress */}
        <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col justify-center min-h-[280px]">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-day-lavender p-3 rounded-xl">
              <Target size={24} className="text-day-navy" />
            </div>

            <div>
              <h3 className="text-xl font-bold">
                Daily Goal
              </h3>

              <p className="text-day-muted text-sm">
                Your progress for today
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 flex-wrap">
            {/* Circular Progress */}
            <div className="relative w-36 h-36">
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full -rotate-90"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="#F1F0F5"
                  strokeWidth="10"
                  fill="none"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="#F28B82"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={remainingOffset}
                  className="transition-all duration-700"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-day-navy">
                  {progress}%
                </span>

                <span className="text-xs text-day-muted">
                  Completed
                </span>
              </div>
            </div>

            {/* Completion Details */}
            <div className="space-y-4">
              <div>
                <p className="text-3xl font-bold text-day-navy">
                  {completedHabits}/{totalHabits}
                </p>

                <p className="text-sm text-day-muted">
                  Habits completed
                </p>
              </div>

              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle2 size={19} />

                <span className="text-sm font-medium">
                  {totalHabits > 0 && completedHabits === totalHabits
                    ? "Daily goal achieved!"
                    : "Keep going!"}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/habits")}
            className="mt-7 w-full bg-day-lavender text-day-navy py-3 rounded-xl font-semibold hover:bg-day-coral hover:text-white transition"
          >
            Update Today's Habits
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
